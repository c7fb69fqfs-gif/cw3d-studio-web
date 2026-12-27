import {zipSync,strToU8} from 'fflate'
export function formats(ext,tri,parts){
 if(ext==='scad'){
 let code=''
 for(let p of parts){
 let shape=p.type==='box'?'cube(['+[p.w,p.d,p.h]+'],center=true)':p.type==='sphere'?'sphere(r='+p.r+',$fn=32)':'cylinder(r='+p.r+',h='+p.h+',center=true)'
 let a='translate(['+[p.x,p.y,p.z]+']) rotate(['+[p.rx,p.ry,p.rz]+']) '+shape+';'
 code=code?({union:'union',subtract:'difference',intersect:'intersection'}[p.op])+'(){\n'+code+'\n'+a+'\n}':a
 }
 return '$fn=64;\n'+code
 }
 let verts=[],map=new Map(),faces=tri.map(t=>t.map(v=>{let k=v.join();if(!map.has(k)){map.set(k,verts.length);verts.push(v)}return map.get(k)}))
 if(ext==='3mf')return zipSync({
 '[Content_Types].xml':strToU8('<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>'),
 '_rels/.rels':strToU8('<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>'),
 '3D/3dmodel.model':strToU8('<model unit="millimeter" xml:lang="pt-BR" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02"><resources><object id="1" type="model"><mesh><vertices>'+verts.map(([x,y,z])=>'<vertex x="'+x+'" y="'+y+'" z="'+z+'"/>').join('')+'</vertices><triangles>'+faces.map(([a,b,c])=>'<triangle v1="'+a+'" v2="'+b+'" v3="'+c+'"/>').join('')+'</triangles></mesh></object></resources><build><item objectid="1"/></build></model>')})
 let rows=[],add=s=>'#'+rows.push(s),edges=new Map(),adj=faces.map(()=>[])
 faces.forEach((t,i)=>t.forEach((a,j)=>{let b=t[(j+1)%3],key=[a,b].join(),rev=[b,a].join()
 if(edges.has(key))throw Error('Aresta duplicada')
 edges.set(key,i)
 if(edges.has(rev)){let k=edges.get(rev);adj[i].push(k);adj[k].push(i)}
 }))
 if(adj.some(a=>a.length!==3))throw Error('STEP requer malha fechada')
 let pts=verts.map(v=>add("CARTESIAN_POINT('',("+v.map(x=>x.toFixed(9))+"))"))
 let refs=faces.map(t=>add("FACE('',("+add("FACE_OUTER_BOUND('',"+add("POLY_LOOP('',("+t.map(i=>pts[i])+"))")+",.T.)")+"))"))
 let shells=[],seen=new Set()
 faces.forEach((_,i)=>{if(seen.has(i))return
 let todo=[i],group=[],vol=0
 while(todo.length){let k=todo.pop();if(seen.has(k))continue
 seen.add(k);todo.push(...adj[k]);group.push(refs[k])
 let [[a,b,c],[d,e,f],[g,h,j]]=faces[k].map(n=>verts[n])
 vol+=a*(e*j-f*h)-b*(d*j-f*g)+c*(d*h-e*g)
 }
 if(vol<=0)throw Error('Cavidade interna sem suporte em STEP')
 shells.push(add("FACETED_BREP('',"+add("CLOSED_SHELL('',("+group+"))")+")"))
 })
 let ctx=add("(GEOMETRIC_REPRESENTATION_CONTEXT(3) GLOBAL_UNIT_ASSIGNED_CONTEXT((#"+(rows.length+2)+",#"+(rows.length+3)+",#"+(rows.length+4)+")) REPRESENTATION_CONTEXT('','3D'))")
 add('(LENGTH_UNIT() NAMED_UNIT(*) SI_UNIT(.MILLI.,.METRE.))')
 add('(NAMED_UNIT(*) PLANE_ANGLE_UNIT() SI_UNIT($,.RADIAN.))')
 add('(NAMED_UNIT(*) SI_UNIT($,.STERADIAN.) SOLID_ANGLE_UNIT())')
 let rep=add("FACETED_BREP_SHAPE_REPRESENTATION('',("+shells+"),"+ctx+")")
 let app=add("APPLICATION_CONTEXT('automotive design')"),pc=add("PRODUCT_CONTEXT('',"+app+",'mechanical')"),prod=add("PRODUCT('CW3D','CW3D','',("+pc+"))"),form=add("PRODUCT_DEFINITION_FORMATION('1','',"+prod+")"),dc=add("PRODUCT_DEFINITION_CONTEXT('part definition',"+app+",'design')"),pd=add("PRODUCT_DEFINITION('design','',"+form+","+dc+")"),shape=add("PRODUCT_DEFINITION_SHAPE('','',"+pd+")")
 add("SHAPE_DEFINITION_REPRESENTATION("+shape+","+rep+")")
 return "ISO-10303-21;\nHEADER;\nFILE_DESCRIPTION(('CW3D'),'2;1');\nFILE_NAME('model.step','"+new Date().toISOString().slice(0,19)+"',('CW3D'),('CW3D'),'CW3D','CW3D','');\nFILE_SCHEMA(('AUTOMOTIVE_DESIGN'));\nENDSEC;\nDATA;\n"+rows.map((s,i)=>'#'+(i+1)+'='+s+';').join('\n')+'\nENDSEC;\nEND-ISO-10303-21;'
}
