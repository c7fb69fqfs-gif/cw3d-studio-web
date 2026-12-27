import * as T from 'three'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'
import {STLExporter} from 'three/examples/jsm/exporters/STLExporter.js'
import J from '@jscad/modeling'
import {formats} from './formats.js'
const $=id=>document.getElementById(id), view=$('view'), scene=new T.Scene(), cam=new T.PerspectiveCamera(36,1,.01,50000)
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
renderer.setPixelRatio(Math.min(devicePixelRatio,2))
view.append(renderer.domElement)
scene.background=new T.Color(0xedf2f8)
cam.up.set(0,0,1)
const controls=new OrbitControls(cam,renderer.domElement),sun=new T.DirectionalLight(0xfffafa),rim=new T.DirectionalLight(0xcdeaff,2)
sun.position.set(-3,-4,7);rim.position.set(3,5,2)
const grid=new T.GridHelper(1000,100,0xa3b7d0,0xd4dfec)
grid.rotation.x=Math.PI/2
scene.add(grid,sun,rim,new T.HemisphereLight(0xffffff,0xc9d7f0,1.6))
const render=()=>renderer.render(scene,cam)
controls.addEventListener('change',render)
new ResizeObserver(()=>{let w=view.clientWidth,h=view.clientHeight;if(w*h){renderer.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix();fit()}}).observe(view)
let state,mesh,info,tri=[],index=0,dir=[1,-1.4,1.1],before=[],after=[]
const base={color:'#2375df',mat:'Acetinado',light:3,parts:[]}
const part=(type,op='union',r=15,h=20,z=h/2,x=0,y=0)=>({type,op,x,y,z,r,h,w:30,d:25,rx:0,ry:0,rz:0})
const demo={...base,parts:[part('cylinder','union',43,8),part('cylinder','union',25,21,17),part('cylinder','union',21,6,30),part('cylinder','subtract',14,50),...Array.from({length:6},(_,i)=>part('cylinder','subtract',4,16,4,34*Math.cos(i*Math.PI/3),34*Math.sin(i*Math.PI/3)))]}
const types={box:'Bloco',sphere:'Esfera',cylinder:'Cilindro'},ops={union:'União',subtract:'Subtração',intersect:'Interseção'}
const dims={w:'Largura',d:'Fundo',h:'Altura',r:'Raio',x:'X',y:'Y',z:'Z',rx:'X°',ry:'Y°',rz:'Z°'}
function fit(){
 let b=mesh?new T.Box3().setFromObject(mesh):new T.Box3(new T.Vector3(-25,-25,0),new T.Vector3(25,25,30))
 b.getCenter(controls.target)
 cam.position.copy(controls.target).add(new T.Vector3(...dir).normalize().multiplyScalar(b.getSize(new T.Vector3()).length()*1.58/Math.min(1,cam.aspect)))
 controls.update();render()
}
function apply(s,record=true,frame=false){
 if(!Array.isArray(s.parts)||s.parts.length>60||!/^#[a-f0-9]{6}$/i.test(s.color)||!['Metal','Fosco','Acetinado'].includes(s.mat)||!Number.isFinite(s.light)||s.light<0||s.light>6)throw Error('Cena inválida')
 let solid
 const {primitives:P,transforms:A,booleans:B,measurements:M}=J
 s.parts.forEach((p,i)=>{
 if(!Object.hasOwn(types,p.type)||!Object.hasOwn(ops,p.op)||(!i&&p.op!='union'))throw Error('Confira o tipo e a operação inicial')
 for(let k in dims)if(!Number.isFinite(p[k])||Math.abs(p[k])>2000||('wdhr'.includes(k)&&p[k]<.01))throw Error('Dimensão ou posição inválida em '+k)
 let a=p.type==='box'?P.cuboid({size:[p.w,p.d,p.h]}):p.type==='sphere'?P.sphere({radius:p.r,segments:32}):P.cylinder({radius:p.r,height:p.h,segments:64})
 a=A.translate([p.x,p.y,p.z],A.rotate([p.rx,p.ry,p.rz].map(n=>n*Math.PI/180),a))
 solid=i?B[p.op](solid,a):a
 if(!solid.polygons.length)throw Error('Resultado vazio na etapa '+(i+1))
 })
 let next=[],metrics=null,g
 if(solid){
 solid=J.geometries.geom3.create(J.geometries.geom3.toPolygons(solid).map(p=>J.geometries.poly3.create(p.vertices.map(v=>v.map(n=>+n.toFixed(8))))))
 solid=J.modifiers.generalize({triangulate:true},solid)
 next=solid.polygons.map(p=>p.vertices)
 if(!next.length||next.some(t=>t.length!==3))throw Error('Falha de triangulação')
 const edges=new Set()
 for(const t of next)t.forEach((a,i)=>{
 let b=t[(i+1)%3],key=a+'|'+b
 if(edges.has(key)||String(a)===String(b))throw Error('Aresta inválida. Ajuste as medidas.')
 edges.add(key)
 })
 for(const key of edges)if(!edges.has(key.split('|').reverse().join('|')))throw Error('Malha aberta. Ajuste as medidas.')
 let [a,b]=M.measureBoundingBox(solid)
 metrics={mm:b.map((v,i)=>+(v-a[i]).toFixed(3)),volume_mm3:+M.measureVolume(solid).toFixed(3),triangles:next.length}
 if(!(metrics.volume_mm3>0))throw Error('Volume inválido')
 g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(next.flat(2),3));g.computeVertexNormals()
 grid.position.z=a[2]-.05
 }
 if(record&&state){before.push(state);if(before.length>50)before.shift();after=[]}
 state=s;tri=next;info=metrics
 if(mesh){scene.remove(mesh);mesh.geometry.dispose();mesh.material.dispose();mesh=null}
 if(g){mesh=new T.Mesh(g,new T.MeshStandardMaterial({color:s.color,roughness:s.mat==='Metal'?.23:s.mat==='Fosco'?.95:.48,metalness:s.mat==='Metal'?.65:.05,wireframe:$('wire').classList.contains('active')}));scene.add(mesh)}
 sun.intensity=s.light
 $('stats').textContent=info?info.mm.join(' × ')+' mm   ·   '+(info.volume_mm3/1000).toFixed(2)+' cm³':'Adicione uma forma'
 index=Math.max(0,Math.min(index,s.parts.length-1))
 panel();if(frame)fit();else render()
 try{localStorage.setItem('cw3d.v1',JSON.stringify(state))}catch{$('status').textContent='Sem salvamento local'}
}
function safe(fn){try{fn()}catch(e){panel();$('status').textContent=e.message}}
function change(fn,frame=false){safe(()=>{let s=structuredClone(state);fn(s);apply(s,true,frame)})}
function panel(){
 $('list').replaceChildren()
 state.parts.forEach((p,i)=>{let b=document.createElement('button');b.textContent=(i+1)+'   '+types[p.type]+' · '+ops[p.op];b.className=i===index?'active':'';b.onclick=()=>{index=i;panel()};$('list').append(b)})
 for(let k of ['color','mat','light'])$(k).value=state[k]
 $('edit').replaceChildren()
 let p=state.parts[index];if(!p)return
 let fields=keys=>'<div class=row>'+keys.map(k=>'<label>'+dims[k]+'<input type=number step=any id=f'+k+' value="'+p[k]+'"></label>').join('')+'</div>'
 $('edit').innerHTML='<h4>'+types[p.type]+' '+(index+1)+' · mm</h4><div class=row><select aria-label="Operação" id=op '+(!index?'disabled':'')+'>'+Object.keys(ops).map(k=>'<option value='+k+'>'+ops[k]+'</option>').join('')+'</select><button id=del>Remover</button></div>'+fields(p.type==='box'?['w','d','h']:p.type==='sphere'?['r']:['r','h'])+fields(['x','y','z'])+fields(['rx','ry','rz'])
 $('op').value=p.op;$('op').onchange=e=>change(s=>s.parts[index].op=e.target.value)
 $('del').onclick=()=>change(s=>{s.parts.splice(index,1);if(s.parts.length)s.parts[0].op='union'},true)
 for(let k in dims)if($('f'+k))$('f'+k).onchange=e=>change(s=>s.parts[index][k]=e.target.valueAsNumber)
}
for(let k of ['color','mat','light'])$(k).onchange=e=>change(s=>s[k]=k==='light'?+e.target.value:e.target.value)
$('add').onclick=()=>change(s=>{index=s.parts.length;s.parts.push(part($('shape').value,'union',15,20,index?20:10,index?12:0))},true)
$('reset').onclick=()=>apply(base,true,true)
$('demo').onclick=()=>apply(demo,true,true)
$('undo').onclick=()=>{if(before.length){after.push(state);apply(before.pop(),false,true)}}
$('redo').onclick=()=>{if(after.length){before.push(state);apply(after.pop(),false,true)}}
for(let [k,v] of Object.entries({iso:dir,topo:[0,-.00001,1],front:[0,-1,0]}))$(k).onclick=()=>{dir=v;fit()}
$('wire').onclick=()=>{let w=$('wire').classList.toggle('active');if(mesh)mesh.material.wireframe=w;render()}
function dialog(html){$('body').innerHTML=html;$('result').textContent='';$('dlg').showModal()}
$('close').onclick=()=>$('dlg').close()
$('out').onclick=()=>{
 dialog('<h3>Exportar modelo</h3><p>Unidade em mm. 3MF contém geometria. STEP facetado é experimental.</p>')
 for(let ext of ['json','stl','3mf','scad','step','png']){
 let b=document.createElement('button');b.textContent=ext.toUpperCase();b.disabled=!mesh&&ext!='json'
 b.onclick=()=>{try{
 let data=ext==='json'?JSON.stringify(state):ext==='stl'?new STLExporter().parse(mesh,{binary:true}):ext==='png'?null:formats(ext,tri,state.parts)
 let a=document.createElement('a');a.download='cw3d_modelo_exportacao_v01.'+ext;a.href=data?URL.createObjectURL(new Blob([data])):renderer.domElement.toDataURL();a.click();if(data)setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }catch(e){$('result').textContent=e.message}}
 $('body').append(b)
 }}
