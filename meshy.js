import * as T from 'three'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js'
const $=id=>document.getElementById(id),view=$('view'),r=new T.WebGLRenderer({antialias:true}),scene=new T.Scene()
view.append(r.domElement)
r.setPixelRatio(Math.min(devicePixelRatio,2))
scene.background=new T.Color(0xe7eef6)
const cam=new T.OrthographicCamera(-1,1,1,-1,.001,100),ctrl=new OrbitControls(cam,r.domElement)
const render=()=>r.render(scene,cam)
ctrl.addEventListener('change',render)
scene.add(new T.HemisphereLight(0xffffff,0xdbe5f3,1.65))
for(let [x,y,z,n] of [[-3,5,4,2.2],[4,2,-3,2],[3,1,2,.5]]){
 let l=new T.DirectionalLight(0xffffff,n);l.position.set(x,y,z);scene.add(l)
}
let group,metrics,serial=0,mode='Frente',style='Original'
const views={Frente:[0,0,1],Perfil:[1,0,0],Topo:[0,1,.00001],Perspectiva:[.65,.35,1]}
const looks={Original:null,Argila:new T.MeshStandardMaterial({color:0xeac09e,roughness:.86}),Malha:new T.MeshBasicMaterial({wireframe:true,color:0x183d64})}
function size(){
 const a=view.clientWidth/view.clientHeight,h=1.23/Math.min(1,a)
 Object.assign(cam,{left:-a*h,right:a*h,top:h,bottom:-h});cam.updateProjectionMatrix()
 r.setSize(view.clientWidth,view.clientHeight);render()
}
new ResizeObserver(size).observe(view)
function frame(v){
 mode=v;cam.position.set(...views[v]).normalize().multiplyScalar(5);ctrl.target.set(0,0,0);cam.zoom=1;ctrl.update();size()
}
function command({vista,acabamento}={}){
 if(Object.hasOwn(views,vista))frame(vista)
 if(Object.hasOwn(looks,acabamento)){
  style=acabamento
  group?.traverse(t=>{if(t.isMesh)t.material=looks[style]||t.userData.savedMaterial})
 }
 for(const b of $('bar').children)b.classList.toggle('active',[mode,style].includes(b.textContent))
 render()
 return {modelo:metrics??null,vista:mode,acabamento:style}
}
for(let k of [...Object.keys(views),...Object.keys(looks)]){
 let b=document.createElement('button');b.textContent=k;b.onclick=()=>command(Object.hasOwn(views,k)?{vista:k}:{acabamento:k});$('bar').append(b)
}
function release(g){
 g?.traverse(t=>{
  if(!t.isMesh)return
  t.geometry.dispose()
  for(let m of [].concat(t.userData.savedMaterial||t.material)){
   for(let x of Object.values(m))if(x?.isTexture)x.dispose()
   m.dispose()
  }
 })
}
async function load(file){
 if(!file)return
 const job=++serial
 $('stats').textContent='Lendo GLB…'
 let next
 try{
  if(!/\.glb$/i.test(file.name))throw Error()
  const bytes=await file.arrayBuffer(),dv=new DataView(bytes)
  if(dv.getUint32(0,true)!==0x46546c67||dv.getUint32(4,true)!==2||dv.getUint32(8,true)!==bytes.byteLength)throw Error()
  const manager=new T.LoadingManager()
  manager.setURLModifier(url=>{if(!url.startsWith('blob:')&&!url.startsWith('data:'))throw Error();return url})
  const gltf=await new GLTFLoader(manager).setMeshoptDecoder(MeshoptDecoder).parseAsync(bytes,'')
  next=gltf.scene
  if(serial!==job){release(next);return}
  let triangles=0,meshes=0
  next.traverse(o=>{
   if(o.isLight)o.visible=false
   if(o.isMesh){o.userData.savedMaterial=o.material;meshes++;triangles+=(o.geometry.index||o.geometry.attributes.position).count/3}
  })
  const bounds=new T.Box3().setFromObject(next,true),dims=bounds.getSize(new T.Vector3()),d=Math.max(...dims.toArray())
  if(!meshes||!Number.isFinite(d)||d<=0)throw Error()
  const holder=new T.Group();holder.add(next);holder.scale.setScalar(2/d);holder.position.copy(bounds.getCenter(new T.Vector3())).multiplyScalar(-2/d)
  if(group){scene.remove(group);release(group)}
  group=holder;scene.add(group)
  metrics={dimensoes_xyz_mm:dims.toArray().map(v=>+(1000*v).toFixed(2)),malhas:meshes,triangulos:Math.round(triangles)}
  $('welcome').hidden=true
  $('stats').textContent=file.name+'\n'+metrics.dimensoes_xyz_mm.join(' × ')+' mm (Y vertical) · '+metrics.triangulos+' triângulos'
  command({vista:'Frente',acabamento:'Original'})
 }catch{
  if(next&&next.parent!==group)release(next)
  if(serial===job)$('stats').textContent='Não foi possível abrir. Use GLB 2.0 com recursos incorporados, sem Draco.'+(metrics?' Modelo anterior mantido.':'')
 }
}
$('open').onclick=()=>$('file').click()
$('file').onchange=e=>{load(e.target.files[0]);e.target.value=''}
view.ondragover=e=>e.preventDefault()
view.ondrop=e=>{e.preventDefault();load(e.dataTransfer.files[0])}
command({vista:'Frente'})
const context=document.modelContext||navigator.modelContext
if(context)Promise.resolve(context.registerTool({name:'cw3d_meshy',description:'Inspect the selected local GLB and switch camera or shading. Use Abrir GLB to select a file. No Meshy account calls.',inputSchema:{type:'object',properties:{vista:{type:'string',enum:Object.keys(views)},acabamento:{type:'string',enum:Object.keys(looks)}}},execute:async input=>({content:[{type:'text',text:JSON.stringify(command(input))}]})})).catch(()=>{})