function command({action,model}){
 if(action==='replace')apply({...base,...model,parts:model.parts.map(p=>({...part(p.type),...p}))},true,true)
 else if(action!=='inspect')throw Error('Use inspect ou replace')
 return {model:state,metrics:info}
}
$('bot').onclick=()=>{
 dialog('<h3>Codex · JSON</h3><p>Inspecione a cena ou edite o JSON e aplique. Desfazer restaura a versão anterior.</p><textarea aria-label="Modelo JSON" id=json></textarea><button id=read>Inspecionar</button><button id=go class=blue>Aplicar modelo</button>')
 function run(action){try{let r=command({action,model:action==='replace'?JSON.parse($('json').value):null});$('json').value=JSON.stringify(r.model,null,2);$('result').textContent=JSON.stringify(r.metrics)}catch(e){$('result').textContent=e.message}}
 $('read').onclick=()=>run('inspect');$('go').onclick=()=>run('replace');run('inspect')
}
try{apply(JSON.parse(localStorage.getItem('cw3d.v1'))||demo,false,true)}catch{apply(demo,false,true)}
async function register(){
 const m=document.modelContext||navigator.modelContext
 if(!m)throw Error()
 await m.registerTool({name:'cw3d_model',description:'Inspect scene or replace entire parametric model in mm. parts ordered: type box (w,d,h), cylinder (r,h), sphere (r); center x,y,z; rotations rx,ry,rz degrees; op union, subtract, intersect. Inspect first.',inputSchema:{type:'object',properties:{action:{type:'string',enum:['inspect','replace']},model:{type:'object',properties:{parts:{type:'array',items:{type:'object'}}}}},required:['action']},execute:async input=>({content:[{type:'text',text:JSON.stringify(command(input))}]})})
 $('status').textContent='WebMCP registrado · JSON disponível'
}
register().catch(()=>$('status').textContent='Codex via JSON · WebMCP indisponível')

