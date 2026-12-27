(()=>{var I3=Object.create;var ip=Object.defineProperty;var D3=Object.getOwnPropertyDescriptor;var L3=Object.getOwnPropertyNames;var N3=Object.getPrototypeOf,U3=Object.prototype.hasOwnProperty;var S=(n,e)=>()=>(e||n((e={exports:{}}).exports,e),e.exports);var O3=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of L3(e))!U3.call(n,r)&&r!==t&&ip(n,r,{get:()=>e[r],enumerable:!(i=D3(e,r))||i.enumerable});return n};var F3=(n,e,t)=>(t=n!=null?I3(N3(n)):{},O3(e||!n||!n.__esModule?ip(t,"default",{value:n,enumerable:!0}):t,n));var Ce=S(($9,zm)=>{var Bm=n=>n.reduce((e,t)=>Array.isArray(t)?e.concat(Bm(t)):e.concat(t),[]);zm.exports=Bm});var km=S((J9,qm)=>{var cL=n=>Object.assign({},n);qm.exports=cL});var Hm=S((K9,Vm)=>{var lL=(n,e,t)=>(n[0]=e[0]+t[0],n[1]=e[1]+t[1],n[2]=e[2]+t[2],n[3]=e[3]+t[3],n[4]=e[4]+t[4],n[5]=e[5]+t[5],n[6]=e[6]+t[6],n[7]=e[7]+t[7],n[8]=e[8]+t[8],n[9]=e[9]+t[9],n[10]=e[10]+t[10],n[11]=e[11]+t[11],n[12]=e[12]+t[12],n[13]=e[13]+t[13],n[14]=e[14]+t[14],n[15]=e[15]+t[15],n);Vm.exports=lL});var Oa=S((j9,Gm)=>{var hL=()=>[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];Gm.exports=hL});var Xm=S((Q9,Wm)=>{var uL=Oa(),fL=n=>{let e=uL();return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],e};Wm.exports=fL});var Qh=S((eX,Ym)=>{var dL=(n,e)=>(n[0]=e[0],n[1]=e[1],n[2]=e[2],n[3]=e[3],n[4]=e[4],n[5]=e[5],n[6]=e[6],n[7]=e[7],n[8]=e[8],n[9]=e[9],n[10]=e[10],n[11]=e[11],n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15],n);Ym.exports=dL});var $m=S((tX,Zm)=>{var pL=(n,e)=>{let t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],w=t*a-i*o,M=t*c-r*o,v=t*l-s*o,P=i*c-r*a,E=i*l-s*a,b=r*l-s*c,T=h*x-u*g,_=h*m-f*g,y=h*p-d*g,R=u*m-f*x,D=u*p-d*x,N=f*p-d*m,U=w*N-M*D+v*R+P*y-E*_+b*T;return U?(U=1/U,n[0]=(a*N-c*D+l*R)*U,n[1]=(r*D-i*N-s*R)*U,n[2]=(x*b-m*E+p*P)*U,n[3]=(f*E-u*b-d*P)*U,n[4]=(c*y-o*N-l*_)*U,n[5]=(t*N-r*y+s*_)*U,n[6]=(m*v-g*b-p*M)*U,n[7]=(h*b-f*v+d*M)*U,n[8]=(o*D-a*y+l*T)*U,n[9]=(i*y-t*D-s*T)*U,n[10]=(g*E-x*v+p*w)*U,n[11]=(u*v-h*E-d*w)*U,n[12]=(a*_-o*R-c*T)*U,n[13]=(t*R-i*_+r*T)*U,n[14]=(x*M-g*P-m*w)*U,n[15]=(h*P-u*M+f*w)*U,n):null};Zm.exports=pL});var Km=S((nX,Jm)=>{var mL=(n,e)=>n[0]===e[0]&&n[1]===e[1]&&n[2]===e[2]&&n[3]===e[3]&&n[4]===e[4]&&n[5]===e[5]&&n[6]===e[6]&&n[7]===e[7]&&n[8]===e[8]&&n[9]===e[9]&&n[10]===e[10]&&n[11]===e[11]&&n[12]===e[12]&&n[13]===e[13]&&n[14]===e[14]&&n[15]===e[15];Jm.exports=mL});var Xe=S((iX,jm)=>{var gL=Math.PI*2;jm.exports={EPS:1e-5,NEPS:1e-13,TAU:gL,spatialResolution:1e5}});var Dt=S((rX,eg)=>{var{NEPS:xL}=Xe(),Qm=n=>Math.abs(n)<xL?0:n,vL=n=>Qm(Math.sin(n)),_L=n=>Qm(Math.cos(n));eg.exports={sin:vL,cos:_L}});var eu=S((sX,tg)=>{var yL=n=>(n[0]=1,n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=1,n[6]=0,n[7]=0,n[8]=0,n[9]=0,n[10]=1,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n);tg.exports=yL});var tu=S((oX,ng)=>{var{EPS:ML}=Xe(),{sin:SL,cos:wL}=Dt(),bL=eu(),EL=(n,e,t)=>{let[i,r,s]=t,o=i*i+r*r+s*s;if(Math.abs(o)<ML)return bL(n);let a=1/Math.sqrt(o);i*=a,r*=a,s*=a;let c=SL(e),l=wL(e),h=1-l;return n[0]=i*i*h+l,n[1]=r*i*h+s*c,n[2]=s*i*h-r*c,n[3]=0,n[4]=i*r*h-s*c,n[5]=r*r*h+l,n[6]=s*r*h+i*c,n[7]=0,n[8]=i*s*h+r*c,n[9]=r*s*h-i*c,n[10]=s*s*h+l,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n};ng.exports=EL});var rg=S((aX,ig)=>{var AL=(n,e)=>(n[0]=e[0],n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=e[1],n[6]=0,n[7]=0,n[8]=0,n[9]=0,n[10]=e[2],n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n);ig.exports=AL});var og=S((cX,sg)=>{var{sin:nu,cos:iu}=Dt(),TL=(n,e,t,i)=>{let r=nu(e),s=iu(e),o=nu(t),a=iu(t),c=nu(i),l=iu(i);return n[0]=a*s,n[1]=a*r,n[2]=-o,n[3]=0,n[4]=c*o*s-l*r,n[5]=l*s+c*o*r,n[6]=c*a,n[7]=0,n[8]=c*r+l*o*s,n[9]=l*o*r-c*s,n[10]=l*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n};sg.exports=TL});var cg=S((lX,ag)=>{var CL=(n,e)=>(n[0]=1,n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=1,n[6]=0,n[7]=0,n[8]=0,n[9]=0,n[10]=1,n[11]=0,n[12]=e[0],n[13]=e[1],n[14]=e[2],n[15]=1,n);ag.exports=CL});var hg=S((hX,lg)=>{var PL=Oa(),RL=(n,e,t,i,r,s,o,a,c,l,h,u,f,d,g,x)=>{let m=PL();return m[0]=n,m[1]=e,m[2]=t,m[3]=i,m[4]=r,m[5]=s,m[6]=o,m[7]=a,m[8]=c,m[9]=l,m[10]=h,m[11]=u,m[12]=f,m[13]=d,m[14]=g,m[15]=x,m};lg.exports=RL});var ru=S((uX,ug)=>{var IL=(n,e)=>(n[0]=Math.abs(e[0]),n[1]=Math.abs(e[1]),n[2]=Math.abs(e[2]),n);ug.exports=IL});var su=S((fX,fg)=>{var DL=(n,e,t)=>(n[0]=e[0]+t[0],n[1]=e[1]+t[1],n[2]=e[2]+t[2],n);fg.exports=DL});var Vs=S((dX,dg)=>{var LL=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2];dg.exports=LL});var mg=S((pX,pg)=>{var NL=Vs(),UL=(n,e)=>{let t=n[0],i=n[1],r=n[2],s=e[0],o=e[1],a=e[2],c=Math.sqrt(t*t+i*i+r*r),l=Math.sqrt(s*s+o*o+a*a),h=c*l,u=h&&NL(n,e)/h;return Math.acos(Math.min(Math.max(u,-1),1))};pg.exports=UL});var Hs=S((mX,gg)=>{var OL=()=>[0,0,0];gg.exports=OL});var vg=S((gX,xg)=>{var FL=Hs(),BL=n=>{let e=FL();return e[0]=n[0],e[1]=n[1],e[2]=n[2],e};xg.exports=BL});var ou=S((xX,_g)=>{var zL=(n,e)=>(n[0]=e[0],n[1]=e[1],n[2]=e[2],n);_g.exports=zL});var Yr=S((vX,yg)=>{var qL=(n,e,t)=>{let i=e[0],r=e[1],s=e[2],o=t[0],a=t[1],c=t[2];return n[0]=r*c-s*a,n[1]=s*o-i*c,n[2]=i*a-r*o,n};yg.exports=qL});var au=S((_X,Mg)=>{var kL=(n,e)=>{let t=e[0]-n[0],i=e[1]-n[1],r=e[2]-n[2];return Math.sqrt(t*t+i*i+r*r)};Mg.exports=kL});var wg=S((yX,Sg)=>{var VL=(n,e,t)=>(n[0]=e[0]/t[0],n[1]=e[1]/t[1],n[2]=e[2]/t[2],n);Sg.exports=VL});var Eg=S((MX,bg)=>{var HL=(n,e)=>n[0]===e[0]&&n[1]===e[1]&&n[2]===e[2];bg.exports=HL});var Tg=S((SX,Ag)=>{var GL=(n,e)=>(n[0]=e,n[1]=e,n[2]=e,n);Ag.exports=GL});var Pg=S((wX,Cg)=>{var WL=Hs(),XL=(n,e,t)=>{let i=WL();return i[0]=n,i[1]=e,i[2]=t,i};Cg.exports=XL});var Ig=S((bX,Rg)=>{var YL=(n,e,t=0)=>(n[0]=e[0],n[1]=e[1],n[2]=t,n);Rg.exports=YL});var cu=S((EX,Dg)=>{var ZL=n=>{let e=n[0],t=n[1],i=n[2];return Math.sqrt(e*e+t*t+i*i)};Dg.exports=ZL});var Ng=S((AX,Lg)=>{var $L=(n,e,t,i)=>(n[0]=e[0]+i*(t[0]-e[0]),n[1]=e[1]+i*(t[1]-e[1]),n[2]=e[2]+i*(t[2]-e[2]),n);Lg.exports=$L});var lu=S((TX,Ug)=>{var JL=(n,e,t)=>(n[0]=Math.max(e[0],t[0]),n[1]=Math.max(e[1],t[1]),n[2]=Math.max(e[2],t[2]),n);Ug.exports=JL});var hu=S((CX,Og)=>{var KL=(n,e,t)=>(n[0]=Math.min(e[0],t[0]),n[1]=Math.min(e[1],t[1]),n[2]=Math.min(e[2],t[2]),n);Og.exports=KL});var Bg=S((PX,Fg)=>{var jL=(n,e,t)=>(n[0]=e[0]*t[0],n[1]=e[1]*t[1],n[2]=e[2]*t[2],n);Fg.exports=jL});var qg=S((RX,zg)=>{var QL=(n,e)=>(n[0]=-e[0],n[1]=-e[1],n[2]=-e[2],n);zg.exports=QL});var Fa=S((IX,kg)=>{var eN=(n,e)=>{let t=e[0],i=e[1],r=e[2],s=t*t+i*i+r*r;return s>0&&(s=1/Math.sqrt(s)),n[0]=t*s,n[1]=i*s,n[2]=r*s,n};kg.exports=eN});var Hg=S((DX,Vg)=>{var tN=ru(),nN=Hs(),iN=Yr(),rN=(n,e)=>{let t=tN(nN(),e),i=0+(t[0]<t[1]&&t[0]<t[2]),r=0+(t[1]<=t[0]&&t[1]<t[2]),s=0+(t[2]<=t[0]&&t[2]<=t[1]);return iN(n,e,[i,r,s])};Vg.exports=rN});var Wg=S((LX,Gg)=>{var sN=(n,e,t,i)=>{let r=[],s=[];return r[0]=e[0]-t[0],r[1]=e[1]-t[1],r[2]=e[2]-t[2],s[0]=r[0],s[1]=r[1]*Math.cos(i)-r[2]*Math.sin(i),s[2]=r[1]*Math.sin(i)+r[2]*Math.cos(i),n[0]=s[0]+t[0],n[1]=s[1]+t[1],n[2]=s[2]+t[2],n};Gg.exports=sN});var Yg=S((NX,Xg)=>{var oN=(n,e,t,i)=>{let r=[],s=[];return r[0]=e[0]-t[0],r[1]=e[1]-t[1],r[2]=e[2]-t[2],s[0]=r[2]*Math.sin(i)+r[0]*Math.cos(i),s[1]=r[1],s[2]=r[2]*Math.cos(i)-r[0]*Math.sin(i),n[0]=s[0]+t[0],n[1]=s[1]+t[1],n[2]=s[2]+t[2],n};Xg.exports=oN});var $g=S((UX,Zg)=>{var aN=(n,e,t,i)=>{let r=[],s=[];return r[0]=e[0]-t[0],r[1]=e[1]-t[1],s[0]=r[0]*Math.cos(i)-r[1]*Math.sin(i),s[1]=r[0]*Math.sin(i)+r[1]*Math.cos(i),n[0]=s[0]+t[0],n[1]=s[1]+t[1],n[2]=e[2],n};Zg.exports=aN});var uu=S((OX,Jg)=>{var cN=(n,e,t)=>(n[0]=e[0]*t,n[1]=e[1]*t,n[2]=e[2]*t,n);Jg.exports=cN});var jg=S((FX,Kg)=>{var lN=(n,e,t)=>(n[0]=Math.round(e[0]/t)*t+0,n[1]=Math.round(e[1]/t)*t+0,n[2]=Math.round(e[2]/t)*t+0,n);Kg.exports=lN});var fu=S((BX,Qg)=>{var hN=(n,e)=>{let t=e[0]-n[0],i=e[1]-n[1],r=e[2]-n[2];return t*t+i*i+r*r};Qg.exports=hN});var du=S((zX,e0)=>{var uN=n=>{let e=n[0],t=n[1],i=n[2];return e*e+t*t+i*i};e0.exports=uN});var Gs=S((qX,t0)=>{var fN=(n,e,t)=>(n[0]=e[0]-t[0],n[1]=e[1]-t[1],n[2]=e[2]-t[2],n);t0.exports=fN});var i0=S((kX,n0)=>{var dN=n=>`[${n[0].toFixed(7)}, ${n[1].toFixed(7)}, ${n[2].toFixed(7)}]`;n0.exports=dN});var s0=S((VX,r0)=>{var pN=(n,e,t)=>{let i=e[0],r=e[1],s=e[2],o=t[3]*i+t[7]*r+t[11]*s+t[15];return o=o||1,n[0]=(t[0]*i+t[4]*r+t[8]*s+t[12])/o,n[1]=(t[1]*i+t[5]*r+t[9]*s+t[13])/o,n[2]=(t[2]*i+t[6]*r+t[10]*s+t[14])/o,n};r0.exports=pN});var xe=S((HX,o0)=>{o0.exports={abs:ru(),add:su(),angle:mg(),clone:vg(),copy:ou(),create:Hs(),cross:Yr(),distance:au(),divide:wg(),dot:Vs(),equals:Eg(),fromScalar:Tg(),fromValues:Pg(),fromVec2:Ig(),length:cu(),lerp:Ng(),max:lu(),min:hu(),multiply:Bg(),negate:qg(),normalize:Fa(),orthogonal:Hg(),rotateX:Wg(),rotateY:Yg(),rotateZ:$g(),scale:uu(),snap:jg(),squaredDistance:fu(),squaredLength:du(),subtract:Gs(),toString:i0(),transform:s0()}});var c0=S((GX,a0)=>{var bi=xe(),mN=tu(),gN=(n,e,t)=>{let i=bi.normalize(bi.create(),e),r=bi.normalize(bi.create(),t),s=bi.cross(bi.create(),r,i),o=bi.dot(r,i);if(o===-1)return mN(n,Math.PI,bi.orthogonal(s,i));let a=1/(1+o);return n[0]=s[0]*s[0]*a+o,n[1]=s[1]*s[0]*a-s[2],n[2]=s[2]*s[0]*a+s[1],n[3]=0,n[4]=s[0]*s[1]*a+s[2],n[5]=s[1]*s[1]*a+o,n[6]=s[2]*s[1]*a-s[0],n[7]=0,n[8]=s[0]*s[2]*a-s[1],n[9]=s[1]*s[2]*a+s[0],n[10]=s[2]*s[2]*a+o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n};a0.exports=gN});var h0=S((WX,l0)=>{var{sin:xN,cos:vN}=Dt(),_N=(n,e)=>{let t=xN(e),i=vN(e);return n[0]=1,n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=i,n[6]=t,n[7]=0,n[8]=0,n[9]=-t,n[10]=i,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n};l0.exports=_N});var f0=S((XX,u0)=>{var{sin:yN,cos:MN}=Dt(),SN=(n,e)=>{let t=yN(e),i=MN(e);return n[0]=i,n[1]=0,n[2]=-t,n[3]=0,n[4]=0,n[5]=1,n[6]=0,n[7]=0,n[8]=t,n[9]=0,n[10]=i,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n};u0.exports=SN});var p0=S((YX,d0)=>{var{sin:wN,cos:bN}=Dt(),EN=(n,e)=>{let t=wN(e),i=bN(e);return n[0]=i,n[1]=t,n[2]=0,n[3]=0,n[4]=-t,n[5]=i,n[6]=0,n[7]=0,n[8]=0,n[9]=0,n[10]=1,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n};d0.exports=EN});var g0=S((ZX,m0)=>{var AN=n=>n[0]===1&&n[1]===0&&n[2]===0&&n[3]===0&&n[4]===0&&n[5]===1&&n[6]===0&&n[7]===0&&n[8]===0&&n[9]===0&&n[10]===1&&n[11]===0&&n[12]===0&&n[13]===0&&n[14]===0&&n[15]===1;m0.exports=AN});var v0=S(($X,x0)=>{var TN=n=>ri(n[1])&&ri(n[2])&&ri(n[3])&&ri(n[4])&&ri(n[6])&&ri(n[7])&&ri(n[8])&&ri(n[9])&&ri(n[11])&&n[15]===1,ri=n=>Math.abs(n)<Number.EPSILON;x0.exports=TN});var y0=S((JX,_0)=>{var CN=n=>{let e=n[4]*n[9]-n[8]*n[5],t=n[8]*n[1]-n[0]*n[9],i=n[0]*n[5]-n[4]*n[1];return e*n[2]+t*n[6]+i*n[10]<0};_0.exports=CN});var S0=S((KX,M0)=>{var PN=(n,e)=>{let[t,i,r,s]=e;return n[0]=1-2*t*t,n[1]=-2*i*t,n[2]=-2*r*t,n[3]=0,n[4]=-2*t*i,n[5]=1-2*i*i,n[6]=-2*r*i,n[7]=0,n[8]=-2*t*r,n[9]=-2*i*r,n[10]=1-2*r*r,n[11]=0,n[12]=2*t*s,n[13]=2*i*s,n[14]=2*r*s,n[15]=1,n};M0.exports=PN});var b0=S((jX,w0)=>{var RN=(n,e,t)=>{let i=e[0],r=e[1],s=e[2],o=e[3],a=e[4],c=e[5],l=e[6],h=e[7],u=e[8],f=e[9],d=e[10],g=e[11],x=e[12],m=e[13],p=e[14],w=e[15],M=t[0],v=t[1],P=t[2],E=t[3];return n[0]=M*i+v*a+P*u+E*x,n[1]=M*r+v*c+P*f+E*m,n[2]=M*s+v*l+P*d+E*p,n[3]=M*o+v*h+P*g+E*w,M=t[4],v=t[5],P=t[6],E=t[7],n[4]=M*i+v*a+P*u+E*x,n[5]=M*r+v*c+P*f+E*m,n[6]=M*s+v*l+P*d+E*p,n[7]=M*o+v*h+P*g+E*w,M=t[8],v=t[9],P=t[10],E=t[11],n[8]=M*i+v*a+P*u+E*x,n[9]=M*r+v*c+P*f+E*m,n[10]=M*s+v*l+P*d+E*p,n[11]=M*o+v*h+P*g+E*w,M=t[12],v=t[13],P=t[14],E=t[15],n[12]=M*i+v*a+P*u+E*x,n[13]=M*r+v*c+P*f+E*m,n[14]=M*s+v*l+P*d+E*p,n[15]=M*o+v*h+P*g+E*w,n};w0.exports=RN});var A0=S((QX,E0)=>{var{EPS:IN}=Xe(),{sin:DN,cos:LN}=Dt(),NN=Qh(),UN=(n,e,t,i)=>{let[r,s,o]=i,a=r*r+s*s+o*o;if(Math.abs(a)<IN)return NN(n,e);let c=1/Math.sqrt(a);r*=c,s*=c,o*=c;let l=DN(t),h=LN(t),u=1-h,f=e[0],d=e[1],g=e[2],x=e[3],m=e[4],p=e[5],w=e[6],M=e[7],v=e[8],P=e[9],E=e[10],b=e[11],T=r*r*u+h,_=s*r*u+o*l,y=o*r*u-s*l,R=r*s*u-o*l,D=s*s*u+h,N=o*s*u+r*l,U=r*o*u+s*l,V=s*o*u-r*l,L=o*o*u+h;return n[0]=f*T+m*_+v*y,n[1]=d*T+p*_+P*y,n[2]=g*T+w*_+E*y,n[3]=x*T+M*_+b*y,n[4]=f*R+m*D+v*N,n[5]=d*R+p*D+P*N,n[6]=g*R+w*D+E*N,n[7]=x*R+M*D+b*N,n[8]=f*U+m*V+v*L,n[9]=d*U+p*V+P*L,n[10]=g*U+w*V+E*L,n[11]=x*U+M*V+b*L,e!==n&&(n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15]),n};E0.exports=UN});var C0=S((eY,T0)=>{var{sin:ON,cos:FN}=Dt(),BN=(n,e,t)=>{let i=ON(t),r=FN(t),s=e[4],o=e[5],a=e[6],c=e[7],l=e[8],h=e[9],u=e[10],f=e[11];return e!==n&&(n[0]=e[0],n[1]=e[1],n[2]=e[2],n[3]=e[3],n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15]),n[4]=s*r+l*i,n[5]=o*r+h*i,n[6]=a*r+u*i,n[7]=c*r+f*i,n[8]=l*r-s*i,n[9]=h*r-o*i,n[10]=u*r-a*i,n[11]=f*r-c*i,n};T0.exports=BN});var R0=S((tY,P0)=>{var{sin:zN,cos:qN}=Dt(),kN=(n,e,t)=>{let i=zN(t),r=qN(t),s=e[0],o=e[1],a=e[2],c=e[3],l=e[8],h=e[9],u=e[10],f=e[11];return e!==n&&(n[4]=e[4],n[5]=e[5],n[6]=e[6],n[7]=e[7],n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15]),n[0]=s*r-l*i,n[1]=o*r-h*i,n[2]=a*r-u*i,n[3]=c*r-f*i,n[8]=s*i+l*r,n[9]=o*i+h*r,n[10]=a*i+u*r,n[11]=c*i+f*r,n};P0.exports=kN});var D0=S((nY,I0)=>{var{sin:VN,cos:HN}=Dt(),GN=(n,e,t)=>{let i=VN(t),r=HN(t),s=e[0],o=e[1],a=e[2],c=e[3],l=e[4],h=e[5],u=e[6],f=e[7];return e!==n&&(n[8]=e[8],n[9]=e[9],n[10]=e[10],n[11]=e[11],n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15]),n[0]=s*r+l*i,n[1]=o*r+h*i,n[2]=a*r+u*i,n[3]=c*r+f*i,n[4]=l*r-s*i,n[5]=h*r-o*i,n[6]=u*r-a*i,n[7]=f*r-c*i,n};I0.exports=GN});var N0=S((iY,L0)=>{var WN=(n,e,t)=>{let i=t[0],r=t[1],s=t[2];return n[0]=e[0]*i,n[1]=e[1]*i,n[2]=e[2]*i,n[3]=e[3]*i,n[4]=e[4]*r,n[5]=e[5]*r,n[6]=e[6]*r,n[7]=e[7]*r,n[8]=e[8]*s,n[9]=e[9]*s,n[10]=e[10]*s,n[11]=e[11]*s,n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15],n};L0.exports=WN});var O0=S((rY,U0)=>{var XN=(n,e,t)=>(n[0]=e[0]-t[0],n[1]=e[1]-t[1],n[2]=e[2]-t[2],n[3]=e[3]-t[3],n[4]=e[4]-t[4],n[5]=e[5]-t[5],n[6]=e[6]-t[6],n[7]=e[7]-t[7],n[8]=e[8]-t[8],n[9]=e[9]-t[9],n[10]=e[10]-t[10],n[11]=e[11]-t[11],n[12]=e[12]-t[12],n[13]=e[13]-t[13],n[14]=e[14]-t[14],n[15]=e[15]-t[15],n);U0.exports=XN});var B0=S((sY,F0)=>{var YN=n=>n.map(e=>e.toFixed(7)).toString();F0.exports=YN});var q0=S((oY,z0)=>{var ZN=(n,e,t)=>{let i=t[0],r=t[1],s=t[2],o,a,c,l,h,u,f,d,g,x,m,p;return e===n?(n[12]=e[0]*i+e[4]*r+e[8]*s+e[12],n[13]=e[1]*i+e[5]*r+e[9]*s+e[13],n[14]=e[2]*i+e[6]*r+e[10]*s+e[14],n[15]=e[3]*i+e[7]*r+e[11]*s+e[15]):(o=e[0],a=e[1],c=e[2],l=e[3],h=e[4],u=e[5],f=e[6],d=e[7],g=e[8],x=e[9],m=e[10],p=e[11],n[0]=o,n[1]=a,n[2]=c,n[3]=l,n[4]=h,n[5]=u,n[6]=f,n[7]=d,n[8]=g,n[9]=x,n[10]=m,n[11]=p,n[12]=o*i+h*r+g*s+e[12],n[13]=a*i+u*r+x*s+e[13],n[14]=c*i+f*r+m*s+e[14],n[15]=l*i+d*r+p*s+e[15]),n};z0.exports=ZN});var ot=S((aY,k0)=>{k0.exports={add:Hm(),clone:Xm(),copy:Qh(),create:Oa(),invert:$m(),equals:Km(),fromRotation:tu(),fromScaling:rg(),fromTaitBryanRotation:og(),fromTranslation:cg(),fromValues:hg(),fromVectorRotation:c0(),fromXRotation:h0(),fromYRotation:f0(),fromZRotation:p0(),identity:eu(),isIdentity:g0(),isOnlyTransformScale:v0(),isMirroring:y0(),mirrorByPlane:S0(),multiply:b0(),rotate:A0(),rotateX:C0(),rotateY:R0(),rotateZ:D0(),scale:N0(),subtract:O0(),toString:B0(),translate:q0()}});var Ws=S((cY,V0)=>{var $N=ot(),JN=n=>(n===void 0&&(n=[]),{sides:n,transforms:$N.create()});V0.exports=JN});var G0=S((lY,H0)=>{var KN=(n,e)=>(n[0]=Math.abs(e[0]),n[1]=Math.abs(e[1]),n);H0.exports=KN});var X0=S((hY,W0)=>{var jN=(n,e,t)=>(n[0]=e[0]+t[0],n[1]=e[1]+t[1],n);W0.exports=jN});var Ba=S((uY,Y0)=>{var QN=n=>Math.atan2(n[1],n[0]);Y0.exports=QN});var $0=S((fY,Z0)=>{Z0.exports=Ba()});var K0=S((dY,J0)=>{var eU=Ba(),tU=n=>eU(n)*57.29577951308232;J0.exports=tU});var Xs=S((pY,j0)=>{var nU=()=>[0,0];j0.exports=nU});var e1=S((mY,Q0)=>{var iU=Xs(),rU=n=>{let e=iU();return e[0]=n[0],e[1]=n[1],e};Q0.exports=rU});var n1=S((gY,t1)=>{var sU=(n,e)=>(n[0]=e[0],n[1]=e[1],n);t1.exports=sU});var r1=S((xY,i1)=>{var oU=(n,e,t)=>(n[0]=0,n[1]=0,n[2]=e[0]*t[1]-e[1]*t[0],n);i1.exports=oU});var o1=S((vY,s1)=>{var aU=(n,e)=>{let t=e[0]-n[0],i=e[1]-n[1];return Math.sqrt(t*t+i*i)};s1.exports=aU});var c1=S((_Y,a1)=>{var cU=(n,e,t)=>(n[0]=e[0]/t[0],n[1]=e[1]/t[1],n);a1.exports=cU});var h1=S((yY,l1)=>{var lU=(n,e)=>n[0]*e[0]+n[1]*e[1];l1.exports=lU});var f1=S((MY,u1)=>{var hU=(n,e)=>n[0]===e[0]&&n[1]===e[1];u1.exports=hU});var pu=S((SY,d1)=>{var{sin:uU,cos:fU}=Dt(),dU=(n,e)=>(n[0]=fU(e),n[1]=uU(e),n);d1.exports=dU});var m1=S((wY,p1)=>{var pU=pu(),mU=(n,e)=>pU(n,e*.017453292519943295);p1.exports=mU});var x1=S((bY,g1)=>{var gU=(n,e)=>(n[0]=e,n[1]=e,n);g1.exports=gU});var _1=S((EY,v1)=>{var xU=Xs(),vU=(n,e)=>{let t=xU();return t[0]=n,t[1]=e,t};v1.exports=vU});var M1=S((AY,y1)=>{var _U=n=>Math.sqrt(n[0]*n[0]+n[1]*n[1]);y1.exports=_U});var w1=S((TY,S1)=>{var yU=(n,e,t,i)=>{let r=e[0],s=e[1];return n[0]=r+i*(t[0]-r),n[1]=s+i*(t[1]-s),n};S1.exports=yU});var E1=S((CY,b1)=>{var MU=(n,e,t)=>(n[0]=Math.max(e[0],t[0]),n[1]=Math.max(e[1],t[1]),n);b1.exports=MU});var T1=S((PY,A1)=>{var SU=(n,e,t)=>(n[0]=Math.min(e[0],t[0]),n[1]=Math.min(e[1],t[1]),n);A1.exports=SU});var P1=S((RY,C1)=>{var wU=(n,e,t)=>(n[0]=e[0]*t[0],n[1]=e[1]*t[1],n);C1.exports=wU});var I1=S((IY,R1)=>{var bU=(n,e)=>(n[0]=-e[0],n[1]=-e[1],n);R1.exports=bU});var mu=S((DY,D1)=>{var EU=(n,e,t,i)=>{let r=e[0]-t[0],s=e[1]-t[1],o=Math.cos(i),a=Math.sin(i);return n[0]=r*o-s*a+t[0],n[1]=r*a+s*o+t[1],n};D1.exports=EU});var N1=S((LY,L1)=>{var{TAU:AU}=Xe(),TU=Xs(),CU=mu(),PU=(n,e)=>CU(n,e,TU(),AU/4);L1.exports=PU});var O1=S((NY,U1)=>{var RU=(n,e)=>{let t=e[0],i=e[1],r=t*t+i*i;return r>0&&(r=1/Math.sqrt(r)),n[0]=t*r,n[1]=i*r,n};U1.exports=RU});var B1=S((UY,F1)=>{var IU=(n,e,t)=>(n[0]=e[0]*t,n[1]=e[1]*t,n);F1.exports=IU});var q1=S((OY,z1)=>{var DU=(n,e,t)=>(n[0]=Math.round(e[0]/t)*t+0,n[1]=Math.round(e[1]/t)*t+0,n);z1.exports=DU});var V1=S((FY,k1)=>{var LU=(n,e)=>{let t=e[0]-n[0],i=e[1]-n[1];return t*t+i*i};k1.exports=LU});var G1=S((BY,H1)=>{var NU=n=>{let e=n[0],t=n[1];return e*e+t*t};H1.exports=NU});var X1=S((zY,W1)=>{var UU=(n,e,t)=>(n[0]=e[0]-t[0],n[1]=e[1]-t[1],n);W1.exports=UU});var Z1=S((qY,Y1)=>{var OU=n=>`[${n[0].toFixed(7)}, ${n[1].toFixed(7)}]`;Y1.exports=OU});var J1=S((kY,$1)=>{var FU=(n,e,t)=>{let i=e[0],r=e[1];return n[0]=t[0]*i+t[4]*r+t[12],n[1]=t[1]*i+t[5]*r+t[13],n};$1.exports=FU});var Ue=S((VY,K1)=>{K1.exports={abs:G0(),add:X0(),angle:$0(),angleDegrees:K0(),angleRadians:Ba(),clone:e1(),copy:n1(),create:Xs(),cross:r1(),distance:o1(),divide:c1(),dot:h1(),equals:f1(),fromAngleDegrees:m1(),fromAngleRadians:pu(),fromScalar:x1(),fromValues:_1(),length:M1(),lerp:w1(),max:E1(),min:T1(),multiply:P1(),negate:I1(),normal:N1(),normalize:O1(),rotate:mu(),scale:B1(),snap:q1(),squaredDistance:V1(),squaredLength:G1(),subtract:X1(),toString:Z1(),transform:J1()}});var Q1=S((HY,j1)=>{var gu=Ue(),BU=Ws(),zU=n=>{if(!Array.isArray(n))throw new Error("the given points must be an array");let e=n.length;if(e<3)throw new Error("the given points must define a closed geometry with three or more points");gu.equals(n[0],n[e-1])&&--e;let t=[],i=n[e-1];for(let r=0;r<e;r++){let s=n[r];t.push([gu.clone(i),gu.clone(s)]),i=s}return BU(t)};j1.exports=zU});var nx=S((GY,tx)=>{var qU=ot(),ex=Ue(),kU=Ws(),VU=n=>{if(n[0]!==0)throw new Error("invalid compact binary data");let e=kU();e.transforms=qU.clone(n.slice(1,17));for(let t=21;t<n.length;t+=4){let i=ex.fromValues(n[t+0],n[t+1]),r=ex.fromValues(n[t+2],n[t+3]);e.sides.push([i,r])}return n[17]>=0&&(e.color=[n[17],n[18],n[19],n[20]]),e};tx.exports=VU});var xu=S((WY,ix)=>{var HU=n=>!!(n&&typeof n=="object"&&"sides"in n&&"transforms"in n&&Array.isArray(n.sides)&&"length"in n.transforms);ix.exports=HU});var ox=S((XY,sx)=>{var rx=ot(),za=Ue(),GU=n=>(rx.isIdentity(n.transforms)||(n.sides=n.sides.map(e=>{let t=za.transform(za.create(),e[0],n.transforms),i=za.transform(za.create(),e[1],n.transforms);return[t,i]}),n.transforms=rx.create()),n);sx.exports=GU});var Zr=S((YY,ax)=>{var WU=ox(),XU=n=>WU(n).sides;ax.exports=XU});var vu=S((ZY,cx)=>{var YU=Ws(),ZU=Zr(),$U=n=>{let t=ZU(n).map(i=>[i[1],i[0]]);return t.reverse(),YU(t)};cx.exports=$U});var _u=S(($Y,lx)=>{var Ys=Ue(),JU=Zr(),KU=n=>{let e=new Map,t=i=>{let r=i.toString();return e.has(r)?e.get(r):(e.set(r,i),i)};return n.map(i=>i.map(t))},jU=n=>{let e=new Map;return KU(n).forEach(i=>{e.has(i[0])?e.get(i[0]).push(i):e.set(i[0],[i])}),e},QU=n=>{let e=jU(JU(n)),t=[];for(;;){let i;for(let[o,a]of e){if(i=a.shift(),!i){e.delete(o);continue}break}if(i===void 0)break;let r=[],s=i[0];for(;;){r.push(i[0]);let o=i[1];if(o===s)break;let a=e.get(o);if(!a)throw new Error(`geometry is not closed at vertex ${o}`);let c=eO(i,a);a.length===0&&e.delete(o),i=c}r.length>0&&r.push(r.shift()),t.push(r)}return e.clear(),t},eO=(n,e)=>{if(e.length===1)return e.pop();let t=Ys.create(),i=Ys.angleDegrees(Ys.subtract(t,n[1],n[0])),r,s;e.forEach((a,c)=>{let h=Ys.angleDegrees(Ys.subtract(t,a[1],a[0]))-i;h<-180&&(h+=360),h>=180&&(h-=360),(s===void 0||h>r)&&(s=c,r=h)});let o=e[s];return e.splice(s,1),o};lx.exports=QU});var ux=S((JY,hx)=>{var tO=Zr(),nO=n=>{let t=tO(n).map(i=>i[0]);return t.length>0&&t.push(t.shift()),t};hx.exports=nO});var px=S((KY,dx)=>{var fx=Ue(),iO=Zr(),rO=n=>{let e=iO(n),t="geom2 ("+e.length+` sides):
[
`;return e.forEach(i=>{t+="  ["+fx.toString(i[0])+", "+fx.toString(i[1])+`]
`}),t+=`]
`,t};dx.exports=rO});var gx=S((jY,mx)=>{var sO=n=>{let e=n.sides,t=n.transforms,i=[-1,-1,-1,-1];n.color&&(i=n.color);let r=new Float32Array(21+e.length*4);r[0]=0,r[1]=t[0],r[2]=t[1],r[3]=t[2],r[4]=t[3],r[5]=t[4],r[6]=t[5],r[7]=t[6],r[8]=t[7],r[9]=t[8],r[10]=t[9],r[11]=t[10],r[12]=t[11],r[13]=t[12],r[14]=t[13],r[15]=t[14],r[16]=t[15],r[17]=i[0],r[18]=i[1],r[19]=i[2],r[20]=i[3];for(let s=0;s<e.length;s++){let o=s*4+21,a=e[s][0],c=e[s][1];r[o+0]=a[0],r[o+1]=a[1],r[o+2]=c[0],r[o+3]=c[1]}return r};mx.exports=sO});var _x=S((QY,vx)=>{var xx=ot(),oO=vu(),aO=(n,e)=>{let t=xx.multiply(xx.create(),n,e.transforms),i=Object.assign({},e,{transforms:t});return n[0]*n[5]-n[4]*n[1]<0?oO(i):i};vx.exports=aO});var Mx=S((eZ,yx)=>{var cO=Ue(),lO=xu(),hO=_u(),uO=n=>{if(!lO(n))throw new Error("invalid geom2 structure");if(hO(n),n.sides.forEach(e=>{if(cO.equals(e[0],e[1]))throw new Error(`geom2 self-edge ${e[0]}`)}),!n.transforms.every(Number.isFinite))throw new Error(`geom2 invalid transforms ${n.transforms}`)};yx.exports=uO});var Re=S((tZ,Sx)=>{Sx.exports={clone:km(),create:Ws(),fromPoints:Q1(),fromCompactBinary:nx(),isA:xu(),reverse:vu(),toOutlines:_u(),toPoints:ux(),toSides:Zr(),toString:px(),toCompactBinary:gx(),transform:_x(),validate:Mx()}});var bx=S((nZ,wx)=>{var fO=n=>Object.assign({},n);wx.exports=fO});var $r=S((iZ,Ex)=>{var dO=ot(),pO=n=>(n===void 0&&(n=[]),{polygons:n,transforms:dO.create()});Ex.exports=pO});var Px=S((rZ,Cx)=>{var mO=Yr(),Ax=Gs(),Tx=du(),gO=(n,e,t)=>{let i=[],r=[],s=[];Ax(i,t,e),Ax(r,n,e);let o=Tx(mO(s,r,i)),a=Tx(i);if(a===0)throw Error("a and b are the same point");return o/a},xO=(n,e,t)=>Math.sqrt(gO(n,e,t));Cx.exports=xO});var Dx=S((sZ,Ix)=>{var vO=Yr(),_O=Fa(),Rx=Gs(),yO=(n,e,t,i)=>{let r=[0,0,0];return Rx(n,e,t),Rx(r,t,i),vO(n,n,r),_O(n,n)};Ix.exports=yO});var Nx=S((oZ,Lx)=>{var yu=class{constructor(){this.head=null,this.tail=null}clear(){this.head=this.tail=null}insertBefore(e,t){t.prev=e.prev,t.next=e,t.prev?t.prev.next=t:this.head=t,e.prev=t}insertAfter(e,t){t.prev=e,t.next=e.next,t.next?t.next.prev=t:this.tail=t,e.next=t}add(e){this.head?this.tail.next=e:this.head=e,e.prev=this.tail,e.next=null,this.tail=e}addAll(e){for(this.head?this.tail.next=e:this.head=e,e.prev=this.tail;e.next;)e=e.next;this.tail=e}remove(e){e.prev?e.prev.next=e.next:this.head=e.next,e.next?e.next.prev=e.prev:this.tail=e.prev}removeChain(e,t){e.prev?e.prev.next=t.next:this.head=t.next,t.next?t.next.prev=e.prev:this.tail=e.prev}first(){return this.head}isEmpty(){return!this.head}};Lx.exports=yu});var Ox=S((aZ,Ux)=>{var Mu=class{constructor(e,t){this.point=e,this.index=t,this.next=null,this.prev=null,this.face=null}};Ux.exports=Mu});var Bx=S((cZ,Fx)=>{var MO=au(),SO=fu(),Su=class{constructor(e,t){this.vertex=e,this.face=t,this.next=null,this.prev=null,this.opposite=null}head(){return this.vertex}tail(){return this.prev?this.prev.vertex:null}length(){return this.tail()?MO(this.tail().point,this.head().point):-1}lengthSquared(){return this.tail()?SO(this.tail().point,this.head().point):-1}setOpposite(e){this.opposite=e,e.opposite=this}};Fx.exports=Su});var kx=S((lZ,qx)=>{var wu=su(),wO=ou(),bO=Yr(),bu=Vs(),EO=cu(),AO=Fa(),qa=uu(),Eu=Gs(),Au=Bx(),zx=0,TO=1,Tu=2,Cu=class n{constructor(){this.normal=[],this.centroid=[],this.offset=0,this.outside=null,this.mark=zx,this.edge=null,this.nVertices=0}getEdge(e){if(typeof e!="number")throw Error("requires a number");let t=this.edge;for(;e>0;)t=t.next,e-=1;for(;e<0;)t=t.prev,e+=1;return t}computeNormal(){let e=this.edge,t=e.next,i=t.next,r=Eu([],t.head().point,e.head().point),s=[],o=[];for(this.nVertices=2,this.normal=[0,0,0];i!==e;)wO(o,r),Eu(r,i.head().point,e.head().point),wu(this.normal,this.normal,bO(s,o,r)),i=i.next,this.nVertices+=1;this.area=EO(this.normal),this.normal=qa(this.normal,this.normal,1/this.area)}computeNormalMinArea(e){if(this.computeNormal(),this.area<e){let t,i=0,r=this.edge;do{let h=r.lengthSquared();h>i&&(t=r,i=h),r=r.next}while(r!==this.edge);let s=t.tail().point,o=t.head().point,a=Eu([],o,s),c=Math.sqrt(i);qa(a,a,1/c);let l=bu(this.normal,a);qa(a,a,-l),wu(this.normal,this.normal,a),AO(this.normal,this.normal)}}computeCentroid(){this.centroid=[0,0,0];let e=this.edge;do wu(this.centroid,this.centroid,e.head().point),e=e.next;while(e!==this.edge);qa(this.centroid,this.centroid,1/this.nVertices)}computeNormalAndCentroid(e){typeof e<"u"?this.computeNormalMinArea(e):this.computeNormal(),this.computeCentroid(),this.offset=bu(this.normal,this.centroid)}distanceToPlane(e){return bu(this.normal,e)-this.offset}connectHalfEdges(e,t){let i;if(e.opposite.face===t.opposite.face){let r=t.opposite.face,s;e===this.edge&&(this.edge=t),r.nVertices===3?(s=t.opposite.prev.opposite,r.mark=Tu,i=r):(s=t.opposite.next,r.edge===s.prev&&(r.edge=s),s.prev=s.prev.prev,s.prev.next=s),t.prev=e.prev,t.prev.next=t,t.setOpposite(s),r.computeNormalAndCentroid()}else e.next=t,t.prev=e;return i}mergeAdjacentFaces(e,t){let i=e.opposite,r=i.face;t.push(r),r.mark=Tu;let s=e.prev,o=e.next,a=i.prev,c=i.next;for(;s.opposite.face===r;)s=s.prev,c=c.next;for(;o.opposite.face===r;)o=o.next,a=a.prev;let l;for(l=c;l!==a.next;l=l.next)l.face=this;this.edge=o;let h;return h=this.connectHalfEdges(a,o),h&&t.push(h),h=this.connectHalfEdges(s,c),h&&t.push(h),this.computeNormalAndCentroid(),t}collectIndices(){let e=[],t=this.edge;do e.push(t.head().index),t=t.next;while(t!==this.edge);return e}static createTriangle(e,t,i,r=0){let s=new n,o=new Au(e,s),a=new Au(t,s),c=new Au(i,s);return o.next=c.prev=a,a.next=o.prev=c,c.next=a.prev=o,s.edge=o,s.computeNormalAndCentroid(r),s}};qx.exports={VISIBLE:zx,NON_CONVEX:TO,DELETED:Tu,Face:Cu}});var Xx=S((hZ,Wx)=>{var Pu=Vs(),CO=Px(),PO=Dx(),Vx=Nx(),RO=Ox(),{Face:si,VISIBLE:Jr,NON_CONVEX:Hx,DELETED:IO}=kx(),DO=1,Gx=2,Ru=class{constructor(e){if(!Array.isArray(e))throw TypeError("input is not a valid array");if(e.length<4)throw Error("cannot build a simplex out of <4 points");this.tolerance=-1,this.nFaces=0,this.nPoints=e.length,this.faces=[],this.newFaces=[],this.claimed=new Vx,this.unclaimed=new Vx,this.vertices=[];for(let t=0;t<e.length;t+=1)this.vertices.push(new RO(e[t],t));this.discardedFaces=[],this.vertexPointIndices=[]}addVertexToFace(e,t){e.face=t,t.outside?this.claimed.insertBefore(t.outside,e):this.claimed.add(e),t.outside=e}removeVertexFromFace(e,t){e===t.outside&&(e.next&&e.next.face===t?t.outside=e.next:t.outside=null),this.claimed.remove(e)}removeAllVerticesFromFace(e){if(e.outside){let t=e.outside;for(;t.next&&t.next.face===e;)t=t.next;return this.claimed.removeChain(e.outside,t),t.next=null,e.outside}}deleteFaceVertices(e,t){let i=this.removeAllVerticesFromFace(e);if(i)if(!t)this.unclaimed.addAll(i);else{let r;for(let s=i;s;s=r)r=s.next,t.distanceToPlane(s.point)>this.tolerance?this.addVertexToFace(s,t):this.unclaimed.add(s)}}resolveUnclaimedPoints(e){let t=this.unclaimed.first();for(let i=t;i;i=t){t=i.next;let r=this.tolerance,s;for(let o=0;o<e.length;o+=1){let a=e[o];if(a.mark===Jr){let c=a.distanceToPlane(i.point);if(c>r&&(r=c,s=a),r>1e3*this.tolerance)break}}s&&this.addVertexToFace(i,s)}}computeExtremes(){let e=[],t=[],i=[],r=[],s,o;for(s=0;s<3;s+=1)i[s]=r[s]=this.vertices[0];for(s=0;s<3;s+=1)e[s]=t[s]=this.vertices[0].point[s];for(s=1;s<this.vertices.length;s+=1){let a=this.vertices[s],c=a.point;for(o=0;o<3;o+=1)c[o]<e[o]&&(e[o]=c[o],i[o]=a);for(o=0;o<3;o+=1)c[o]>t[o]&&(t[o]=c[o],r[o]=a)}return this.tolerance=3*Number.EPSILON*(Math.max(Math.abs(e[0]),Math.abs(t[0]))+Math.max(Math.abs(e[1]),Math.abs(t[1]))+Math.max(Math.abs(e[2]),Math.abs(t[2]))),[i,r]}createInitialSimplex(){let e=this.vertices,[t,i]=this.computeExtremes(),r,s,o,a,c=0,l=0;for(o=0;o<3;o+=1){let x=i[o].point[o]-t[o].point[o];x>c&&(c=x,l=o)}let h=t[l],u=i[l];for(c=0,o=0;o<this.vertices.length;o+=1){let x=this.vertices[o];if(x!==h&&x!==u){let m=CO(x.point,h.point,u.point);m>c&&(c=m,r=x)}}let f=PO([],h.point,u.point,r.point),d=Pu(h.point,f);for(c=-1,o=0;o<this.vertices.length;o+=1){let x=this.vertices[o];if(x!==h&&x!==u&&x!==r){let m=Math.abs(Pu(f,x.point)-d);m>c&&(c=m,s=x)}}let g=[];if(Pu(s.point,f)-d<0)for(g.push(si.createTriangle(h,u,r),si.createTriangle(s,u,h),si.createTriangle(s,r,u),si.createTriangle(s,h,r)),o=0;o<3;o+=1){let x=(o+1)%3;g[o+1].getEdge(2).setOpposite(g[0].getEdge(x)),g[o+1].getEdge(1).setOpposite(g[x+1].getEdge(0))}else for(g.push(si.createTriangle(h,r,u),si.createTriangle(s,h,u),si.createTriangle(s,u,r),si.createTriangle(s,r,h)),o=0;o<3;o+=1){let x=(o+1)%3;g[o+1].getEdge(2).setOpposite(g[0].getEdge((3-o)%3)),g[o+1].getEdge(0).setOpposite(g[x+1].getEdge(1))}for(o=0;o<4;o+=1)this.faces.push(g[o]);for(o=0;o<e.length;o+=1){let x=e[o];if(x!==h&&x!==u&&x!==r&&x!==s){c=this.tolerance;let m;for(a=0;a<4;a+=1){let p=g[a].distanceToPlane(x.point);p>c&&(c=p,m=g[a])}m&&this.addVertexToFace(x,m)}}}reindexFaceAndVertices(){let e=[];for(let t=0;t<this.faces.length;t+=1){let i=this.faces[t];i.mark===Jr&&e.push(i)}this.faces=e}collectFaces(e){let t=[];for(let i=0;i<this.faces.length;i+=1){if(this.faces[i].mark!==Jr)throw Error("attempt to include a destroyed face in the hull");let r=this.faces[i].collectIndices();if(e)t.push(r);else for(let s=0;s<r.length-2;s+=1)t.push([r[0],r[s+1],r[s+2]])}return t}nextVertexToAdd(){if(!this.claimed.isEmpty()){let e,t,i=0,r=this.claimed.first().face;for(t=r.outside;t&&t.face===r;t=t.next){let s=r.distanceToPlane(t.point);s>i&&(i=s,e=t)}return e}}computeHorizon(e,t,i,r){this.deleteFaceVertices(i),i.mark=IO;let s;t?s=t.next:s=t=i.getEdge(0);do{let o=s.opposite,a=o.face;a.mark===Jr&&(a.distanceToPlane(e)>this.tolerance?this.computeHorizon(e,o,a,r):r.push(s)),s=s.next}while(s!==t)}addAdjoiningFace(e,t){let i=si.createTriangle(e,t.tail(),t.head());return this.faces.push(i),i.getEdge(-1).setOpposite(t.opposite),i.getEdge(0)}addNewFaces(e,t){this.newFaces=[];let i,r;for(let s=0;s<t.length;s+=1){let o=t[s],a=this.addAdjoiningFace(e,o);i?a.next.setOpposite(r):i=a,this.newFaces.push(a.face),r=a}i.next.setOpposite(r)}oppositeFaceDistance(e){return e.face.distanceToPlane(e.opposite.face.centroid)}doAdjacentMerge(e,t){let i=e.edge,r=!0,s=0;do{if(s>=e.nVertices)throw Error("merge recursion limit exceeded");let o=i.opposite.face,a=!1;if(t===Gx?(this.oppositeFaceDistance(i)>-this.tolerance||this.oppositeFaceDistance(i.opposite)>-this.tolerance)&&(a=!0):e.area>o.area?this.oppositeFaceDistance(i)>-this.tolerance?a=!0:this.oppositeFaceDistance(i.opposite)>-this.tolerance&&(r=!1):this.oppositeFaceDistance(i.opposite)>-this.tolerance?a=!0:this.oppositeFaceDistance(i)>-this.tolerance&&(r=!1),a){let c=e.mergeAdjacentFaces(i,[]);for(let l=0;l<c.length;l+=1)this.deleteFaceVertices(c[l],e);return!0}i=i.next,s+=1}while(i!==e.edge);return r||(e.mark=Hx),!1}addVertexToHull(e){let t=[];this.unclaimed.clear(),this.removeVertexFromFace(e,e.face),this.computeHorizon(e.point,null,e.face,t),this.addNewFaces(e,t);for(let i=0;i<this.newFaces.length;i+=1){let r=this.newFaces[i];if(r.mark===Jr)for(;this.doAdjacentMerge(r,DO););}for(let i=0;i<this.newFaces.length;i+=1){let r=this.newFaces[i];if(r.mark===Hx)for(r.mark=Jr;this.doAdjacentMerge(r,Gx););}this.resolveUnclaimedPoints(this.newFaces)}build(){let e;for(this.createInitialSimplex();e=this.nextVertexToAdd();)this.addVertexToHull(e);this.reindexFaceAndVertices()}};Wx.exports=Ru});var Iu=S((uZ,Yx)=>{var LO=Xx(),NO=(n,e={})=>{let t=new LO(n);return t.build(),t.collectFaces(e.skipTriangulation)};Yx.exports=NO});var er=S((fZ,Zx)=>{var UO=n=>((n===void 0||n.length<3)&&(n=[]),{vertices:n});Zx.exports=UO});var Jx=S((dZ,$x)=>{var OO=er(),FO=xe(),BO=(...n)=>{let e,t;return n.length===1?(e=OO(),t=n[0]):(e=n[0],t=n[1]),e.vertices=t.vertices.map(i=>FO.clone(i)),e};$x.exports=BO});var jx=S((pZ,Kx)=>{var zO=xe(),qO=er(),kO=n=>{let e=n.map(t=>zO.clone(t));return qO(e)};Kx.exports=kO});var ev=S((mZ,Qx)=>{var VO=er(),HO=(n,e)=>{let t=VO(n);return t.plane=e,t};Qx.exports=HO});var Zs=S((gZ,tv)=>{var GO=()=>[0,0,0,0];tv.exports=GO});var Du=S((xZ,nv)=>{var WO=Zs(),XO=n=>{let e=WO();return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e};nv.exports=XO});var Lu=S((vZ,iv)=>{var YO=(n,e)=>(n[0]=e[0],n[1]=e[1],n[2]=e[2],n[3]=e[3],n);iv.exports=YO});var Nu=S((_Z,rv)=>{var ZO=(n,e)=>n[0]===e[0]&&n[1]===e[1]&&n[2]===e[2]&&n[3]===e[3];rv.exports=ZO});var Uu=S((yZ,sv)=>{var $O=(n,e)=>(n[0]=-e[0],n[1]=-e[1],n[2]=-e[2],n[3]=-e[3],n);sv.exports=$O});var Fu=S((MZ,ov)=>{var Ou=xe(),JO=(n,e,t)=>{let i=Ou.normalize(Ou.create(),e),r=Ou.dot(t,i);return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=r,n};ov.exports=JO});var Bu=S((SZ,av)=>{var KO=Zs(),jO=(n,e,t,i)=>{let r=KO();return r[0]=n,r[1]=e,r[2]=t,r[3]=i,r};av.exports=jO});var lv=S((wZ,cv)=>{var on=xe(),QO=Fu(),eF=(n,...e)=>{n[0]=0,n[1]=0,n[2]=0,n[3]=0;let t=e.length;e.forEach(d=>{on.add(n,n,d)}),on.scale(n,n,1/t);let i=0,r=0,s=0,o=0,a=0,c=0,l=on.create();e.forEach(d=>{on.subtract(l,d,n),i+=l[0]*l[0],r+=l[0]*l[1],s+=l[0]*l[2],o+=l[1]*l[1],a+=l[1]*l[2],c+=l[2]*l[2]}),i/=t,r/=t,s/=t,o/=t,a/=t,c/=t,l[0]=0,l[1]=0,l[2]=0;let h=on.create(),u=o*c-a*a;h[0]=u,h[1]=s*a-r*c,h[2]=r*a-s*o;let f=u*u;return on.add(l,l,on.scale(h,h,f)),u=i*c-s*s,h[0]=s*a-r*c,h[1]=u,h[2]=r*s-a*i,f=u*u,on.dot(l,h)<0&&(f=-f),on.add(l,l,on.scale(h,h,f)),u=i*o-r*r,h[0]=r*a-s*o,h[1]=r*s-a*i,h[2]=u,f=u*u,on.dot(l,h)<0&&(f=-f),on.add(l,l,on.scale(h,h,f)),QO(n,l,n)};cv.exports=eF});var zu=S((bZ,hv)=>{var Bn=xe(),tF=(n,...e)=>{let t=e.length,i=Bn.create(),r=Bn.create(),s=o=>{let a=e[o],c=e[(o+1)%t],l=e[(o+2)%t];return Bn.subtract(i,c,a),Bn.subtract(r,l,a),Bn.cross(i,i,r),Bn.normalize(i,i),i};return n[0]=0,n[1]=0,n[2]=0,t===3?Bn.copy(n,s(0)):(e.forEach((o,a)=>{Bn.add(n,n,s(a))}),Bn.normalize(n,n)),n[3]=Bn.dot(n,e[0]),n};hv.exports=tF});var fv=S((EZ,uv)=>{var{EPS:qu}=Xe(),Yt=xe(),nF=(n,e,t,i)=>{let r=Yt.subtract(Yt.create(),t,e),s=Yt.subtract(Yt.create(),i,e);Yt.length(r)<qu&&(r=Yt.orthogonal(r,s)),Yt.length(s)<qu&&(s=Yt.orthogonal(s,r));let o=Yt.cross(Yt.create(),r,s);Yt.length(o)<qu&&(s=Yt.orthogonal(s,r),o=Yt.cross(o,r,s)),o=Yt.normalize(o,o);let a=Yt.dot(o,e);return n[0]=o[0],n[1]=o[1],n[2]=o[2],n[3]=a,n};uv.exports=nF});var pv=S((AZ,dv)=>{var iF=xe(),rF=(n,e)=>{let t=e[0]*n[0]+e[1]*n[1]+e[2]*n[2]-n[3],i=e[0]-t*n[0],r=e[1]-t*n[1],s=e[2]-t*n[2];return iF.fromValues(i,r,s)};dv.exports=rF});var ku=S((TZ,mv)=>{var sF=xe(),oF=(n,e)=>sF.dot(n,e)-n[3];mv.exports=oF});var Vu=S((CZ,gv)=>{var aF=n=>`(${n[0].toFixed(9)}, ${n[1].toFixed(9)}, ${n[2].toFixed(9)}, ${n[3].toFixed(9)})`;gv.exports=aF});var vv=S((PZ,xv)=>{var cF=ot(),Zt=xe(),lF=zu(),hF=Uu(),uF=(n,e,t)=>{let i=cF.isMirroring(t),r=Zt.orthogonal(Zt.create(),e),s=Zt.cross(r,e,r),o=Zt.cross(Zt.create(),e,s),a=Zt.fromScalar(Zt.create(),e[3]);Zt.multiply(a,a,e);let c=Zt.add(Zt.create(),a,s),l=Zt.add(Zt.create(),a,o);return a=Zt.transform(a,a,t),c=Zt.transform(c,c,t),l=Zt.transform(l,l,t),lF(n,a,c,l),i&&hF(n,n),n};xv.exports=uF});var Rn=S((RZ,_v)=>{_v.exports={clone:Du(),copy:Lu(),create:Zs(),equals:Nu(),flip:Uu(),fromNormalAndPoint:Fu(),fromValues:Bu(),fromNoisyPoints:lv(),fromPoints:zu(),fromPointsRandom:fv(),projectionOfPoint:pv(),signedDistanceToPoint:ku(),toString:Vu(),transform:vv()}});var Sv=S((IZ,Mv)=>{var yv=Rn(),fF=er(),dF=n=>{let e=n.vertices.slice().reverse(),t=fF(e);return n.plane&&(t.plane=yv.flip(yv.create(),n.plane)),t};Mv.exports=dF});var Hu=S((DZ,wv)=>{var pF=n=>!!(n&&typeof n=="object"&&"vertices"in n&&Array.isArray(n.vertices));wv.exports=pF});var Gu=S((LZ,Ev)=>{var bv=Rn(),tr=xe(),mF=n=>gF(n.vertices),gF=n=>{let e=n.length;if(e>2){let t=bv.fromPoints(bv.create(),...n),i=n[e-2],r=n[e-1];for(let s=0;s<e;s++){let o=n[s];if(!xF(i,r,o,t))return!1;i=r,r=o}}return!0},xF=(n,e,t,i)=>{let r=tr.cross(tr.create(),tr.subtract(tr.create(),e,n),tr.subtract(tr.create(),t,e));return tr.dot(r,i)>=0};Ev.exports=mF});var ka=S((NZ,Tv)=>{var Av=Rn(),vF=n=>(n.plane||(n.plane=Av.fromPoints(Av.create(),...n.vertices)),n.plane);Tv.exports=vF});var Wu=S((UZ,Cv)=>{var _F=ka(),yF=n=>{let e=n.vertices.length;if(e<3)return 0;let t=n.vertices,i=_F(n),r=Math.abs(i[0]),s=Math.abs(i[1]),o=Math.abs(i[2]);if(r+s+o===0)return 0;let a=3;r>s&&r>o?a=1:s>o&&(a=2);let c=0,l=0,h=1,u=2;switch(a){case 1:for(h=1;h<e;h++)l=h-1,u=(h+1)%e,c+=t[h][1]*(t[u][2]-t[l][2]);c+=t[0][1]*(t[1][2]-t[e-1][2]),c/=2*i[0];break;case 2:for(h=1;h<e;h++)l=h-1,u=(h+1)%e,c+=t[h][2]*(t[u][0]-t[l][0]);c+=t[0][2]*(t[1][0]-t[e-1][0]),c/=2*i[1];break;case 3:default:for(h=1;h<e;h++)l=h-1,u=(h+1)%e,c+=t[h][0]*(t[u][1]-t[l][1]);c+=t[0][0]*(t[1][1]-t[e-1][1]),c/=2*i[2];break}return c};Cv.exports=yF});var Rv=S((OZ,Pv)=>{var $s=xe(),MF=n=>{let e=n.vertices,t=e.length,i=t===0?$s.create():$s.clone(e[0]),r=$s.clone(i);for(let s=1;s<t;s++)$s.min(i,i,e[s]),$s.max(r,r,e[s]);return[i,r]};Pv.exports=MF});var Dv=S((FZ,Iv)=>{var SF=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2]+n[3]*e[3];Iv.exports=SF});var Nv=S((BZ,Lv)=>{var wF=(n,e)=>(n[0]=e,n[1]=e,n[2]=e,n[3]=e,n);Lv.exports=wF});var Ov=S((zZ,Uv)=>{var bF=(n,e,t)=>{let[i,r,s,o]=e;return n[0]=t[0]*i+t[4]*r+t[8]*s+t[12]*o,n[1]=t[1]*i+t[5]*r+t[9]*s+t[13]*o,n[2]=t[2]*i+t[6]*r+t[10]*s+t[14]*o,n[3]=t[3]*i+t[7]*r+t[11]*s+t[15]*o,n};Uv.exports=bF});var Xu=S((qZ,Fv)=>{Fv.exports={clone:Du(),copy:Lu(),create:Zs(),dot:Dv(),equals:Nu(),fromScalar:Nv(),fromValues:Bu(),toString:Vu(),transform:Ov()}});var qv=S((kZ,zv)=>{var EF=Xu(),Bv=new WeakMap,AF=n=>{let e=Bv.get(n);if(e)return e;let t=n.vertices,i=EF.create();if(t.length===0)return i[0]=0,i[1]=0,i[2]=0,i[3]=0,i;let r=t[0],s=r,o=r,a=r,c=r,l=r;t.forEach(d=>{r[0]>d[0]&&(r=d),s[1]>d[1]&&(s=d),o[2]>d[2]&&(o=d),a[0]<d[0]&&(a=d),c[1]<d[1]&&(c=d),l[2]<d[2]&&(l=d)}),i[0]=(r[0]+a[0])*.5,i[1]=(s[1]+c[1])*.5,i[2]=(o[2]+l[2])*.5;let h=i[0]-a[0],u=i[1]-c[1],f=i[2]-l[2];return i[3]=Math.sqrt(h*h+u*u+f*f),Bv.set(n,i),i};zv.exports=AF});var Vv=S((VZ,kv)=>{var Yu=xe(),TF=n=>{let e=0,t=n.vertices,i=Yu.create();for(let r=0;r<t.length-2;r++)Yu.cross(i,t[r+1],t[r+2]),e+=Yu.dot(t[0],i);return e/=6,e};kv.exports=TF});var Gv=S((HZ,Hv)=>{var CF=n=>n.vertices;Hv.exports=CF});var Xv=S((GZ,Wv)=>{var PF=xe(),RF=n=>{let e="poly3: vertices: [";return n.vertices.forEach(t=>{e+=`${PF.toString(t)}, `}),e+="]",e};Wv.exports=RF});var $v=S((WZ,Zv)=>{var IF=ot(),Yv=xe(),DF=er(),LF=(n,e)=>{let t=e.vertices.map(i=>Yv.transform(Yv.create(),i,n));return IF.isMirroring(n)&&t.reverse(),DF(t)};Zv.exports=LF});var Kv=S((XZ,Jv)=>{var NF=ku(),{NEPS:UF}=Xe(),OF=xe(),FF=Hu(),BF=Gu(),zF=Wu(),qF=ka(),kF=n=>{if(!FF(n))throw new Error("invalid poly3 structure");if(n.vertices.length<3)throw new Error(`poly3 not enough vertices ${n.vertices.length}`);if(zF(n)<=0)throw new Error("poly3 area must be greater than zero");for(let e=0;e<n.vertices.length;e++)if(OF.equals(n.vertices[e],n.vertices[(e+1)%n.vertices.length]))throw new Error(`poly3 duplicate vertex ${n.vertices[e]}`);if(!BF(n))throw new Error("poly3 must be convex");if(n.vertices.forEach(e=>{if(!e.every(Number.isFinite))throw new Error(`poly3 invalid vertex ${e}`)}),n.vertices.length>3){let e=qF(n);n.vertices.forEach(t=>{let i=Math.abs(NF(e,t));if(i>UF)throw new Error(`poly3 must be coplanar: vertex ${t} distance ${i}`)})}};Jv.exports=kF});var We=S((YZ,jv)=>{jv.exports={clone:Jx(),create:er(),fromPoints:jx(),fromPointsAndPlane:ev(),invert:Sv(),isA:Hu(),isConvex:Gu(),measureArea:Wu(),measureBoundingBox:Rv(),measureBoundingSphere:qv(),measureSignedVolume:Vv(),plane:ka(),toPoints:Gv(),toString:Xv(),transform:$v(),validate:Kv()}});var e_=S((ZZ,Qv)=>{var VF=Iu(),HF=$r(),GF=We(),WF=n=>{if(!Array.isArray(n))throw new Error("the given points must be an array");let t=VF(n,{skipTriangulation:!0}).map(i=>{let r=i.map(s=>n[s]);return GF.create(r)});return HF(t)};Qv.exports=WF});var n_=S(($Z,t_)=>{var XF=We(),YF=$r(),ZF=n=>{if(!Array.isArray(n))throw new Error("the given points must be an array");let e=n.map((i,r)=>XF.create(i));return YF(e)};t_.exports=ZF});var r_=S((JZ,i_)=>{var $F=xe(),JF=ot(),KF=We(),jF=$r(),QF=n=>{if(n[0]!==1)throw new Error("invalid compact binary data");let e=jF();e.transforms=JF.clone(n.slice(1,17));let t=n[21],i=22,r=n.length-t*3;for(;r<n.length;){let s=n[i];i++;let o=[];for(let a=0;a<s;a++)o.push($F.fromValues(n[r],n[r+1],n[r+2])),r+=3;e.polygons.push(KF.create(o))}return n[17]>=0&&(e.color=[n[17],n[18],n[19],n[20]]),e};i_.exports=QF});var a_=S((KZ,o_)=>{var s_=ot(),e4=We(),t4=n=>(s_.isIdentity(n.transforms)||(n.polygons=n.polygons.map(e=>e4.transform(n.transforms,e)),n.transforms=s_.create()),n);o_.exports=t4});var Js=S((jZ,c_)=>{var n4=a_(),i4=n=>n4(n).polygons;c_.exports=i4});var h_=S((QZ,l_)=>{var r4=We(),s4=$r(),o4=Js(),a4=n=>{let t=o4(n).map(i=>r4.invert(i));return s4(t)};l_.exports=a4});var Zu=S((e$,u_)=>{var c4=n=>!!(n&&typeof n=="object"&&"polygons"in n&&"transforms"in n&&Array.isArray(n.polygons)&&"length"in n.transforms);u_.exports=c4});var d_=S((t$,f_)=>{var l4=We(),h4=Js(),u4=n=>h4(n).map(i=>l4.toPoints(i));f_.exports=u4});var m_=S((n$,p_)=>{var f4=We(),d4=Js(),p4=n=>{let e=d4(n),t="geom3 ("+e.length+` polygons):
`;return e.forEach(i=>{t+="  "+f4.toString(i)+`
`}),t};p_.exports=p4});var x_=S((i$,g_)=>{var m4=We(),g4=n=>{let e=n.polygons,t=n.transforms,i=e.length,r=e.reduce((l,h)=>l+h.vertices.length,0),s=[-1,-1,-1,-1];n.color&&(s=n.color);let o=new Float32Array(22+i+r*3);o[0]=1,o[1]=t[0],o[2]=t[1],o[3]=t[2],o[4]=t[3],o[5]=t[4],o[6]=t[5],o[7]=t[6],o[8]=t[7],o[9]=t[8],o[10]=t[9],o[11]=t[10],o[12]=t[11],o[13]=t[12],o[14]=t[13],o[15]=t[14],o[16]=t[15],o[17]=s[0],o[18]=s[1],o[19]=s[2],o[20]=s[3],o[21]=r;let a=22,c=a+i;return e.forEach(l=>{let h=m4.toPoints(l);o[a]=h.length,a++;for(let u=0;u<h.length;u++){let f=h[u];o[c+0]=f[0],o[c+1]=f[1],o[c+2]=f[2],c+=3}}),o};g_.exports=g4});var y_=S((r$,__)=>{var v_=ot(),x4=(n,e)=>{let t=v_.multiply(v_.create(),n,e.transforms);return Object.assign({},e,{transforms:t})};__.exports=x4});var S_=S((s$,M_)=>{var v4=We(),_4=Zu(),y4=n=>{if(!_4(n))throw new Error("invalid geom3 structure");if(n.polygons.forEach(v4.validate),M4(n),!n.transforms.every(Number.isFinite))throw new Error(`geom3 invalid transforms ${n.transforms}`)},M4=n=>{let e=new Map;n.polygons.forEach(({vertices:i})=>{i.forEach((r,s)=>{let o=`${r}`,a=`${i[(s+1)%i.length]}`,c=`${o}/${a}`,l=e.has(c)?e.get(c):0;e.set(c,l+1)})});let t=[];if(e.forEach((i,r)=>{let s=r.split("/").reverse().join("/"),o=e.get(s);i!==o&&t.push(r.replace("/"," -> "))}),t.length>0)throw new Error(`non-manifold edges ${t.length}
${t.join(`
`)}`)};M_.exports=y4});var Ie=S((o$,w_)=>{w_.exports={clone:bx(),create:$r(),fromPointsConvex:e_(),fromPoints:n_(),fromCompactBinary:r_(),invert:h_(),isA:Zu(),toPoints:d_(),toPolygons:Js(),toString:m_(),toCompactBinary:x_(),transform:y_(),validate:S_()}});var Va=S((a$,b_)=>{var S4=n=>Object.assign({},n);b_.exports=S4});var $u=S((c$,A_)=>{var{EPS:E_}=Xe(),w4=Ue(),b4=Va(),E4=n=>{if(n.isClosed)return n;let e=b4(n);if(e.isClosed=!0,e.points.length>1){let t=e.points,i=t[0],r=t[t.length-1];for(;w4.distance(i,r)<E_*E_&&(t.pop(),t.length!==1);)r=t[t.length-1]}return e};A_.exports=E4});var Ks=S((l$,T_)=>{var A4=ot(),T4=n=>(n===void 0&&(n=[]),{points:n,isClosed:!1,transforms:A4.create()});T_.exports=T4});var Ha=S((h$,R_)=>{var{EPS:C_}=Xe(),P_=Ue(),C4=$u(),P4=Ks(),R4=(n,e)=>{let t={closed:!1},{closed:i}=Object.assign({},t,n),r=P4();if(r.points=e.map(s=>P_.clone(s)),r.points.length>1){let s=r.points[0],o=r.points[r.points.length-1];P_.distance(s,o)<C_*C_&&(i=!0)}return i===!0&&(r=C4(r)),r};R_.exports=R4});var N_=S((u$,L_)=>{var I_=ot(),D_=Ue(),I4=n=>(I_.isIdentity(n.transforms)||(n.points=n.points.map(e=>D_.transform(D_.create(),e,n.transforms)),n.transforms=I_.create()),n);L_.exports=I4});var nr=S((f$,U_)=>{var D4=N_(),L4=n=>D4(n).points;U_.exports=L4});var F_=S((d$,O_)=>{var{TAU:Ga}=Xe(),Et=Ue(),N4=Ha(),U4=nr(),O4=(n,e)=>{let t={radius:[0,0],xaxisrotation:0,clockwise:!1,large:!1,segments:16},{endpoint:i,radius:r,xaxisrotation:s,clockwise:o,large:a,segments:c}=Object.assign({},t,n);if(!Array.isArray(i))throw new Error("endpoint must be an array of X and Y values");if(i.length<2)throw new Error("endpoint must contain X and Y values");if(i=Et.clone(i),!Array.isArray(r))throw new Error("radius must be an array of X and Y values");if(r.length<2)throw new Error("radius must contain X and Y values");if(c<4)throw new Error("segments must be four or more");let l=1e5;if(e.isClosed)throw new Error("the given path cannot be closed");let h=U4(e);if(h.length<1)throw new Error("the given path must contain one or more points (as the starting point for the arc)");let u=r[0],f=r[1],d=h[h.length-1];u=Math.round(u*l)/l,f=Math.round(f*l)/l,i=Et.fromValues(Math.round(i[0]*l)/l,Math.round(i[1]*l)/l);let g=!o,x=[];if(u===0||f===0)x.push(i);else{u=Math.abs(u),f=Math.abs(f);let p=s,w=Math.cos(p),M=Math.sin(p),v=Et.subtract(Et.create(),d,i);Et.scale(v,v,.5);let P=Math.round((w*v[0]+M*v[1])*l)/l,E=Math.round((-M*v[0]+w*v[1])*l)/l,b=Et.fromValues(P,E),T=b[0]*b[0]/(u*u)+b[1]*b[1]/(f*f);if(T>1){let k=Math.sqrt(T);u*=k,f*=k,u=Math.round(u*l)/l,f=Math.round(f*l)/l}let _=Math.sqrt((u*u*f*f-u*u*b[1]*b[1]-f*f*b[0]*b[0])/(u*u*b[1]*b[1]+f*f*b[0]*b[0]));g===a&&(_=-_);let y=Et.fromValues(u*b[1]/f,-f*b[0]/u);Et.scale(y,y,_);let R=Et.fromValues(w*y[0]-M*y[1],M*y[0]+w*y[1]);R=Et.add(R,R,Et.scale(Et.create(),Et.add(Et.create(),d,i),.5));let D=Et.fromValues((b[0]-y[0])/u,(b[1]-y[1])/f),N=Et.fromValues((-b[0]-y[0])/u,(-b[1]-y[1])/f),U=Et.angleRadians(D),L=Et.angleRadians(N)-U;L=L%Ga,!g&&L>0?L-=Ga:g&&L<0&&(L+=Ga);let Z=Math.ceil(Math.abs(L)/Ga*c)+1;Z<1&&(Z=1);for(let k=1;k<Z;k++){let ee=U+k/Z*L,re=Math.cos(ee),ae=Math.sin(ee),be=Et.fromValues(w*u*re-M*f*ae,M*u*re+w*f*ae);Et.add(be,be,R),x.push(be)}Z&&x.push(n.endpoint)}return x=h.concat(x),N4({},x)};O_.exports=O4});var Ju=S((p$,B_)=>{var F4=Ha(),B4=nr(),{equals:z4}=Ue(),q4=(...n)=>{let e=!1,t=[];return n.forEach((i,r)=>{let s=B4(i).slice();if(t.length>0&&s.length>0&&z4(s[0],t[t.length-1])&&s.shift(),s.length>0&&e)throw new Error(`Cannot concatenate to a closed path; check the ${r}th path`);e=i.isClosed,t=t.concat(s)}),F4({closed:e},t)};B_.exports=q4});var Ku=S((m$,z_)=>{var k4=Ju(),V4=Ks(),H4=(n,e)=>k4(e,V4(n));z_.exports=H4});var k_=S((g$,q_)=>{var{TAU:G4}=Xe(),an=Ue(),W4=Ue(),X4=Ku(),Y4=nr(),Z4=(n,e)=>{let t={segments:16},{controlPoints:i,segments:r}=Object.assign({},t,n);if(!Array.isArray(i))throw new Error("controlPoints must be an array of one or more points");if(i.length<1)throw new Error("controlPoints must be an array of one or more points");if(r<4)throw new Error("segments must be four or more");if(e.isClosed)throw new Error("the given geometry cannot be closed");let s=Y4(e);if(s.length<1)throw new Error("the given path must contain one or more points (as the starting point for the bezier curve)");if(i=i.slice(),i[0]===null){if(i.length<2)throw new Error("a null control point must be passed with one more control points");let E=s[s.length-2];if("lastBezierControlPoint"in e&&(E=e.lastBezierControlPoint),!Array.isArray(E))throw new Error("the given path must contain TWO or more points if given a null control point");let b=an.scale(an.create(),s[s.length-1],2);an.subtract(b,b,E),i[0]=b}i.unshift(s[s.length-1]);let a=i.length-1,c=[],l=1;for(let E=0;E<=a;++E)E>0&&(l*=E),c.push(l);let h=[];for(let E=0;E<=a;++E){let b=c[a]/(c[E]*c[a-E]);h.push(b)}let u=an.create(),f=an.create(),d=W4.create(),g=E=>{let b=1,T=Math.pow(1-E,a),_=E!==1?1/(1-E):1,y=an.create();for(let R=0;R<=a;++R){R===a&&(T=1);let D=h[R]*b*T,N=an.scale(u,i[R],D);an.add(y,y,N),b*=E,T*=_}return y},x=[],m=[],p=a+1;for(let E=0;E<p;++E){let b=E/(p-1),T=g(b);x.push(T),m.push(b)}let w=1,M=G4/r,v=Math.sin(M);for(;w<x.length-1;){let E=an.subtract(u,x[w],x[w-1]);an.normalize(E,E);let b=an.subtract(f,x[w+1],x[w]);an.normalize(b,b);let T=an.cross(d,E,b);if(Math.abs(T[2])>v){let _=m[w-1],y=m[w+1],R=_+(y-_)*1/3,D=_+(y-_)*2/3,N=g(R),U=g(D);x.splice(w,1,N,U),m.splice(w,1,R,D),w--,w<1&&(w=1)}else++w}x.shift();let P=X4(x,e);return P.lastBezierControlPoint=i[i.length-2],P};q_.exports=Z4});var G_=S((x$,H_)=>{var $4=Ue(),V_=nr(),J4=(n,e)=>{if(n.isClosed!==e.isClosed||n.points.length!==e.points.length)return!1;let t=V_(n),i=V_(e),r=t.length,s=0;do{let o=!1;for(let a=0;a<r;a++)if(!$4.equals(t[a],i[(a+s)%r])){o=!0;break}if(o===!1)return!0;if(!n.isClosed)return!1}while(++s<r);return!1};H_.exports=J4});var X_=S((v$,W_)=>{var K4=ot(),j4=Ue(),Q4=Ks(),eB=n=>{if(n[0]!==2)throw new Error("invalid compact binary data");let e=Q4();e.transforms=K4.clone(n.slice(1,17)),e.isClosed=!!n[17];for(let t=22;t<n.length;t+=2){let i=j4.fromValues(n[t],n[t+1]);e.points.push(i)}return n[18]>=0&&(e.color=[n[18],n[19],n[20],n[21]]),e};W_.exports=eB});var ju=S((_$,Y_)=>{var tB=n=>!!(n&&typeof n=="object"&&"points"in n&&"transforms"in n&&"isClosed"in n&&Array.isArray(n.points)&&"length"in n.transforms);Y_.exports=tB});var $_=S((y$,Z_)=>{var nB=Va(),iB=n=>{let e=nB(n);return e.points=n.points.slice().reverse(),e};Z_.exports=iB});var K_=S((M$,J_)=>{var rB=Ue(),sB=nr(),oB=n=>{let e=sB(n),t="path ("+e.length+" points, "+n.isClosed+`):
[
`;return e.forEach(i=>{t+="  "+rB.toString(i)+`,
`}),t+=`]
`,t};J_.exports=oB});var Q_=S((S$,j_)=>{var aB=n=>{let e=n.points,t=n.transforms,i=[-1,-1,-1,-1];n.color&&(i=n.color);let r=new Float32Array(22+e.length*2);r[0]=2,r[1]=t[0],r[2]=t[1],r[3]=t[2],r[4]=t[3],r[5]=t[4],r[6]=t[5],r[7]=t[6],r[8]=t[7],r[9]=t[8],r[10]=t[9],r[11]=t[10],r[12]=t[11],r[13]=t[12],r[14]=t[13],r[15]=t[14],r[16]=t[15],r[17]=n.isClosed?1:0,r[18]=i[0],r[19]=i[1],r[20]=i[2],r[21]=i[3];for(let s=0;s<e.length;s++){let o=s*2+22,a=e[s];r[o]=a[0],r[o+1]=a[1]}return r};j_.exports=aB});var ny=S((w$,ty)=>{var ey=ot(),cB=(n,e)=>{let t=ey.multiply(ey.create(),n,e.transforms);return Object.assign({},e,{transforms:t})};ty.exports=cB});var ry=S((b$,iy)=>{var lB=Ue(),hB=ju(),uB=n=>{if(!hB(n))throw new Error("invalid path2 structure");if(n.points.length>1){for(let e=0;e<n.points.length;e++)if(lB.equals(n.points[e],n.points[(e+1)%n.points.length]))throw new Error(`path2 duplicate points ${n.points[e]}`)}if(n.points.forEach(e=>{if(!e.every(Number.isFinite))throw new Error(`path2 invalid point ${e}`)}),!n.transforms.every(Number.isFinite))throw new Error(`path2 invalid transforms ${n.transforms}`)};iy.exports=uB});var rt=S((E$,sy)=>{sy.exports={appendArc:F_(),appendBezier:k_(),appendPoints:Ku(),clone:Va(),close:$u(),concat:Ju(),create:Ks(),equals:G_(),fromPoints:Ha(),fromCompactBinary:X_(),isA:ju(),reverse:$_(),toPoints:nr(),toString:K_(),toCompactBinary:Q_(),transform:ny(),validate:ry()}});var uy=S((A$,hy)=>{var fB=Ce(),oy=Re(),ay=Ie(),cy=rt(),ly=We(),dB=(n,e)=>{let t=oy.clone(e);return t.color=n,t},pB=(n,e)=>{let t=ay.clone(e);return t.color=n,t},mB=(n,e)=>{let t=cy.clone(e);return t.color=n,t},gB=(n,e)=>{let t=ly.clone(e);return t.color=n,t},xB=(n,...e)=>{if(!Array.isArray(n))throw new Error("color must be an array");if(n.length<3)throw new Error("color must contain R, G and B values");if(n.length===3&&(n=[n[0],n[1],n[2],1]),e=fB(e),e.length===0)throw new Error("wrong number of arguments");let t=e.map(i=>oy.isA(i)?dB(n,i):ay.isA(i)?pB(n,i):cy.isA(i)?mB(n,i):ly.isA(i)?gB(n,i):(i.color=n,i));return t.length===1?t[0]:t};hy.exports=xB});var Qu=S((T$,fy)=>{var vB={black:[0,0,0],silver:[.7529411764705882,.7529411764705882,.7529411764705882],gray:[.5019607843137255,.5019607843137255,.5019607843137255],white:[1,1,1],maroon:[.5019607843137255,0,0],red:[1,0,0],purple:[.5019607843137255,0,.5019607843137255],fuchsia:[1,0,1],green:[0,.5019607843137255,0],lime:[0,1,0],olive:[.5019607843137255,.5019607843137255,0],yellow:[1,1,0],navy:[0,0,.5019607843137255],blue:[0,0,1],teal:[0,.5019607843137255,.5019607843137255],aqua:[0,1,1],aliceblue:[.9411764705882353,.9725490196078431,1],antiquewhite:[.9803921568627451,.9215686274509803,.8431372549019608],aquamarine:[.4980392156862745,1,.8313725490196079],azure:[.9411764705882353,1,1],beige:[.9607843137254902,.9607843137254902,.8627450980392157],bisque:[1,.8941176470588236,.7686274509803922],blanchedalmond:[1,.9215686274509803,.803921568627451],blueviolet:[.5411764705882353,.16862745098039217,.8862745098039215],brown:[.6470588235294118,.16470588235294117,.16470588235294117],burlywood:[.8705882352941177,.7215686274509804,.5294117647058824],cadetblue:[.37254901960784315,.6196078431372549,.6274509803921569],chartreuse:[.4980392156862745,1,0],chocolate:[.8235294117647058,.4117647058823529,.11764705882352941],coral:[1,.4980392156862745,.3137254901960784],cornflowerblue:[.39215686274509803,.5843137254901961,.9294117647058824],cornsilk:[1,.9725490196078431,.8627450980392157],crimson:[.8627450980392157,.0784313725490196,.23529411764705882],cyan:[0,1,1],darkblue:[0,0,.5450980392156862],darkcyan:[0,.5450980392156862,.5450980392156862],darkgoldenrod:[.7215686274509804,.5254901960784314,.043137254901960784],darkgray:[.6627450980392157,.6627450980392157,.6627450980392157],darkgreen:[0,.39215686274509803,0],darkgrey:[.6627450980392157,.6627450980392157,.6627450980392157],darkkhaki:[.7411764705882353,.7176470588235294,.4196078431372549],darkmagenta:[.5450980392156862,0,.5450980392156862],darkolivegreen:[.3333333333333333,.4196078431372549,.1843137254901961],darkorange:[1,.5490196078431373,0],darkorchid:[.6,.19607843137254902,.8],darkred:[.5450980392156862,0,0],darksalmon:[.9137254901960784,.5882352941176471,.47843137254901963],darkseagreen:[.5607843137254902,.7372549019607844,.5607843137254902],darkslateblue:[.2823529411764706,.23921568627450981,.5450980392156862],darkslategray:[.1843137254901961,.30980392156862746,.30980392156862746],darkslategrey:[.1843137254901961,.30980392156862746,.30980392156862746],darkturquoise:[0,.807843137254902,.8196078431372549],darkviolet:[.5803921568627451,0,.8274509803921568],deeppink:[1,.0784313725490196,.5764705882352941],deepskyblue:[0,.7490196078431373,1],dimgray:[.4117647058823529,.4117647058823529,.4117647058823529],dimgrey:[.4117647058823529,.4117647058823529,.4117647058823529],dodgerblue:[.11764705882352941,.5647058823529412,1],firebrick:[.6980392156862745,.13333333333333333,.13333333333333333],floralwhite:[1,.9803921568627451,.9411764705882353],forestgreen:[.13333333333333333,.5450980392156862,.13333333333333333],gainsboro:[.8627450980392157,.8627450980392157,.8627450980392157],ghostwhite:[.9725490196078431,.9725490196078431,1],gold:[1,.8431372549019608,0],goldenrod:[.8549019607843137,.6470588235294118,.12549019607843137],greenyellow:[.6784313725490196,1,.1843137254901961],grey:[.5019607843137255,.5019607843137255,.5019607843137255],honeydew:[.9411764705882353,1,.9411764705882353],hotpink:[1,.4117647058823529,.7058823529411765],indianred:[.803921568627451,.3607843137254902,.3607843137254902],indigo:[.29411764705882354,0,.5098039215686274],ivory:[1,1,.9411764705882353],khaki:[.9411764705882353,.9019607843137255,.5490196078431373],lavender:[.9019607843137255,.9019607843137255,.9803921568627451],lavenderblush:[1,.9411764705882353,.9607843137254902],lawngreen:[.48627450980392156,.9882352941176471,0],lemonchiffon:[1,.9803921568627451,.803921568627451],lightblue:[.6784313725490196,.8470588235294118,.9019607843137255],lightcoral:[.9411764705882353,.5019607843137255,.5019607843137255],lightcyan:[.8784313725490196,1,1],lightgoldenrodyellow:[.9803921568627451,.9803921568627451,.8235294117647058],lightgray:[.8274509803921568,.8274509803921568,.8274509803921568],lightgreen:[.5647058823529412,.9333333333333333,.5647058823529412],lightgrey:[.8274509803921568,.8274509803921568,.8274509803921568],lightpink:[1,.7137254901960784,.7568627450980392],lightsalmon:[1,.6274509803921569,.47843137254901963],lightseagreen:[.12549019607843137,.6980392156862745,.6666666666666666],lightskyblue:[.5294117647058824,.807843137254902,.9803921568627451],lightslategray:[.4666666666666667,.5333333333333333,.6],lightslategrey:[.4666666666666667,.5333333333333333,.6],lightsteelblue:[.6901960784313725,.7686274509803922,.8705882352941177],lightyellow:[1,1,.8784313725490196],limegreen:[.19607843137254902,.803921568627451,.19607843137254902],linen:[.9803921568627451,.9411764705882353,.9019607843137255],magenta:[1,0,1],mediumaquamarine:[.4,.803921568627451,.6666666666666666],mediumblue:[0,0,.803921568627451],mediumorchid:[.7294117647058823,.3333333333333333,.8274509803921568],mediumpurple:[.5764705882352941,.4392156862745098,.8588235294117647],mediumseagreen:[.23529411764705882,.7019607843137254,.44313725490196076],mediumslateblue:[.4823529411764706,.40784313725490196,.9333333333333333],mediumspringgreen:[0,.9803921568627451,.6039215686274509],mediumturquoise:[.2823529411764706,.8196078431372549,.8],mediumvioletred:[.7803921568627451,.08235294117647059,.5215686274509804],midnightblue:[.09803921568627451,.09803921568627451,.4392156862745098],mintcream:[.9607843137254902,1,.9803921568627451],mistyrose:[1,.8941176470588236,.8823529411764706],moccasin:[1,.8941176470588236,.7098039215686275],navajowhite:[1,.8705882352941177,.6784313725490196],oldlace:[.9921568627450981,.9607843137254902,.9019607843137255],olivedrab:[.4196078431372549,.5568627450980392,.13725490196078433],orange:[1,.6470588235294118,0],orangered:[1,.27058823529411763,0],orchid:[.8549019607843137,.4392156862745098,.8392156862745098],palegoldenrod:[.9333333333333333,.9098039215686274,.6666666666666666],palegreen:[.596078431372549,.984313725490196,.596078431372549],paleturquoise:[.6862745098039216,.9333333333333333,.9333333333333333],palevioletred:[.8588235294117647,.4392156862745098,.5764705882352941],papayawhip:[1,.9372549019607843,.8352941176470589],peachpuff:[1,.8549019607843137,.7254901960784313],peru:[.803921568627451,.5215686274509804,.24705882352941178],pink:[1,.7529411764705882,.796078431372549],plum:[.8666666666666667,.6274509803921569,.8666666666666667],powderblue:[.6901960784313725,.8784313725490196,.9019607843137255],rosybrown:[.7372549019607844,.5607843137254902,.5607843137254902],royalblue:[.2549019607843137,.4117647058823529,.8823529411764706],saddlebrown:[.5450980392156862,.27058823529411763,.07450980392156863],salmon:[.9803921568627451,.5019607843137255,.4470588235294118],sandybrown:[.9568627450980393,.6431372549019608,.3764705882352941],seagreen:[.1803921568627451,.5450980392156862,.3411764705882353],seashell:[1,.9607843137254902,.9333333333333333],sienna:[.6274509803921569,.3215686274509804,.17647058823529413],skyblue:[.5294117647058824,.807843137254902,.9215686274509803],slateblue:[.41568627450980394,.35294117647058826,.803921568627451],slategray:[.4392156862745098,.5019607843137255,.5647058823529412],slategrey:[.4392156862745098,.5019607843137255,.5647058823529412],snow:[1,.9803921568627451,.9803921568627451],springgreen:[0,1,.4980392156862745],steelblue:[.27450980392156865,.5098039215686274,.7058823529411765],tan:[.8235294117647058,.7058823529411765,.5490196078431373],thistle:[.8470588235294118,.7490196078431373,.8470588235294118],tomato:[1,.38823529411764707,.2784313725490196],turquoise:[.25098039215686274,.8784313725490196,.8156862745098039],violet:[.9333333333333333,.5098039215686274,.9333333333333333],wheat:[.9607843137254902,.8705882352941177,.7019607843137254],whitesmoke:[.9607843137254902,.9607843137254902,.9607843137254902],yellowgreen:[.6039215686274509,.803921568627451,.19607843137254902]};fy.exports=vB});var py=S((C$,dy)=>{var _B=Qu(),yB=n=>_B[n.toLowerCase()];dy.exports=yB});var gy=S((P$,my)=>{var MB=n=>{if(n=n.replace("#",""),n.length<6)throw new Error("the given notation must contain 3 or more hex values");let e=parseInt(n.substring(0,2),16)/255,t=parseInt(n.substring(2,4),16)/255,i=parseInt(n.substring(4,6),16)/255;if(n.length>=8){let r=parseInt(n.substring(6,8),16)/255;return[e,t,i,r]}return[e,t,i]};my.exports=MB});var ef=S((R$,xy)=>{var SB=(n,e,t)=>(t<0&&(t+=1),t>1&&(t-=1),t<.16666666666666666?n+(e-n)*6*t:t<.5?e:t<.6666666666666666?n+(e-n)*(.6666666666666666-t)*6:n);xy.exports=SB});var _y=S((I$,vy)=>{var wB=Ce(),tf=ef(),bB=(...n)=>{if(n=wB(n),n.length<3)throw new Error("values must contain H, S and L values");let e=n[0],t=n[1],i=n[2],r=i,s=i,o=i;if(t!==0){let a=i<.5?i*(1+t):i+t-i*t,c=2*i-a;r=tf(c,a,e+1/3),s=tf(c,a,e),o=tf(c,a,e-1/3)}if(n.length>3){let a=n[3];return[r,s,o,a]}return[r,s,o]};vy.exports=bB});var My=S((D$,yy)=>{var EB=Ce(),AB=(...n)=>{if(n=EB(n),n.length<3)throw new Error("values must contain H, S and V values");let e=n[0],t=n[1],i=n[2],r=0,s=0,o=0,a=Math.floor(e*6),c=e*6-a,l=i*(1-t),h=i*(1-c*t),u=i*(1-(1-c)*t);switch(a%6){case 0:r=i,s=u,o=l;break;case 1:r=h,s=i,o=l;break;case 2:r=l,s=i,o=u;break;case 3:r=l,s=h,o=i;break;case 4:r=u,s=l,o=i;break;case 5:r=i,s=l,o=h;break}if(n.length>3){let f=n[3];return[r,s,o,f]}return[r,s,o]};yy.exports=AB});var wy=S((L$,Sy)=>{var TB=Ce(),CB=(...n)=>{if(n=TB(n),n.length<3)throw new Error("values must contain R, G and B values");let e=n[0]*255,t=n[1]*255,i=n[2]*255,r=`#${Number(16777216+e*65536+t*256+i).toString(16).substring(1,7)}`;return n.length>3&&(r=r+Number(n[3]*255).toString(16)),r};Sy.exports=CB});var Ey=S((N$,by)=>{var PB=Ce(),RB=(...n)=>{if(n=PB(n),n.length<3)throw new Error("values must contain R, G and B values");let e=n[0],t=n[1],i=n[2],r=Math.max(e,t,i),s=Math.min(e,t,i),o,a,c=(r+s)/2;if(r===s)o=a=0;else{let l=r-s;switch(a=c>.5?l/(2-r-s):l/(r+s),r){case e:o=(t-i)/l+(t<i?6:0);break;case t:o=(i-e)/l+2;break;case i:o=(e-t)/l+4;break}o/=6}if(n.length>3){let l=n[3];return[o,a,c,l]}return[o,a,c]};by.exports=RB});var Ty=S((U$,Ay)=>{var IB=Ce(),DB=(...n)=>{if(n=IB(n),n.length<3)throw new Error("values must contain R, G and B values");let e=n[0],t=n[1],i=n[2],r=Math.max(e,t,i),s=Math.min(e,t,i),o,a=r,c=r-s,l=r===0?0:c/r;if(r===s)o=0;else{switch(r){case e:o=(t-i)/c+(t<i?6:0);break;case t:o=(i-e)/c+2;break;case i:o=(e-t)/c+4;break}o/=6}if(n.length>3){let h=n[3];return[o,l,a,h]}return[o,l,a]};Ay.exports=DB});var Py=S((O$,Cy)=>{Cy.exports={colorize:uy(),colorNameToRgb:py(),cssColors:Qu(),hexToRgb:gy(),hslToRgb:_y(),hsvToRgb:My(),hueToColorComponent:ef(),rgbToHex:wy(),rgbToHsl:Ey(),rgbToHsv:Ty()}});var Dy=S((F$,Iy)=>{var LB=n=>{if(!Array.isArray(n))throw new Error("Bezier points must be a valid array/");if(n.length<2)throw new Error("Bezier points must contain at least 2 values.");let e=NB(n);return{points:n,pointType:e,dimensions:e==="float_single"?0:n[0].length,permutations:Ry(n.length-1),tangentPermutations:Ry(n.length-2)}},NB=function(n){let e=null;return n.forEach(t=>{let i="";if(Number.isFinite(t))i="float_single";else if(Array.isArray(t))t.forEach(r=>{if(!Number.isFinite(r))throw new Error("Bezier point values must all be numbers.")}),i="float_"+t.length;else throw new Error("Bezier points must all be numbers or arrays of number.");if(e==null)e=i;else if(e!==i)throw new Error("Bezier points must be either all numbers or all arrays of numbers of the same size.")}),e},Ry=function(n){let e=[];for(let t=0;t<=n;t++)e.push(nf(n)/(nf(t)*nf(n-t)));return e},nf=function(n){let e=1;for(let t=2;t<=n;t++)e*=t;return e};Iy.exports=LB});var rf=S((B$,Ny)=>{var UB=(n,e)=>{if(n<0||n>1)throw new Error("Bezier valueAt() input must be between 0 and 1");if(e.pointType==="float_single")return Ly(e,e.points,n);{let t=[];for(let i=0;i<e.dimensions;i++){let r=[];for(let s=0;s<e.points.length;s++)r.push(e.points[s][i]);t.push(Ly(e,r,n))}return t}},Ly=function(n,e,t){let i=e.length-1,r=0;for(let s=0;s<=i;s++)r+=n.permutations[s]*Math.pow(1-t,i-s)*Math.pow(t,s)*e[s];return r};Ny.exports=UB});var Fy=S((z$,Oy)=>{var OB=(n,e)=>{if(n<0||n>1)throw new Error("Bezier tangentAt() input must be between 0 and 1");if(e.pointType==="float_single")return Uy(e,e.points,n);{let t=[];for(let i=0;i<e.dimensions;i++){let r=[];for(let s=0;s<e.points.length;s++)r.push(e.points[s][i]);t.push(Uy(e,r,n))}return t}},Uy=function(n,e,t){let i=e.length-1,r=0;for(let s=0;s<i;s++){let o=i*(e[s+1]-e[s]);r+=n.tangentPermutations[s]*Math.pow(1-t,i-1-s)*Math.pow(t,s)*o}return r};Oy.exports=OB});var Wa=S((q$,zy)=>{var By=rf(),FB=(n,e)=>{let t=0,i=[0],r=By(0,e);for(let s=1;s<=n;s++){let o=By(s/n,e);t+=BB(o,r),i.push(t),r=o}return i},BB=(n,e)=>{if(Number.isFinite(n)&&Number.isFinite(e))return Math.abs(n-e);if(Array.isArray(n)&&Array.isArray(e)){if(n.length!==e.length)throw new Error("The operands must have the same number of dimensions.");let t=0;for(let i=0;i<n.length;i++)t+=(e[i]-n[i])*(e[i]-n[i]);return Math.sqrt(t)}else throw new Error("The operands must be of the same type, either number or array.")};zy.exports=FB});var ky=S((k$,qy)=>{var zB=Wa(),qB=(n,e)=>zB(n,e)[n];qy.exports=qB});var Hy=S((V$,Vy)=>{var kB=Wa(),VB=(n,e)=>{let t={distance:0,segments:100},{distance:i,segments:r}=Object.assign({},t,n),s=kB(r,e),o=0,a=r;for(;o<=a;){let d=Math.floor(o+(a-o)/2),g=s[d]-i;if(g<0)o=d+1;else if(g>0)a=d-1;else{a=d;break}}let c=a;if(s[c]===i)return c/r;let l=s[c],u=s[c+1]-l,f=(i-l)/u;return(c+f)/r};Vy.exports=VB});var Wy=S((H$,Gy)=>{Gy.exports={create:Dy(),valueAt:rf(),tangentAt:Fy(),lengths:Wa(),length:ky(),arcLengthToT:Hy()}});var Yy=S((G$,Xy)=>{Xy.exports={bezier:Wy()}});var js=S((W$,Zy)=>{var HB=n=>{let e=0;for(let t=0;t<n.length;t++){let i=(t+1)%n.length;e+=n[t][0]*n[i][1],e-=n[i][0]*n[t][1]}return e/2};Zy.exports=HB});var sf=S((X$,$y)=>{var GB=js(),WB=n=>GB(n.vertices);$y.exports=WB});var of=S((Y$,Jy)=>{var XB=n=>((n===void 0||n.length<3)&&(n=[]),{vertices:n});Jy.exports=XB});var af=S((Z$,Ky)=>{var YB=of(),ZB=n=>{let e=n.vertices.slice().reverse();return YB(e)};Ky.exports=ZB});var Qy=S(($$,jy)=>{var $B=sf(),JB=af(),KB=(n,e)=>{if(n.length===0)return 0;let t=e.vertices;return t.length<3?0:($B(e)<0&&(e=JB(e)),n.reduce((r,s)=>r+jB(s,t),0)===n.length?1:0)},jB=(n,e)=>{let t=e.length,i=n[0],r=n[1],s=e[t-1],o=e[0],a=s[1]>r,c=0,l=0;for(let h=t+1;--h;){let u=o[1]>r;if(a!==u){let f=s[0]>i,d=o[0]>i;(f&&d||o[0]-(o[1]-r)*(s[0]-o[0])/(s[1]-o[1])>=i)&&(c=!c)}a=u,s=o,o=e[++l]}return c};jy.exports=KB});var Xa=S((J$,eM)=>{eM.exports={arePointsInside:Qy(),create:of(),flip:af(),measureArea:sf()}});var Ya=S((K$,tM)=>{tM.exports={geom2:Re(),geom3:Ie(),path2:rt(),poly2:Xa(),poly3:We()}});var Za=S((j$,nM)=>{var QB=()=>[0,1,0];nM.exports=QB});var rM=S((Q$,iM)=>{var ez=Za(),tz=n=>{let e=ez();return e[0]=n[0],e[1]=n[1],e[2]=n[2],e};iM.exports=tz});var $a=S((eJ,sM)=>{var cf=Ue(),nz=n=>{let e=cf.normal(cf.create(),n);return cf.negate(e,e),e};sM.exports=nz});var Qs=S((tJ,aM)=>{var oM=Ue(),iz=n=>oM.scale(oM.create(),n,n[2]);aM.exports=iz});var lM=S((nJ,cM)=>{var eo=Ue(),rz=$a(),sz=Qs(),oz=(n,e)=>{let t=sz(n),i=rz(n),r=eo.subtract(eo.create(),e,t),s=eo.dot(r,i);return eo.scale(r,i,s),eo.add(r,r,t),r};cM.exports=oz});var lf=S((iJ,hM)=>{var az=(n,e)=>(n[0]=e[0],n[1]=e[1],n[2]=e[2],n);hM.exports=az});var fM=S((rJ,uM)=>{var cz=Ue(),lz=(n,e)=>{let t=cz.dot(e,n);return t=Math.abs(t-n[2]),t};uM.exports=lz});var pM=S((sJ,dM)=>{var hz=(n,e)=>n[0]===e[0]&&n[1]===e[1]&&n[2]===e[2];dM.exports=hz});var hf=S((oJ,mM)=>{var to=Ue(),uz=(n,e,t)=>{let i=to.subtract(to.create(),t,e);to.normal(i,i),to.normalize(i,i);let r=to.dot(e,i);return n[0]=i[0],n[1]=i[1],n[2]=r,n};mM.exports=uz});var uf=S((aJ,gM)=>{var fz=Za(),dz=(n,e,t)=>{let i=fz();return i[0]=n,i[1]=e,i[2]=t,i};gM.exports=dz});var Ja=S((cJ,xM)=>{var{NEPS:ff}=Xe(),pz=(n,e)=>Math.abs(n[0]-e[0])<=ff&&Math.abs(n[1]-e[1])<=ff&&Math.abs(n[2]-e[2])<=ff;xM.exports=pz});var df=S((lJ,vM)=>{var mz=(n,e,t)=>{let i=t-n[1],r=e[1]-n[1];r<0&&(i=-i,r=-r);let s;return i<=0?s=0:i>=r?s=1:r<1e-10?s=.5:s=i/r,n[0]+s*(e[0]-n[0])};vM.exports=mz});var pf=S((hJ,_M)=>{var gz=(n,e,t,i)=>{if(n[0]===e[0]&&n[1]===e[1]||t[0]===i[0]&&t[1]===i[1])return;let r=(i[1]-t[1])*(e[0]-n[0])-(i[0]-t[0])*(e[1]-n[1]);if(Math.abs(r)<Number.MIN_VALUE)return;let s=((i[0]-t[0])*(n[1]-t[1])-(i[1]-t[1])*(n[0]-t[0]))/r,o=((e[0]-n[0])*(n[1]-t[1])-(e[1]-n[1])*(n[0]-t[0]))/r;if(s<0||s>1||o<0||o>1)return;let a=n[0]+s*(e[0]-n[0]),c=n[1]+s*(e[1]-n[1]);return[a,c]};_M.exports=gz});var MM=S((uJ,yM)=>{var xz=(n,e,t,i,r,s)=>{let a=1/(n*i-e*t),c=r*i-e*s,l=-r*t+n*s;return c*=a,l*=a,[c,l]};yM.exports=xz});var Kr=S((fJ,SM)=>{SM.exports={aboutEqualNormals:Ja(),area:js(),cos:Dt().cos,interpolateBetween2DPointsForY:df(),intersect:pf(),sin:Dt().sin,solve2Linear:MM()}});var bM=S((dJ,wM)=>{var vz=Ue(),{solve2Linear:_z}=Kr(),yz=(n,e)=>{let t=_z(n[0],n[1],e[0],e[1],n[2],e[2]);return vz.clone(t)};wM.exports=yz});var TM=S((pJ,AM)=>{var EM=Ue(),Mz=lf(),Sz=uf(),wz=(n,e)=>{let t=EM.negate(EM.create(),e),i=-e[2];return Mz(n,Sz(t[0],t[1],i))};AM.exports=wz});var PM=S((mJ,CM)=>{var bz=n=>`line2: (${n[0].toFixed(7)}, ${n[1].toFixed(7)}, ${n[2].toFixed(7)})`;CM.exports=bz});var DM=S((gJ,IM)=>{var RM=Ue(),Ez=hf(),Az=Qs(),Tz=$a(),Cz=(n,e,t)=>{let i=Az(e),r=Tz(e);return RM.transform(i,i,t),RM.transform(r,r,t),Ez(n,i,r)};IM.exports=Cz});var NM=S((xJ,LM)=>{var Pz=Qs(),Rz=(n,e)=>{let t=(n[2]-n[1]*e)/n[0];return Number.isNaN(t)&&(t=Pz(n)[0]),t};LM.exports=Rz});var Ka=S((vJ,UM)=>{UM.exports={clone:rM(),closestPoint:lM(),copy:lf(),create:Za(),direction:$a(),distanceToPoint:fM(),equals:pM(),fromPoints:hf(),fromValues:uf(),intersectPointOfLines:bM(),origin:Qs(),reverse:TM(),toString:PM(),transform:DM(),xAtY:NM()}});var mf=S((_J,FM)=>{var OM=xe(),Iz=()=>[OM.fromValues(0,0,0),OM.fromValues(0,0,1)];FM.exports=Iz});var qM=S((yJ,zM)=>{var BM=xe(),Dz=mf(),Lz=n=>{let e=Dz();return BM.copy(e[0],n[0]),BM.copy(e[1],n[1]),e};zM.exports=Lz});var gf=S((MJ,kM)=>{var ir=xe(),Nz=(n,e)=>{let t=n[0],i=n[1],r=ir.dot(ir.subtract(ir.create(),e,t),i),s=ir.dot(i,i),o=r/s,a=ir.scale(ir.create(),i,o);return ir.add(a,a,t),a};kM.exports=Nz});var GM=S((SJ,HM)=>{var VM=xe(),Uz=(n,e)=>(VM.copy(n[0],e[0]),VM.copy(n[1],e[1]),n);HM.exports=Uz});var XM=S((wJ,WM)=>{var Oz=n=>n[1];WM.exports=Oz});var ZM=S((bJ,YM)=>{var xf=xe(),Fz=gf(),Bz=(n,e)=>{let t=Fz(n,e),i=xf.subtract(xf.create(),e,t);return xf.length(i)};YM.exports=Bz});var KM=S((EJ,JM)=>{var $M=xe(),zz=(n,e)=>!(!$M.equals(n[1],e[1])||!$M.equals(n[0],e[0]));JM.exports=zz});var jr=S((AJ,jM)=>{var ja=xe(),qz=(n,e,t)=>{let i=ja.normalize(ja.create(),t);return ja.copy(n[0],e),ja.copy(n[1],i),n};jM.exports=qz});var eS=S((TJ,QM)=>{var rr=xe(),{solve2Linear:vf}=Kr(),{EPS:kz}=Xe(),Vz=jr(),Hz=(n,e,t)=>{let i=rr.cross(rr.create(),e,t),r=rr.length(i);if(r<kz)throw new Error("parallel planes do not intersect");r=1/r,i=rr.scale(i,i,r);let s=Math.abs(i[0]),o=Math.abs(i[1]),a=Math.abs(i[2]),c,l;return s>=o&&s>=a?(l=vf(e[1],e[2],t[1],t[2],e[3],t[3]),c=rr.fromValues(0,l[0],l[1])):o>=s&&o>=a?(l=vf(e[0],e[2],t[0],t[2],e[3],t[3]),c=rr.fromValues(l[0],0,l[1])):(l=vf(e[0],e[1],t[0],t[1],e[3],t[3]),c=rr.fromValues(l[0],l[1],0)),Vz(n,c,i)};QM.exports=Hz});var iS=S((CJ,nS)=>{var tS=xe(),Gz=jr(),Wz=(n,e,t)=>{let i=tS.subtract(tS.create(),t,e);return Gz(n,e,i)};nS.exports=Wz});var sS=S((PJ,rS)=>{var Qr=xe(),Xz=(n,e)=>{let t=e,i=e[3],r=n[0],s=n[1],o=(i-Qr.dot(t,r))/Qr.dot(t,s);return Qr.add(Qr.create(),r,Qr.scale(Qr.create(),s,o))};rS.exports=Xz});var aS=S((RJ,oS)=>{var Yz=n=>n[0];oS.exports=Yz});var lS=S((IJ,cS)=>{var _f=xe(),Zz=jr(),$z=(n,e)=>{let t=_f.clone(e[0]),i=_f.negate(_f.create(),e[1]);return Zz(n,t,i)};cS.exports=$z});var uS=S((DJ,hS)=>{var Jz=n=>{let e=n[0],t=n[1];return`line3: point: (${e[0].toFixed(7)}, ${e[1].toFixed(7)}, ${e[2].toFixed(7)}) direction: (${t[0].toFixed(7)}, ${t[1].toFixed(7)}, ${t[2].toFixed(7)})`};hS.exports=Jz});var dS=S((LJ,fS)=>{var es=xe(),Kz=jr(),jz=(n,e,t)=>{let i=e[0],r=e[1],s=es.add(es.create(),i,r),o=es.transform(es.create(),i,t),a=es.transform(s,s,t),c=es.subtract(a,a,o);return Kz(n,o,c)};fS.exports=jz});var mS=S((NJ,pS)=>{pS.exports={clone:qM(),closestPoint:gf(),copy:GM(),create:mf(),direction:XM(),distanceToPoint:ZM(),equals:KM(),fromPlanes:eS(),fromPointAndDirection:jr(),fromPoints:iS(),intersectPointOfLineAndPlane:sS(),origin:aS(),reverse:lS(),toString:uS(),transform:dS()}});var xS=S((UJ,gS)=>{gS.exports={constants:Xe(),line2:Ka(),line3:mS(),mat4:ot(),plane:Rn(),utils:Kr(),vec2:Ue(),vec3:xe(),vec4:Xu()}});var yf=S((OJ,yS)=>{var Qz=Ce(),vS=Re(),_S=Ie(),eq=rt(),tq=We(),Qa=new WeakMap,nq=()=>0,iq=n=>{let e=Qa.get(n);return e||(e=vS.toSides(n).reduce((i,r)=>i+(r[0][0]*r[1][1]-r[0][1]*r[1][0]),0),e*=.5,Qa.set(n,e),e)},rq=n=>{let e=Qa.get(n);return e||(e=_S.toPolygons(n).reduce((i,r)=>i+tq.measureArea(r),0),Qa.set(n,e),e)},sq=(...n)=>{if(n=Qz(n),n.length===0)throw new Error("wrong number of arguments");let e=n.map(t=>eq.isA(t)?nq(t):vS.isA(t)?iq(t):_S.isA(t)?rq(t):0);return e.length===1?e[0]:e};yS.exports=sq});var SS=S((FJ,MS)=>{var oq=Ce(),aq=yf(),cq=(...n)=>{if(n=oq(n),n.length===0)throw new Error("measureAggregateArea: no geometries supplied");let e=aq(n);return n.length===1?e:e.reduce((i,r)=>i+r,0)};MS.exports=cq});var Ei=S((BJ,TS)=>{var lq=Ce(),zn=Ue(),no=xe(),bS=Re(),ES=Ie(),AS=rt(),wS=We(),ts=new WeakMap,hq=n=>{let e=ts.get(n);if(e)return e;let t=AS.toPoints(n),i;t.length===0?i=zn.create():i=zn.clone(t[0]);let r=zn.clone(i);return t.forEach(s=>{zn.min(i,i,s),zn.max(r,r,s)}),i=[i[0],i[1],0],r=[r[0],r[1],0],e=[i,r],ts.set(n,e),e},uq=n=>{let e=ts.get(n);if(e)return e;let t=bS.toPoints(n),i;t.length===0?i=zn.create():i=zn.clone(t[0]);let r=zn.clone(i);return t.forEach(s=>{zn.min(i,i,s),zn.max(r,r,s)}),i=[i[0],i[1],0],r=[r[0],r[1],0],e=[i,r],ts.set(n,e),e},fq=n=>{let e=ts.get(n);if(e)return e;let t=ES.toPolygons(n),i=no.create();if(t.length>0){let s=wS.toPoints(t[0]);no.copy(i,s[0])}let r=no.clone(i);return t.forEach(s=>{wS.toPoints(s).forEach(o=>{no.min(i,i,o),no.max(r,r,o)})}),i=[i[0],i[1],i[2]],r=[r[0],r[1],r[2]],e=[i,r],ts.set(n,e),e},dq=(...n)=>{if(n=lq(n),n.length===0)throw new Error("wrong number of arguments");let e=n.map(t=>AS.isA(t)?hq(t):bS.isA(t)?uq(t):ES.isA(t)?fq(t):[[0,0,0],[0,0,0]]);return e.length===1?e[0]:e};TS.exports=dq});var ec=S((zJ,CS)=>{var pq=Ce(),mq=hu(),gq=lu(),xq=Ei(),vq=(...n)=>{if(n=pq(n),n.length===0)throw new Error("measureAggregateBoundingBox: no geometries supplied");let e=xq(n);if(n.length===1)return e;let t=[[Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE],[-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE]];return e.reduce((i,r)=>(i=[mq(i[0],i[0],r[0]),gq(i[1],i[1],r[1])],i),t)};CS.exports=vq});var Mf=S((qJ,PS)=>{var{EPS:_q}=Xe(),yq=(n,e)=>{let t=0;for(let i=0;i<e;i++)t+=n[1][i]-n[0][i];return _q*t/e};PS.exports=yq});var IS=S((kJ,RS)=>{var Mq=Ce(),Sq=ec(),wq=Mf(),{geom2:bq,geom3:Eq,path2:Aq}=Ya(),Tq=(...n)=>{if(n=Mq(n),n.length===0)throw new Error("measureAggregateEpsilon: no geometries supplied");let e=Sq(n),t=0;return t=n.reduce((i,r)=>Aq.isA(r)||bq.isA(r)?Math.max(i,2):Eq.isA(r)?Math.max(i,3):0,t),wq(e,t)};RS.exports=Tq});var Sf=S((VJ,NS)=>{var Cq=Ce(),Pq=Re(),LS=Ie(),Rq=rt(),Iq=We(),DS=new WeakMap,Dq=()=>0,Lq=()=>0,Nq=n=>{let e=DS.get(n);return e||(e=LS.toPolygons(n).reduce((i,r)=>i+Iq.measureSignedVolume(r),0),DS.set(n,e),e)},Uq=(...n)=>{if(n=Cq(n),n.length===0)throw new Error("wrong number of arguments");let e=n.map(t=>Rq.isA(t)?Dq(t):Pq.isA(t)?Lq(t):LS.isA(t)?Nq(t):0);return e.length===1?e[0]:e};NS.exports=Uq});var OS=S((HJ,US)=>{var Oq=Ce(),Fq=Sf(),Bq=(...n)=>{if(n=Oq(n),n.length===0)throw new Error("measureAggregateVolume: no geometries supplied");let e=Fq(n);return n.length===1?e:e.reduce((i,r)=>i+r,0)};US.exports=Bq});var HS=S((GJ,VS)=>{var zq=Ce(),BS=Ue(),jt=xe(),zS=Re(),qS=Ie(),kS=rt(),FS=We(),ns=new WeakMap,qq=n=>{let e=ns.get(n);if(e!==void 0)return e;let t=jt.create(),i=0,r=kS.toPoints(n);if(r.length>0){let s=0,o=jt.create();r.forEach(a=>{jt.add(t,t,jt.fromVec2(o,a,0)),s++}),jt.scale(t,t,1/s),r.forEach(a=>{i=Math.max(i,BS.squaredDistance(t,a))}),i=Math.sqrt(i)}return e=[t,i],ns.set(n,e),e},kq=n=>{let e=ns.get(n);if(e!==void 0)return e;let t=jt.create(),i=0,r=zS.toSides(n);if(r.length>0){let s=0,o=jt.create();r.forEach(a=>{jt.add(t,t,jt.fromVec2(o,a[0],0)),s++}),jt.scale(t,t,1/s),r.forEach(a=>{i=Math.max(i,BS.squaredDistance(t,a[0]))}),i=Math.sqrt(i)}return e=[t,i],ns.set(n,e),e},Vq=n=>{let e=ns.get(n);if(e!==void 0)return e;let t=jt.create(),i=0,r=qS.toPolygons(n);if(r.length>0){let s=0;r.forEach(o=>{FS.toPoints(o).forEach(a=>{jt.add(t,t,a),s++})}),jt.scale(t,t,1/s),r.forEach(o=>{FS.toPoints(o).forEach(a=>{i=Math.max(i,jt.squaredDistance(t,a))})}),i=Math.sqrt(i)}return e=[t,i],ns.set(n,e),e},Hq=(...n)=>{n=zq(n);let e=n.map(t=>kS.isA(t)?qq(t):zS.isA(t)?kq(t):qS.isA(t)?Vq(t):[[0,0,0],0]);return e.length===1?e[0]:e};VS.exports=Hq});var WS=S((WJ,GS)=>{var Gq=Ce(),Wq=Ei(),Xq=(...n)=>{n=Gq(n);let e=n.map(t=>{let i=Wq(t);return[i[0][0]+(i[1][0]-i[0][0])/2,i[0][1]+(i[1][1]-i[0][1])/2,i[0][2]+(i[1][2]-i[0][2])/2]});return e.length===1?e[0]:e};GS.exports=Xq});var $S=S((XJ,ZS)=>{var Yq=Ce(),qn=xe(),XS=Re(),YS=Ie(),tc=new WeakMap,Zq=n=>{let e=tc.get(n);if(e!==void 0)return e;let t=XS.toSides(n),i=0,r=0,s=0;if(t.length>0){for(let a=0;a<t.length;a++){let c=t[a][0],l=t[a][1],h=c[0]*l[1]-c[1]*l[0];i+=h,r+=(c[0]+l[0])*h,s+=(c[1]+l[1])*h}i/=2;let o=1/(i*6);r*=o,s*=o}return e=qn.fromValues(r,s,0),tc.set(n,e),e},$q=n=>{let e=tc.get(n);if(e!==void 0)return e;e=qn.create();let t=YS.toPolygons(n);if(t.length===0)return e;let i=0,r=qn.create();return t.forEach(s=>{let o=s.vertices;for(let a=0;a<o.length-2;a++){qn.cross(r,o[a+1],o[a+2]);let c=qn.dot(o[0],r)/6;i+=c,qn.add(r,o[0],o[a+1]),qn.add(r,r,o[a+2]);let l=qn.scale(r,r,1/4*c);qn.add(e,e,l)}}),qn.scale(e,e,1/i),tc.set(n,e),e},Jq=(...n)=>{n=Yq(n);let e=n.map(t=>XS.isA(t)?Zq(t):YS.isA(t)?$q(t):[0,0,0]);return e.length===1?e[0]:e};ZS.exports=Jq});var KS=S((YJ,JS)=>{var Kq=Ce(),jq=Ei(),Qq=(...n)=>{n=Kq(n);let e=n.map(t=>{let i=jq(t);return[i[1][0]-i[0][0],i[1][1]-i[0][1],i[1][2]-i[0][2]]});return e.length===1?e[0]:e};JS.exports=Qq});var oi=S((ZJ,jS)=>{var ek=Ce(),{geom2:tk,geom3:nk,path2:ik}=Ya(),wf=Mf(),bf=Ei(),rk=n=>wf(bf(n),2),sk=n=>wf(bf(n),2),ok=n=>wf(bf(n),3),ak=(...n)=>{if(n=ek(n),n.length===0)throw new Error("wrong number of arguments");let e=n.map(t=>ik.isA(t)?rk(t):tk.isA(t)?sk(t):nk.isA(t)?ok(t):0);return e.length===1?e[0]:e};jS.exports=ak});var e2=S(($J,QS)=>{QS.exports={measureAggregateArea:SS(),measureAggregateBoundingBox:ec(),measureAggregateEpsilon:IS(),measureAggregateVolume:OS(),measureArea:yf(),measureBoundingBox:Ei(),measureBoundingSphere:HS(),measureCenter:WS(),measureCenterOfMass:$S(),measureDimensions:KS(),measureEpsilon:oi(),measureVolume:Sf()}});var At=S((JJ,t2)=>{var ck=(n,e)=>Array.isArray(n)&&n.length>=e?n.every(t=>Number.isFinite(t)):!1,lk=(n,e)=>Number.isFinite(n)&&n>e,hk=(n,e)=>Number.isFinite(n)&&n>=e;t2.exports={isNumberArray:ck,isGT:lk,isGTE:hk}});var r2=S((KJ,i2)=>{var{EPS:n2,TAU:is}=Xe(),ai=Ue(),uk=rt(),{isGT:fk,isGTE:Ef,isNumberArray:dk}=At(),pk=n=>{let e={center:[0,0],radius:1,startAngle:0,endAngle:is,makeTangent:!1,segments:32},{center:t,radius:i,startAngle:r,endAngle:s,makeTangent:o,segments:a}=Object.assign({},e,n);if(!dk(t,2))throw new Error("center must be an array of X and Y values");if(!fk(i,0))throw new Error("radius must be greater than zero");if(!Ef(r,0))throw new Error("startAngle must be positive");if(!Ef(s,0))throw new Error("endAngle must be positive");if(!Ef(a,4))throw new Error("segments must be four or more");r=r%is,s=s%is;let c=is;r<s&&(c=s-r),r>s&&(c=s+(is-r));let l=Math.acos((i*i+i*i-n2*n2)/(2*i*i)),h=ai.clone(t),u,f=[];if(c<l)u=ai.fromAngleRadians(ai.create(),r),ai.scale(u,u,i),ai.add(u,u,h),f.push(u);else{let d=Math.max(1,Math.floor(a*(c/is)))+1,g=d*.5/c;g>.25&&(g=.25);let x=o?d+2:d;for(let m=0;m<=x;m++){let p=m;o&&(p=(m-1)*(d-2*g)/d+g,p<0&&(p=0),p>d&&(p=d));let w=r+p*(c/d);u=ai.fromAngleRadians(ai.create(),w),ai.scale(u,u,i),ai.add(u,u,h),f.push(u)}}return uk.fromPoints({closed:!1},f)};i2.exports=pk});var Cf=S((jJ,c2)=>{var{EPS:s2,TAU:Ai}=Xe(),Af=Ue(),o2=Re(),{sin:mk,cos:gk}=Dt(),{isGTE:Tf,isNumberArray:a2}=At(),xk=n=>{let e={center:[0,0],radius:[1,1],startAngle:0,endAngle:Ai,segments:32},{center:t,radius:i,startAngle:r,endAngle:s,segments:o}=Object.assign({},e,n);if(!a2(t,2))throw new Error("center must be an array of X and Y values");if(!a2(i,2))throw new Error("radius must be an array of X and Y values");if(!i.every(d=>d>=0))throw new Error("radius values must be positive");if(!Tf(r,0))throw new Error("startAngle must be positive");if(!Tf(s,0))throw new Error("endAngle must be positive");if(!Tf(o,3))throw new Error("segments must be three or more");if(i[0]===0||i[1]===0)return o2.create();r=r%Ai,s=s%Ai;let a=Ai;r<s&&(a=s-r),r>s&&(a=s+(Ai-r));let c=Math.min(i[0],i[1]),l=Math.acos((c*c+c*c-s2*s2)/(2*c*c));if(a<l)throw new Error("startAngle and endAngle do not define a significant rotation");o=Math.floor(o*(a/Ai));let h=Af.clone(t),u=a/o,f=[];o=a<Ai?o+1:o;for(let d=0;d<o;d++){let g=u*d+r,x=Af.fromValues(i[0]*gk(g),i[1]*mk(g));Af.add(x,h,x),f.push(x)}return a<Ai&&f.push(h),o2.fromPoints(f)};c2.exports=xk});var Pf=S((QJ,l2)=>{var{TAU:vk}=Xe(),_k=Cf(),{isGTE:yk}=At(),Mk=n=>{let e={center:[0,0],radius:1,startAngle:0,endAngle:vk,segments:32},{center:t,radius:i,startAngle:r,endAngle:s,segments:o}=Object.assign({},e,n);if(!yk(i,0))throw new Error("radius must be positive");return i=[i,i],_k({center:t,radius:i,startAngle:r,endAngle:s,segments:o})};l2.exports=Mk});var nc=S((eK,f2)=>{var h2=Ie(),Sk=We(),{isNumberArray:u2}=At(),wk=n=>{let e={center:[0,0,0],size:[2,2,2]},{center:t,size:i}=Object.assign({},e,n);if(!u2(t,3))throw new Error("center must be an array of X, Y and Z values");if(!u2(i,3))throw new Error("size must be an array of width, depth and height values");if(!i.every(s=>s>=0))throw new Error("size values must be positive");return i[0]===0||i[1]===0||i[2]===0?h2.create():h2.create([[[0,4,6,2],[-1,0,0]],[[1,3,7,5],[1,0,0]],[[0,1,5,4],[0,-1,0]],[[2,6,7,3],[0,1,0]],[[0,2,3,1],[0,0,-1]],[[4,5,7,6],[0,0,1]]].map(s=>{let o=s[0].map(a=>[t[0]+i[0]/2*(2*!!(a&1)-1),t[1]+i[1]/2*(2*!!(a&2)-1),t[2]+i[2]/2*(2*!!(a&4)-1)]);return Sk.create(o)}))};f2.exports=wk});var p2=S((tK,d2)=>{var bk=nc(),{isGTE:Ek}=At(),Ak=n=>{let e={center:[0,0,0],size:2},{center:t,size:i}=Object.assign({},e,n);if(!Ek(i,0))throw new Error("size must be positive");return i=[i,i,i],bk({center:t,size:i})};d2.exports=Ak});var Df=S((nK,g2)=>{var{EPS:m2,TAU:Ti}=Xe(),Lt=xe(),Tk=Ie(),Ck=We(),{sin:Pk,cos:Rk}=Dt(),{isGT:Ik,isGTE:Rf,isNumberArray:If}=At(),Dk=n=>{let e={center:[0,0,0],height:2,startRadius:[1,1],startAngle:0,endRadius:[1,1],endAngle:Ti,segments:32},{center:t,height:i,startRadius:r,startAngle:s,endRadius:o,endAngle:a,segments:c}=Object.assign({},e,n);if(!If(t,3))throw new Error("center must be an array of X, Y and Z values");if(!Ik(i,0))throw new Error("height must be greater then zero");if(!If(r,2))throw new Error("startRadius must be an array of X and Y values");if(!r.every(_=>_>=0))throw new Error("startRadius values must be positive");if(!If(o,2))throw new Error("endRadius must be an array of X and Y values");if(!o.every(_=>_>=0))throw new Error("endRadius values must be positive");if(o.every(_=>_===0)&&r.every(_=>_===0))throw new Error("at least one radius must be positive");if(!Rf(s,0))throw new Error("startAngle must be positive");if(!Rf(a,0))throw new Error("endAngle must be positive");if(!Rf(c,4))throw new Error("segments must be four or more");s=s%Ti,a=a%Ti;let l=Ti;s<a&&(l=a-s),s>a&&(l=a+(Ti-s));let h=Math.min(r[0],r[1],o[0],o[1]),u=Math.acos((h*h+h*h-m2*m2)/(2*h*h));if(l<u)throw new Error("startAngle and endAngle do not define a significant rotation");let f=Math.floor(c*(l/Ti)),d=Lt.fromValues(0,0,-(i/2)),g=Lt.fromValues(0,0,i/2),x=Lt.subtract(Lt.create(),g,d),m=Lt.fromValues(1,0,0),p=Lt.fromValues(0,1,0),w=Lt.create(),M=Lt.create(),v=Lt.create(),P=(_,y,R)=>{let D=y*l+s;return Lt.scale(w,m,R[0]*Rk(D)),Lt.scale(M,p,R[1]*Pk(D)),Lt.add(w,w,M),Lt.scale(v,x,_),Lt.add(v,v,d),Lt.add(Lt.create(),w,v)},E=(..._)=>{let y=_.map(R=>Lt.add(Lt.create(),R,t));return Ck.create(y)},b=[];for(let _=0;_<f;_++){let y=_/f,R=(_+1)/f;l===Ti&&_===f-1&&(R=0),o[0]===r[0]&&o[1]===r[1]?(b.push(E(d,P(0,R,o),P(0,y,o))),b.push(E(P(0,R,o),P(1,R,o),P(1,y,o),P(0,y,o))),b.push(E(g,P(1,y,o),P(1,R,o)))):(r[0]>0&&r[1]>0&&b.push(E(d,P(0,R,r),P(0,y,r))),(r[0]>0||r[1]>0)&&b.push(E(P(0,y,r),P(0,R,r),P(1,y,o))),o[0]>0&&o[1]>0&&b.push(E(g,P(1,y,o),P(1,R,o))),(o[0]>0||o[1]>0)&&b.push(E(P(1,y,o),P(0,R,r),P(1,R,o))))}return l<Ti&&(b.push(E(d,P(0,0,r),g)),b.push(E(P(0,0,r),P(1,0,o),g)),b.push(E(d,g,P(0,1,r))),b.push(E(P(0,1,r),g,P(1,1,o)))),Tk.create(b)};g2.exports=Dk});var Lf=S((iK,x2)=>{var Lk=Ie(),Nk=Df(),{isGTE:Uk}=At(),Ok=n=>{let e={center:[0,0,0],height:2,radius:1,segments:32},{center:t,height:i,radius:r,segments:s}=Object.assign({},e,n);if(!Uk(r,0))throw new Error("radius must be positive");return i===0||r===0?Lk.create():Nk({center:t,height:i,startRadius:[r,r],endRadius:[r,r],segments:s})};x2.exports=Ok});var Nf=S((rK,b2)=>{var{TAU:v2}=Xe(),ve=xe(),_2=Ie(),y2=We(),{sin:M2,cos:S2}=Dt(),{isGTE:Fk,isNumberArray:w2}=At(),Bk=n=>{let e={center:[0,0,0],radius:[1,1,1],segments:32,axes:[[1,0,0],[0,-1,0],[0,0,1]]},{center:t,radius:i,segments:r,axes:s}=Object.assign({},e,n);if(!w2(t,3))throw new Error("center must be an array of X, Y and Z values");if(!w2(i,3))throw new Error("radius must be an array of X, Y and Z values");if(!i.every(g=>g>=0))throw new Error("radius values must be positive");if(!Fk(r,4))throw new Error("segments must be four or more");if(i[0]===0||i[1]===0||i[2]===0)return _2.create();let o=ve.scale(ve.create(),ve.normalize(ve.create(),s[0]),i[0]),a=ve.scale(ve.create(),ve.normalize(ve.create(),s[1]),i[1]),c=ve.scale(ve.create(),ve.normalize(ve.create(),s[2]),i[2]),l=Math.round(r/4),h,u=[],f=ve.create(),d=ve.create();for(let g=0;g<=r;g++){let x=v2*g/r,m=ve.add(ve.create(),ve.scale(f,o,S2(x)),ve.scale(d,a,M2(x)));if(g>0){let p,w;for(let M=0;M<=l;M++){let v=v2/4*M/l,P=S2(v),E=M2(v);if(M>0){let b=[],T;T=ve.subtract(ve.create(),ve.scale(f,h,p),ve.scale(d,c,w)),b.push(ve.add(T,T,t)),T=ve.subtract(ve.create(),ve.scale(f,m,p),ve.scale(d,c,w)),b.push(ve.add(T,T,t)),M<l&&(T=ve.subtract(ve.create(),ve.scale(f,m,P),ve.scale(d,c,E)),b.push(ve.add(T,T,t))),T=ve.subtract(ve.create(),ve.scale(f,h,P),ve.scale(d,c,E)),b.push(ve.add(T,T,t)),u.push(y2.create(b)),b=[],T=ve.add(ve.create(),ve.scale(f,h,p),ve.scale(d,c,w)),b.push(ve.add(ve.create(),t,T)),T=ve.add(T,ve.scale(f,m,p),ve.scale(d,c,w)),b.push(ve.add(ve.create(),t,T)),M<l&&(T=ve.add(T,ve.scale(f,m,P),ve.scale(d,c,E)),b.push(ve.add(ve.create(),t,T))),T=ve.add(T,ve.scale(f,h,P),ve.scale(d,c,E)),b.push(ve.add(ve.create(),t,T)),b.reverse(),u.push(y2.create(b))}p=P,w=E}}h=m}return _2.create(u)};b2.exports=Bk});var Uf=S((sK,A2)=>{var zk=Ie(),qk=We(),{isNumberArray:E2}=At(),kk=n=>{let e={points:[],faces:[],colors:void 0,orientation:"outward"},{points:t,faces:i,colors:r,orientation:s}=Object.assign({},e,n);if(!(Array.isArray(t)&&Array.isArray(i)))throw new Error("points and faces must be arrays");if(t.length<3)throw new Error("three or more points are required");if(i.length<1)throw new Error("one or more faces are required");if(r){if(!Array.isArray(r))throw new Error("colors must be an array");if(r.length!==i.length)throw new Error("faces and colors must have the same length")}t.forEach((a,c)=>{if(!E2(a,3))throw new Error(`point ${c} must be an array of X, Y, Z values`)}),i.forEach((a,c)=>{if(a.length<3)throw new Error(`face ${c} must contain 3 or more indexes`);if(!E2(a,a.length))throw new Error(`face ${c} must be an array of numbers`)}),s!=="outward"&&i.forEach(a=>a.reverse());let o=i.map((a,c)=>{let l=qk.create(a.map(h=>t[h]));return r&&r[c]&&(l.color=r[c]),l});return zk.create(o)};A2.exports=kk});var D2=S((oK,I2)=>{var T2=ot(),C2=xe(),P2=Ie(),Vk=Uf(),{isGTE:R2}=At(),Hk=n=>{let e={radius:1,frequency:6},{radius:t,frequency:i}=Object.assign({},e,n);if(!R2(t,0))throw new Error("radius must be positive");if(!R2(i,6))throw new Error("frequency must be six or more");if(t===0)return P2.create();i=Math.floor(i/6);let r=[[.850651,0,-.525731],[.850651,-0,.525731],[-.850651,-0,.525731],[-.850651,0,-.525731],[0,-.525731,.850651],[0,.525731,.850651],[0,.525731,-.850651],[0,-.525731,-.850651],[-.525731,-.850651,-0],[.525731,-.850651,-0],[.525731,.850651,0],[-.525731,.850651,0]],s=[[0,9,1],[1,10,0],[6,7,0],[10,6,0],[7,9,0],[5,1,4],[4,1,9],[5,10,1],[2,8,3],[3,11,2],[2,5,4],[4,8,2],[2,11,5],[3,7,6],[6,11,3],[8,7,3],[9,8,4],[11,10,5],[10,11,6],[8,9,7]],o=(f,d,g)=>{let x=f[0],m=f[1],p=f[2],w=g,M=[],v=[];for(let P=0;P<d;P++)for(let E=0;E<d-P;E++){let b=P/d,T=(P+1)/d,_=E/(d-P),y=(E+1)/(d-P),R=d-P-1?E/(d-P-1):1,D=[];D[0]=a(a(x,m,_),p,b),D[1]=a(a(x,m,y),p,b),D[2]=a(a(x,m,R),p,T);for(let N=0;N<3;N++){let U=C2.length(D[N]);for(let V=0;V<3;V++)D[N][V]/=U}if(M.push(D[0],D[1],D[2]),v.push([w,w+1,w+2]),w+=3,E<d-P-1){let N=d-P-1?(E+1)/(d-P-1):1;D[0]=a(a(x,m,y),p,b),D[1]=a(a(x,m,N),p,T),D[2]=a(a(x,m,R),p,T);for(let U=0;U<3;U++){let V=C2.length(D[U]);for(let L=0;L<3;L++)D[U][L]/=V}M.push(D[0],D[1],D[2]),v.push([w,w+1,w+2]),w+=3}}return{points:M,triangles:v,offset:w}},a=(f,d,g)=>{let x=1-g,m=[];for(let p=0;p<3;p++)m[p]=f[p]*x+d[p]*g;return m},c=[],l=[],h=0;for(let f=0;f<s.length;f++){let d=o([r[s[f][0]],r[s[f][1]],r[s[f][2]]],i,h);c=c.concat(d.points),l=l.concat(d.triangles),h=d.offset}let u=Vk({points:c,faces:l,orientation:"inward"});return t!==1&&(u=P2.transform(T2.fromScaling(T2.create(),[t,t,t]),u)),u};I2.exports=Hk});var N2=S((aK,L2)=>{var Gk=rt(),Wk=n=>{if(!Array.isArray(n))throw new Error("points must be an array");return Gk.fromPoints({},n)};L2.exports=Wk});var O2=S((cK,U2)=>{var ic=Re(),Xk=n=>{let e={points:[],paths:[],orientation:"counterclockwise"},{points:t,paths:i,orientation:r}=Object.assign({},e,n);if(!(Array.isArray(t)&&Array.isArray(i)))throw new Error("points and paths must be arrays");let s=t;Array.isArray(t[0])&&(Array.isArray(t[0][0])||(s=[t])),s.forEach((h,u)=>{if(!Array.isArray(h))throw new Error("list of points "+u+" must be an array");if(h.length<3)throw new Error("list of points "+u+" must contain three or more points");h.forEach((f,d)=>{if(!Array.isArray(f))throw new Error("list of points "+u+", point "+d+" must be an array");if(f.length<2)throw new Error("list of points "+u+", point "+d+" must contain by X and Y values")})});let o=i;if(i.length===0){let h=0;o=s.map(u=>u.map(f=>h++))}let a=[];s.forEach(h=>h.forEach(u=>a.push(u)));let c=[];o.forEach(h=>{let u=h.map(d=>a[d]),f=ic.fromPoints(u);c=c.concat(ic.toSides(f))});let l=ic.create(c);return r==="clockwise"&&(l=ic.reverse(l)),l};U2.exports=Xk});var rc=S((lK,z2)=>{var Ci=Ue(),F2=Re(),{isNumberArray:B2}=At(),Yk=n=>{let e={center:[0,0],size:[2,2]},{center:t,size:i}=Object.assign({},e,n);if(!B2(t,2))throw new Error("center must be an array of X and Y values");if(!B2(i,2))throw new Error("size must be an array of X and Y values");if(!i.every(a=>a>=0))throw new Error("size values must be positive");if(i[0]===0||i[1]===0)return F2.create();let r=[i[0]/2,i[1]/2],s=[r[0],-r[1]],o=[Ci.subtract(Ci.create(),t,r),Ci.add(Ci.create(),t,s),Ci.add(Ci.create(),t,r),Ci.subtract(Ci.create(),t,s)];return F2.fromPoints(o)};z2.exports=Yk});var Y2=S((hK,X2)=>{var{EPS:sc,TAU:io}=Xe(),Of=Ue(),wt=xe(),q2=Ie(),rs=We(),{sin:Zk,cos:$k}=Dt(),{isGTE:k2,isNumberArray:V2}=At(),Jk=nc(),H2=(n,e,t,i,r,s)=>{let o=io/4*r/i,a=$k(o),c=Zk(o),l=i-r,h=t*a,u=e[2]-(t-t*c);s||(u=t-t*c-e[2]),h=h>sc?h:0;let f=wt.add(wt.create(),n,[e[0]-t,e[1]-t,u]),d=wt.add(wt.create(),n,[t-e[0],e[1]-t,u]),g=wt.add(wt.create(),n,[t-e[0],t-e[1],u]),x=wt.add(wt.create(),n,[e[0]-t,t-e[1],u]),m=[],p=[],w=[],M=[];for(let v=0;v<=l;v++){let P=l>0?io/4*v/l:0,E=Of.fromAngleRadians(Of.create(),P);Of.scale(E,E,h);let b=wt.fromVec2(wt.create(),E);m.push(wt.add(wt.create(),f,b)),wt.rotateZ(b,b,[0,0,0],io/4),p.push(wt.add(wt.create(),d,b)),wt.rotateZ(b,b,[0,0,0],io/4),w.push(wt.add(wt.create(),g,b)),wt.rotateZ(b,b,[0,0,0],io/4),M.push(wt.add(wt.create(),x,b))}return s?[m,p,w,M]:(m.reverse(),p.reverse(),w.reverse(),M.reverse(),[M,w,p,m])},G2=(n,e)=>{let t=[];for(let i=0;i<n.length;i++){let r=n[i],s=e[i];for(let o=0;o<r.length-1;o++)t.push(rs.create([r[o],r[o+1],s[o]])),o<s.length-1&&t.push(rs.create([s[o],r[o+1],s[o+1]]))}return t},W2=(n,e)=>{let t=[];for(let i=0;i<n.length;i++){let r=n[i],s=e[i],o=r[r.length-1],a=s[s.length-1],c=(i+1)%n.length;r=n[c],s=e[c];let l=r[0],h=s[0];t.push(rs.create([o,l,h,a]))}return t},Kk=(n,e)=>{n=[n[3],n[2],n[1],n[0]],n=n.map(s=>s.slice().reverse());let t=[];n.forEach(s=>{s.forEach(o=>t.push(o))});let i=[];e.forEach(s=>{s.forEach(o=>i.push(o))});let r=[];for(let s=0;s<i.length;s++){let o=(s+1)%i.length;r.push(rs.create([t[s],t[o],i[o],i[s]]))}return r},jk=n=>{let e={center:[0,0,0],size:[2,2,2],roundRadius:.2,segments:32},{center:t,size:i,roundRadius:r,segments:s}=Object.assign({},e,n);if(!V2(t,3))throw new Error("center must be an array of X, Y and Z values");if(!V2(i,3))throw new Error("size must be an array of X, Y and Z values");if(!i.every(l=>l>=0))throw new Error("size values must be positive");if(!k2(r,0))throw new Error("roundRadius must be positive");if(!k2(s,4))throw new Error("segments must be four or more");if(i[0]===0||i[1]===0||i[2]===0)return q2.create();if(r===0)return Jk({center:t,size:i});if(i=i.map(l=>l/2),r>i[0]-sc||r>i[1]-sc||r>i[2]-sc)throw new Error("roundRadius must be smaller than the radius of all dimensions");s=Math.floor(s/4);let o=null,a=null,c=[];for(let l=0;l<=s;l++){let h=H2(t,i,r,s,l,!0),u=H2(t,i,r,s,l,!1);if(l===0&&(c=c.concat(Kk(u,h))),o&&(c=c.concat(G2(o,h),W2(o,h))),a&&(c=c.concat(G2(a,u),W2(a,u))),l===s){let f=h.map(d=>d[0]);c.push(rs.create(f)),f=u.map(d=>d[0]),c.push(rs.create(f))}o=h,a=u}return q2.create(c)};X2.exports=jk});var Q2=S((uK,j2)=>{var{EPS:Qk,TAU:Z2}=Xe(),ie=xe(),$2=Ie(),eV=We(),{sin:J2,cos:K2}=Dt(),{isGTE:oc,isNumberArray:tV}=At(),nV=Lf(),iV=n=>{let e={center:[0,0,0],height:2,radius:1,roundRadius:.2,segments:32},{center:t,height:i,radius:r,roundRadius:s,segments:o}=Object.assign({},e,n);if(!tV(t,3))throw new Error("center must be an array of X, Y and Z values");if(!oc(i,0))throw new Error("height must be positive");if(!oc(r,0))throw new Error("radius must be positive");if(!oc(s,0))throw new Error("roundRadius must be positive");if(s>r)throw new Error("roundRadius must be smaller than the radius");if(!oc(o,4))throw new Error("segments must be four or more");if(i===0||r===0)return $2.create();if(s===0)return nV({center:t,height:i,radius:r});let a=[0,0,-(i/2)],c=[0,0,i/2],l=ie.subtract(ie.create(),c,a),h=ie.length(l);if(2*s>h-Qk)throw new Error("height must be larger than twice roundRadius");let u;Math.abs(l[0])>Math.abs(l[1])?u=ie.fromValues(0,1,0):u=ie.fromValues(1,0,0);let f=ie.scale(ie.create(),ie.normalize(ie.create(),l),s),d=ie.scale(ie.create(),ie.normalize(ie.create(),ie.cross(ie.create(),f,u)),r),g=ie.scale(ie.create(),ie.normalize(ie.create(),ie.cross(ie.create(),d,f)),r);ie.add(a,a,f),ie.subtract(c,c,f);let x=Math.floor(.25*o),m=E=>{let b=E.map(T=>ie.add(T,T,t));return eV.create(b)},p=[],w=ie.create(),M=ie.create(),v;for(let E=0;E<=o;E++){let b=Z2*E/o,T=ie.add(ie.create(),ie.scale(w,d,K2(b)),ie.scale(M,g,J2(b)));if(E>0){let _=[];_.push(ie.add(ie.create(),a,T)),_.push(ie.add(ie.create(),a,v)),_.push(ie.add(ie.create(),c,v)),_.push(ie.add(ie.create(),c,T)),p.push(m(_));let y,R;for(let D=0;D<=x;D++){let N=Z2/4*D/x,U=K2(N),V=J2(N);if(D>0){_=[];let L;L=ie.add(ie.create(),a,ie.subtract(w,ie.scale(w,v,y),ie.scale(M,f,R))),_.push(L),L=ie.add(ie.create(),a,ie.subtract(w,ie.scale(w,T,y),ie.scale(M,f,R))),_.push(L),D<x&&(L=ie.add(ie.create(),a,ie.subtract(w,ie.scale(w,T,U),ie.scale(M,f,V))),_.push(L)),L=ie.add(ie.create(),a,ie.subtract(w,ie.scale(w,v,U),ie.scale(M,f,V))),_.push(L),p.push(m(_)),_=[],L=ie.add(ie.create(),ie.scale(w,v,y),ie.scale(M,f,R)),ie.add(L,L,c),_.push(L),L=ie.add(ie.create(),ie.scale(w,T,y),ie.scale(M,f,R)),ie.add(L,L,c),_.push(L),D<x&&(L=ie.add(ie.create(),ie.scale(w,T,U),ie.scale(M,f,V)),ie.add(L,L,c),_.push(L)),L=ie.add(ie.create(),ie.scale(w,v,U),ie.scale(M,f,V)),ie.add(L,L,c),_.push(L),_.reverse(),p.push(m(_))}y=U,R=V}}v=T}return $2.create(p)};j2.exports=iV});var sw=S((fK,rw)=>{var{EPS:ew,TAU:ac}=Xe(),xt=Ue(),tw=Re(),{isGTE:nw,isNumberArray:iw}=At(),rV=rc(),sV=n=>{let e={center:[0,0],size:[2,2],roundRadius:.2,segments:32},{center:t,size:i,roundRadius:r,segments:s}=Object.assign({},e,n);if(!iw(t,2))throw new Error("center must be an array of X and Y values");if(!iw(i,2))throw new Error("size must be an array of X and Y values");if(!i.every(x=>x>=0))throw new Error("size values must be positive");if(!nw(r,0))throw new Error("roundRadius must be positive");if(!nw(s,4))throw new Error("segments must be four or more");if(i[0]===0||i[1]===0)return tw.create();if(r===0)return rV({center:t,size:i});if(i=i.map(x=>x/2),r>i[0]-ew||r>i[1]-ew)throw new Error("roundRadius must be smaller than the radius of all dimensions");let o=Math.floor(s/4),a=xt.add(xt.create(),t,[i[0]-r,i[1]-r]),c=xt.add(xt.create(),t,[r-i[0],i[1]-r]),l=xt.add(xt.create(),t,[r-i[0],r-i[1]]),h=xt.add(xt.create(),t,[i[0]-r,r-i[1]]),u=[],f=[],d=[],g=[];for(let x=0;x<=o;x++){let m=ac/4*x/o,p=xt.fromAngleRadians(xt.create(),m);xt.scale(p,p,r),u.push(xt.add(xt.create(),a,p)),xt.rotate(p,p,xt.create(),ac/4),f.push(xt.add(xt.create(),c,p)),xt.rotate(p,p,xt.create(),ac/4),d.push(xt.add(xt.create(),l,p)),xt.rotate(p,p,xt.create(),ac/4),g.push(xt.add(xt.create(),h,p))}return tw.fromPoints(u.concat(f,d,g))};rw.exports=sV});var Ff=S((dK,ow)=>{var oV=Nf(),{isGTE:aV}=At(),cV=n=>{let e={center:[0,0,0],radius:1,segments:32,axes:[[1,0,0],[0,-1,0],[0,0,1]]},{center:t,radius:i,segments:r,axes:s}=Object.assign({},e,n);if(!aV(i,0))throw new Error("radius must be positive");return i=[i,i,i],oV({center:t,radius:i,segments:r,axes:s})};ow.exports=cV});var cw=S((pK,aw)=>{var lV=rc(),{isGTE:hV}=At(),uV=n=>{let e={center:[0,0],size:2},{center:t,size:i}=Object.assign({},e,n);if(!hV(i,0))throw new Error("size must be positive");return i=[i,i],lV({center:t,size:i})};aw.exports=uV});var fw=S((mK,uw)=>{var{TAU:hw}=Xe(),ro=Ue(),fV=Re(),{isGT:dV,isGTE:cc,isNumberArray:pV}=At(),mV=(n,e)=>n>0&&e>1&&e<n/2?Math.cos(Math.PI*e/n)/Math.cos(Math.PI*(e-1)/n):0,lw=(n,e,t,i)=>{let r=hw/n,s=[];for(let o=0;o<n;o++){let a=ro.fromAngleRadians(ro.create(),r*o+t);ro.scale(a,a,e),ro.add(a,i,a),s.push(a)}return s},gV=n=>{let e={center:[0,0],vertices:5,outerRadius:1,innerRadius:0,density:2,startAngle:0},{center:t,vertices:i,outerRadius:r,innerRadius:s,density:o,startAngle:a}=Object.assign({},e,n);if(!pV(t,2))throw new Error("center must be an array of X and Y values");if(!cc(i,2))throw new Error("vertices must be two or more");if(!dV(r,0))throw new Error("outerRadius must be greater than zero");if(!cc(s,0))throw new Error("innerRadius must be greater than zero");if(!cc(a,0))throw new Error("startAngle must be greater than zero");if(i=Math.floor(i),o=Math.floor(o),a=a%hw,s===0){if(!cc(o,2))throw new Error("density must be two or more");s=r*mV(i,o)}let c=ro.clone(t),l=lw(i,r,a,c),h=lw(i,s,a+Math.PI/i,c),u=[];for(let f=0;f<i;f++)u.push(l[f]),u.push(h[f]);return fV.fromPoints(u)};uw.exports=gV});var ss=S((gK,vw)=>{var xV=Ce(),dw=ot(),pw=Rn(),mw=Re(),gw=Ie(),xw=rt(),lc=(n,...e)=>{let t={origin:[0,0,0],normal:[0,0,1]},{origin:i,normal:r}=Object.assign({},t,n);if(e=xV(e),e.length===0)throw new Error("wrong number of arguments");let s=pw.fromNormalAndPoint(pw.create(),r,i);if(Number.isNaN(s[0]))throw new Error("the given origin and normal do not define a proper plane");let o=dw.mirrorByPlane(dw.create(),s),a=e.map(c=>xw.isA(c)?xw.transform(o,c):mw.isA(c)?mw.transform(o,c):gw.isA(c)?gw.transform(o,c):c);return a.length===1?a[0]:a},vV=(...n)=>lc({normal:[1,0,0]},n),_V=(...n)=>lc({normal:[0,1,0]},n),yV=(...n)=>lc({normal:[0,0,1]},n);vw.exports={mirror:lc,mirrorX:vV,mirrorY:_V,mirrorZ:yV}});var Bf=S((xK,yw)=>{var _w=Rn(),sr=xe(),MV=n=>{let e=n.edges;if(e.length<3)throw new Error("slices must have 3 or more edges to calculate a plane");let t=e.reduce((o,a)=>sr.add(sr.create(),o,a[0]),sr.create());sr.scale(t,t,1/e.length);let i,r=0;e.forEach(o=>{if(!sr.equals(o[0],o[1])){let a=sr.squaredDistance(t,o[0]);a>r&&(i=o,r=a)}});let s=e.find(o=>sr.equals(o[1],i[0]));return _w.fromPoints(_w.create(),s[0],i[0],i[1])};yw.exports=MV});var Pi=S((vK,Mw)=>{var SV=n=>(n||(n=[]),{edges:n});Mw.exports=SV});var bw=S((_K,ww)=>{var wV=Pi(),Sw=xe(),bV=(...n)=>{let e,t;return n.length===1?(e=wV(),t=n[0]):(e=n[0],t=n[1]),e.edges=t.edges.map(i=>[Sw.clone(i[0]),Sw.clone(i[1])]),e};ww.exports=bV});var Aw=S((yK,Ew)=>{var EV=xe(),AV=(n,e)=>{let t=n.edges,i=e.edges;return t.length!==i.length?!1:t.reduce((s,o,a)=>{let c=i[a],l=EV.squaredDistance(o[0],c[0]);return s&&l<Number.EPSILON},!0)};Ew.exports=AV});var Cw=S((MK,Tw)=>{var hc=xe(),TV=Pi(),CV=n=>{if(!Array.isArray(n))throw new Error("the given points must be an array");if(n.length<3)throw new Error("the given points must contain THREE or more points");let e=[],t=n[n.length-1];return n.forEach(i=>{i.length===2&&e.push([hc.fromVec2(hc.create(),t),hc.fromVec2(hc.create(),i)]),i.length===3&&e.push([t,i]),t=i}),TV(e)};Tw.exports=CV});var Rw=S((SK,Pw)=>{var uc=xe(),PV=Pi(),RV=n=>{if(!Array.isArray(n))throw new Error("the given sides must be an array");let e=[];return n.forEach(t=>{e.push([uc.fromVec2(uc.create(),t[0]),uc.fromVec2(uc.create(),t[1])])}),PV(e)};Pw.exports=RV});var Dw=S((wK,Iw)=>{var IV=n=>!!(n&&typeof n=="object"&&"edges"in n&&Array.isArray(n.edges));Iw.exports=IV});var Nw=S((bK,Lw)=>{var DV=Pi(),LV=(...n)=>{let e,t;return n.length===1?(e=DV(),t=n[0]):(e=n[0],t=n[1]),e.edges=t.edges.map(i=>[i[1],i[0]]),e};Lw.exports=LV});var Ow=S((EK,Uw)=>{var NV=n=>n.edges;Uw.exports=NV});var Bw=S((AK,Fw)=>{var UV=(n,e)=>{let t,i,r,s,o,a=1;do{i=n,n=null;let c=null;for(o=0;i;){o++,r=i;let l=0;for(t=0;t<a&&(l++,r=r.nextZ,!!r);t++);let h=a;for(;l>0||h>0&&r;)l!==0&&(h===0||!r||e(i)<=e(r))?(s=i,i=i.nextZ,l--):(s=r,r=r.nextZ,h--),c?c.nextZ=s:n=s,s.prevZ=c,c=s;i=r}c.nextZ=null,a*=2}while(o>1);return n};Fw.exports=UV});var zf=S((TK,zw)=>{var OV=Bw(),fc=class{constructor(e,t,i){this.i=e,this.x=t,this.y=i,this.prev=null,this.next=null,this.z=null,this.prevZ=null,this.nextZ=null,this.steiner=!1}},FV=(n,e,t,i)=>{let r=new fc(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r},BV=n=>{n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)};zw.exports={Node:fc,insertNode:FV,removeNode:BV,sortLinked:OV}});var dc=S((CK,qw)=>{var zV=(n,e,t,i,r,s,o,a)=>(r-o)*(e-a)-(n-o)*(s-a)>=0&&(n-o)*(i-a)-(t-o)*(e-a)>=0&&(t-o)*(s-a)-(r-o)*(i-a)>=0,qV=(n,e,t)=>(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y);qw.exports={area:qV,pointInTriangle:zV}});var qf=S((PK,Ww)=>{var{Node:kw,insertNode:Vw,removeNode:mc}=zf(),{area:Qt}=dc(),kV=(n,e,t,i,r)=>{let s;if(r===YV(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Vw(o,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Vw(o,n[o],n[o+1],s);return s&&gc(s,s.next)&&(mc(s),s=s.next),s},Hw=(n,e)=>{if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(gc(t,t.next)||Qt(t.prev,t,t.next)===0)){if(mc(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e},VV=(n,e,t)=>{let i=n;do{let r=i.prev,s=i.next.next;!gc(r,s)&&Gw(r,i,i.next,s)&&so(r,s)&&so(s,r)&&(e.push(r.i/t),e.push(i.i/t),e.push(s.i/t),mc(i),mc(i.next),i=n=s),i=i.next}while(i!==n);return Hw(i)},HV=(n,e)=>{let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Gw(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1},so=(n,e)=>Qt(n.prev,n,n.next)<0?Qt(n,e,n.next)>=0&&Qt(n,n.prev,e)>=0:Qt(n,e,n.prev)<0||Qt(n,n.next,e)<0,GV=(n,e)=>{let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i},WV=(n,e)=>{let t=new kw(n.i,n.x,n.y),i=new kw(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i},XV=(n,e)=>n.next.i!==e.i&&n.prev.i!==e.i&&!HV(n,e)&&(so(n,e)&&so(e,n)&&GV(n,e)&&(Qt(n.prev,n,e.prev)||Qt(n,e.prev,e))||gc(n,e)&&Qt(n.prev,n,n.next)>0&&Qt(e.prev,e,e.next)>0),Gw=(n,e,t,i)=>{let r=Math.sign(Qt(n,e,t)),s=Math.sign(Qt(n,e,i)),o=Math.sign(Qt(t,i,n)),a=Math.sign(Qt(t,i,e));return!!(r!==s&&o!==a||r===0&&pc(n,t,e)||s===0&&pc(n,i,e)||o===0&&pc(t,n,i)||a===0&&pc(t,e,i))},pc=(n,e,t)=>e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y),YV=(n,e,t,i)=>{let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r},gc=(n,e)=>n.x===e.x&&n.y===e.y;Ww.exports={cureLocalIntersections:VV,filterPoints:Hw,isValidDiagonal:XV,linkedPolygon:kV,locallyInside:so,splitPolygon:WV}});var Zw=S((RK,Yw)=>{var{filterPoints:kf,linkedPolygon:ZV,locallyInside:$V,splitPolygon:JV}=qf(),{area:Xw,pointInTriangle:KV}=dc(),jV=(n,e,t,i)=>{let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,c=s<o-1?e[s+1]*i:n.length,l=ZV(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(n8(l))}r.sort((s,o)=>s.x-o.x);for(let s=0;s<r.length;s++)t=QV(r[s],t),t=kf(t,t.next);return t},QV=(n,e)=>{let t=e8(n,e);if(!t)return e;let i=JV(t,n),r=kf(t,t.next);return kf(i,i.next),e===t?r:e},e8=(n,e)=>{let t=e,i=n.x,r=n.y,s=-1/0,o;do{if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>s){if(s=u,u===i){if(r===t.y)return t;if(r===t.next.y)return t.next}o=t.x<t.next.x?t:t.next}}t=t.next}while(t!==e);if(!o)return null;if(i===s)return o;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&KV(r<l?i:s,r,c,l,r<l?s:i,r,t.x,t.y)){let u=Math.abs(r-t.y)/(i-t.x);$V(t,n)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&t8(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o},t8=(n,e)=>Xw(n.prev,n,e.prev)<0&&Xw(e.next,n,n.next)<0,n8=n=>{let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t};Yw.exports=jV});var Jw=S((IK,$w)=>{var i8=Zw(),{removeNode:r8,sortLinked:s8}=zf(),{cureLocalIntersections:o8,filterPoints:xc,isValidDiagonal:a8,linkedPolygon:c8,splitPolygon:l8}=qf(),{area:or,pointInTriangle:oo}=dc(),h8=(n,e,t=2)=>{let i=e&&e.length,r=i?e[0]*t:n.length,s=c8(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l,h,u;if(i&&(s=i8(n,e,s,t)),n.length>80*t){a=l=n[0],c=h=n[1];for(let f=t;f<r;f+=t){let d=n[f],g=n[f+1];d<a&&(a=d),g<c&&(c=g),d>l&&(l=d),g>h&&(h=g)}u=Math.max(l-a,h-c),u=u!==0?1/u:0}return ao(s,o,t,a,c,u),o},ao=(n,e,t,i,r,s,o)=>{if(!n)return;!o&&s&&p8(n,i,r,s);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,s?f8(n,i,r,s):u8(n)){e.push(c.i/t),e.push(n.i/t),e.push(l.i/t),r8(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=o8(xc(n),e,t),ao(n,e,t,i,r,s,2)):o===2&&d8(n,e,t,i,r,s):ao(xc(n),e,t,i,r,s,1);break}}},u8=n=>{let e=n.prev,t=n,i=n.next;if(or(e,t,i)>=0)return!1;let r=n.next.next;for(;r!==n.prev;){if(oo(e.x,e.y,t.x,t.y,i.x,i.y,r.x,r.y)&&or(r.prev,r,r.next)>=0)return!1;r=r.next}return!0},f8=(n,e,t,i)=>{let r=n.prev,s=n,o=n.next;if(or(r,s,o)>=0)return!1;let a=r.x<s.x?r.x<o.x?r.x:o.x:s.x<o.x?s.x:o.x,c=r.y<s.y?r.y<o.y?r.y:o.y:s.y<o.y?s.y:o.y,l=r.x>s.x?r.x>o.x?r.x:o.x:s.x>o.x?s.x:o.x,h=r.y>s.y?r.y>o.y?r.y:o.y:s.y>o.y?s.y:o.y,u=Vf(a,c,e,t,i),f=Vf(l,h,e,t,i),d=n.prevZ,g=n.nextZ;for(;d&&d.z>=u&&g&&g.z<=f;){if(d!==n.prev&&d!==n.next&&oo(r.x,r.y,s.x,s.y,o.x,o.y,d.x,d.y)&&or(d.prev,d,d.next)>=0||(d=d.prevZ,g!==n.prev&&g!==n.next&&oo(r.x,r.y,s.x,s.y,o.x,o.y,g.x,g.y)&&or(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;d&&d.z>=u;){if(d!==n.prev&&d!==n.next&&oo(r.x,r.y,s.x,s.y,o.x,o.y,d.x,d.y)&&or(d.prev,d,d.next)>=0)return!1;d=d.prevZ}for(;g&&g.z<=f;){if(g!==n.prev&&g!==n.next&&oo(r.x,r.y,s.x,s.y,o.x,o.y,g.x,g.y)&&or(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0},d8=(n,e,t,i,r,s)=>{let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&a8(o,a)){let c=l8(o,a);o=xc(o,o.next),c=xc(c,c.next),ao(o,e,t,i,r,s),ao(c,e,t,i,r,s);return}a=a.next}o=o.next}while(o!==n)},p8=(n,e,t,i)=>{let r=n;do r.z===null&&(r.z=Vf(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,s8(r,s=>s.z)},Vf=(n,e,t,i,r)=>(n=32767*(n-t)*r,e=32767*(e-i)*r,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1);$w.exports=h8});var jw=S((DK,Kw)=>{var{area:m8}=Kr(),{toOutlines:g8}=Re(),{arePointsInside:x8}=Xa(),v8=n=>{let e=g8(n),t=[],i=[];e.forEach((o,a)=>{let c=m8(o);c<0?i.push(a):c>0&&t.push(a)});let r=[],s=[];return t.forEach((o,a)=>{let c=e[o];r[a]=[],i.forEach((l,h)=>{let u=e[l];x8([u[0]],{vertices:c})&&(r[a].push(l),s[h]||(s[h]=[]),s[h].push(a))})}),i.forEach((o,a)=>{if(s[a]&&s[a].length>1){let c=_8(s[a],l=>r[l].length);s[a].forEach((l,h)=>{h!==c&&(r[l]=r[l].filter(u=>u!==o))})}}),r.map((o,a)=>({solid:e[t[a]],holes:o.map(c=>e[c])}))},_8=(n,e)=>{let t,i;return n.forEach((r,s)=>{let o=e(r);(i===void 0||o<i)&&(t=s,i=o)}),t};Kw.exports=v8});var tb=S((LK,eb)=>{var y8=Re(),Qw=Rn(),M8=Ue(),Nt=xe(),S8=Bf(),w8=jw(),Hf=class{constructor(e){this.plane=S8(e);let t=Nt.orthogonal(Nt.create(),this.plane),i=Nt.cross(Nt.create(),this.plane,t);this.v=Nt.normalize(i,i),this.u=Nt.cross(Nt.create(),this.v,this.plane),this.basisMap=new Map;let r=e.edges.map(o=>o.map(a=>this.to2D(a))),s=y8.create(r);this.roots=w8(s)}to2D(e){let t=M8.fromValues(Nt.dot(e,this.u),Nt.dot(e,this.v));return this.basisMap.set(t,e),t}to3D(e){let t=this.basisMap.get(e);if(t)return t;{console.log("Warning: point not in original slice");let i=Nt.scale(Nt.create(),this.u,e[0]),r=Nt.scale(Nt.create(),this.v,e[1]),s=Nt.scale(Nt.create(),Qw,Qw[3]),o=Nt.add(i,i,s);return Nt.add(r,r,o)}}};eb.exports=Hf});var ib=S((NK,nb)=>{var b8=We(),E8=Jw(),A8=tb(),T8=n=>{let e=new A8(n),t=[];return e.roots.forEach(({solid:i,holes:r})=>{let s=i.length,o=[];r.forEach((u,f)=>{o.push(s),s+=u.length});let a=[i,...r].flat(),c=a.flat(),l=u=>e.to3D(a[u]),h=E8(c,o);for(let u=0;u<h.length;u+=3){let f=h.slice(u,u+3).map(l);t.push(b8.fromPointsAndPlane(f,e.plane))}}),t};nb.exports=T8});var ob=S((UK,sb)=>{var rb=xe(),C8=n=>n.reduce((e,t)=>e+=`[${rb.toString(t[0])}, ${rb.toString(t[1])}], `,""),P8=n=>`[${C8(n.edges)}]`;sb.exports=P8});var cb=S((OK,ab)=>{var vc=xe(),R8=Pi(),I8=(n,e)=>{let t=e.edges.map(i=>[vc.transform(vc.create(),i[0],n),vc.transform(vc.create(),i[1],n)]);return R8(t)};ab.exports=I8});var ar=S((FK,lb)=>{lb.exports={calculatePlane:Bf(),clone:bw(),create:Pi(),equals:Aw(),fromPoints:Cw(),fromSides:Rw(),isA:Dw(),reverse:Nw(),toEdges:Ow(),toPolygons:ib(),toString:ob(),transform:cb()}});var fb=S((BK,ub)=>{var hb=xe(),D8=Pi(),L8=n=>{if(!n.edges)return n;let e=n.edges,t=new Map,i=new Map;e=e.filter(o=>!hb.equals(o[0],o[1])),e.forEach(o=>{let a=o[0].toString(),c=o[1].toString();t.set(a,o[0]),t.set(c,o[1]),i.set(a,(i.get(a)||0)+1),i.set(c,(i.get(c)||0)-1)});let r=[],s=[];return i.forEach((o,a)=>{o<0&&r.push(a),o>0&&s.push(a)}),r.forEach(o=>{let a=t.get(o),c=1/0,l;s.forEach(h=>{let u=t.get(h),f=hb.distance(a,u);f<c&&(c=f,l=u)}),console.warn(`slice.repair: repairing vertex gap ${a} to ${l} distance ${c}`),e=e.map(h=>h[0].toString()===o?[l,h[1]]:h[1].toString()===o?[h[0],l]:h)}),D8(e)};ub.exports=L8});var vb=S((zK,xb)=>{var{EPS:db}=Xe(),os=xe(),_c=We(),pb=ar(),Gf=(n,e)=>n===e?n:n<e?Gf(e,n):e===1?1:e===0?n:Gf(e,n%e),N8=(n,e)=>n*e/Gf(n,e),mb=(n,e)=>{let t=n/e.length;if(t===1)return e;let i=os.fromValues(t,t,t),r=[];return e.forEach(s=>{let o=os.subtract(os.create(),s[1],s[0]);os.divide(o,o,i);let a=s[0];for(let c=1;c<=t;++c){let l=os.add(os.create(),a,o);r.push([a,l]),a=l}}),r},gb=db*db/2*Math.sin(Math.PI/3),U8=(n,e)=>{let t=pb.toEdges(n),i=pb.toEdges(e);if(t.length!==i.length){let s=N8(t.length,i.length);s!==t.length&&(t=mb(s,t)),s!==i.length&&(i=mb(s,i))}let r=[];return t.forEach((s,o)=>{let a=i[o],c=_c.create([s[0],s[1],a[1]]),l=_c.measureArea(c);Number.isFinite(l)&&l>gb&&r.push(c);let h=_c.create([s[0],a[1],a[0]]),u=_c.measureArea(h);Number.isFinite(u)&&u>gb&&r.push(h)}),r};xb.exports=U8});var co=S((qK,Sb)=>{var _b=ot(),yb=Re(),O8=Ie(),Wf=We(),Ri=ar(),F8=fb(),Mb=vb(),B8=(n,e,t)=>{let i=null;return yb.isA(t)&&(i=Ri.fromSides(yb.toSides(t))),Wf.isA(t)&&(i=Ri.fromPoints(Wf.toPoints(t))),n===0||n===1?Ri.transform(_b.fromTranslation(_b.create(),[0,0,n]),i):null},z8=(n,e)=>{let t={numberOfSlices:2,capStart:!0,capEnd:!0,close:!1,repair:!0,callback:B8},{numberOfSlices:i,capStart:r,capEnd:s,close:o,repair:a,callback:c}=Object.assign({},t,n);if(i<2)throw new Error("numberOfSlices must be 2 or more");a&&(e=F8(e));let l=i-1,h=null,u=null,f=null,d=[];for(let g=0;g<i;g++){let x=c(g/l,g,e);if(x){if(!Ri.isA(x))throw new Error("the callback function must return slice objects");if(Ri.toEdges(x).length===0)throw new Error("the callback function must return slices with one or more edges");f&&(d=d.concat(Mb(f,x))),g===0&&(h=x),g===i-1&&(u=x),f=x}}if(s){let g=Ri.toPolygons(u);d=d.concat(g)}if(r){let g=Ri.toPolygons(h).map(Wf.invert);d=d.concat(g)}return!r&&!s&&o&&!Ri.equals(u,h)&&(d=d.concat(Mb(u,h))),O8.create(d)};Sb.exports=z8});var Yf=S((kK,wb)=>{var{TAU:cn}=Xe(),lo=ot(),{mirrorX:q8}=ss(),yc=Re(),Xf=ar(),k8=co(),V8=(n,e)=>{let t={segments:12,startAngle:0,angle:cn,overflow:"cap"},{segments:i,startAngle:r,angle:s,overflow:o}=Object.assign({},t,n);if(i<3)throw new Error("segments must be greater then 3");r=Math.abs(r)>cn?r%cn:r,s=Math.abs(s)>cn?s%cn:s;let a=r+s;if(a=Math.abs(a)>cn?a%cn:a,a<r){let w=r;r=a,a=w}let c=a-r;if(c<=0&&(c=cn),Math.abs(c)<cn){let w=cn/i;i=Math.floor(Math.abs(c)/w),Math.abs(c)>i*w&&i++}let l=yc.toSides(e);if(l.length===0)throw new Error("the given geometry cannot be empty");let h=l.filter(w=>w[0][0]<0),u=l.filter(w=>w[0][0]>=0);h.length>0&&u.length>0&&o==="cap"&&(h.length>u.length?(l=l.map(w=>{let M=w[0],v=w[1];return M=[Math.min(M[0],0),M[1]],v=[Math.min(v[0],0),v[1]],[M,v]}),e=yc.create(l),e=q8(e)):u.length>=h.length&&(l=l.map(w=>{let M=w[0],v=w[1];return M=[Math.max(M[0],0),M[1]],v=[Math.max(v[0],0),v[1]],[M,v]}),e=yc.create(l)));let d=c/i,g=Math.abs(c)<cn,x=Xf.fromSides(yc.toSides(e));Xf.reverse(x,x);let m=lo.create(),p=(w,M,v)=>{let P=d*M+r;return c===cn&&M===i&&(P=r),lo.multiply(m,lo.fromZRotation(m,P),lo.fromXRotation(lo.create(),cn/4)),Xf.transform(m,v)};return n={numberOfSlices:i+1,capStart:g,capEnd:g,close:!g,callback:p},k8(n,x)};wb.exports=V8});var as=S((VK,Cb)=>{var H8=Ce(),bb=ot(),Eb=Re(),Ab=Ie(),Tb=rt(),Mc=(n,...e)=>{if(!Array.isArray(n))throw new Error("angles must be an array");if(e=H8(e),e.length===0)throw new Error("wrong number of arguments");for(n=n.slice();n.length<3;)n.push(0);let t=n[2],i=n[1],r=n[0],s=bb.fromTaitBryanRotation(bb.create(),t,i,r),o=e.map(a=>Tb.isA(a)?Tb.transform(s,a):Eb.isA(a)?Eb.transform(s,a):Ab.isA(a)?Ab.transform(s,a):a);return o.length===1?o[0]:o},G8=(n,...e)=>Mc([n,0,0],e),W8=(n,...e)=>Mc([0,n,0],e),X8=(n,...e)=>Mc([0,0,n],e);Cb.exports={rotate:Mc,rotateX:G8,rotateY:W8,rotateZ:X8}});var Ii=S((HK,Lb)=>{var Y8=Ce(),Pb=ot(),Rb=Re(),Ib=Ie(),Db=rt(),Sc=(n,...e)=>{if(!Array.isArray(n))throw new Error("offset must be an array");if(e=Y8(e),e.length===0)throw new Error("wrong number of arguments");for(n=n.slice();n.length<3;)n.push(0);let t=Pb.fromTranslation(Pb.create(),n),i=e.map(r=>Db.isA(r)?Db.transform(t,r):Rb.isA(r)?Rb.transform(t,r):Ib.isA(r)?Ib.transform(t,r):r);return i.length===1?i[0]:i},Z8=(n,...e)=>Sc([n,0,0],e),$8=(n,...e)=>Sc([0,n,0],e),J8=(n,...e)=>Sc([0,0,n],e);Lb.exports={translate:Sc,translateX:Z8,translateY:$8,translateZ:J8}});var Ub=S((GK,Nb)=>{var{TAU:K8}=Xe(),j8=Yf(),{rotate:Q8}=as(),{translate:e6}=Ii(),t6=Pf(),{isGT:Zf,isGTE:$f}=At(),n6=n=>{let e={innerRadius:1,innerSegments:32,outerRadius:4,outerSegments:32,innerRotation:0,startAngle:0,outerRotation:K8},{innerRadius:t,innerSegments:i,outerRadius:r,outerSegments:s,innerRotation:o,startAngle:a,outerRotation:c}=Object.assign({},e,n);if(!Zf(t,0))throw new Error("innerRadius must be greater than zero");if(!$f(i,3))throw new Error("innerSegments must be three or more");if(!Zf(r,0))throw new Error("outerRadius must be greater than zero");if(!$f(s,3))throw new Error("outerSegments must be three or more");if(!$f(a,0))throw new Error("startAngle must be positive");if(!Zf(c,0))throw new Error("outerRotation must be greater than zero");if(t>=r)throw new Error("inner circle is too large to rotate about the outer circle");let l=t6({radius:t,segments:i});return o!==0&&(l=Q8([0,0,o],l)),l=e6([r,0],l),j8({startAngle:a,angle:c,segments:s},l)};Nb.exports=n6});var Fb=S((WK,Ob)=>{var{NEPS:cs}=Xe(),ho=Ue(),i6=Re(),{isNumberArray:r6}=At(),Jf=(n,e,t)=>Math.acos((n*n+e*e-t*t)/(2*n*e)),s6=(n,e,t)=>e>cs?Math.sqrt(n*n+t*t-2*n*t*Math.cos(e)):Math.sqrt((n-t)*(n-t)+n*t*e*e*(1-e*e/12)),o6=n=>{if(Math.abs(n[0]+n[1]+n[2]-Math.PI)>cs)throw new Error("AAA triangles require angles that sum to PI");let t=n[0],i=n[1],r=Math.PI-t-i,s=1,o=s/Math.sin(r)*Math.sin(t),a=s/Math.sin(r)*Math.sin(i);return ls(t,i,r,o,a,s)},a6=n=>{let e=n[0],t=n[1],i=Math.PI+cs-e-t;if(i<cs)throw new Error("AAS triangles require angles that sum to PI");let r=n[2],s=r/Math.sin(e)*Math.sin(t),o=r/Math.sin(e)*Math.sin(i);return ls(e,t,i,r,s,o)},c6=n=>{let e=n[0],t=n[2],i=Math.PI+cs-e-t;if(i<cs)throw new Error("ASA triangles require angles that sum to PI");let r=n[1],s=r/Math.sin(i)*Math.sin(e),o=r/Math.sin(i)*Math.sin(t);return ls(e,t,i,s,o,r)},l6=n=>{let e=n[0],t=n[1],i=n[2],r=s6(e,t,i),s=Jf(r,e,i),o=Math.PI-s-t;return ls(s,t,o,i,r,e)},h6=n=>{let e=n[0],t=n[1],i=n[2],r=Math.asin(t*Math.sin(i)/e),s=Math.PI-r-i,o=e/Math.sin(i)*Math.sin(s);return ls(r,s,i,t,o,e)},u6=n=>{let e=n[1],t=n[2],i=n[0];if(e+t<=i||t+i<=e||i+e<=t)throw new Error("SSS triangle is incorrect, as the longest side is longer than the sum of the other sides");let r=Jf(t,i,e),s=Jf(i,e,t),o=Math.PI-r-s;return ls(r,s,o,e,t,i)},ls=(n,e,t,i,r,s)=>{let o=ho.fromValues(0,0),a=ho.fromValues(s,0),c=ho.fromValues(i,0);return ho.add(c,ho.rotate(c,c,[0,0],Math.PI-e),a),i6.fromPoints([o,a,c])},f6=n=>{let e={type:"SSS",values:[1,1,1]},{type:t,values:i}=Object.assign({},e,n);if(typeof t!="string")throw new Error("triangle type must be a string");if(t=t.toUpperCase(),!((t[0]==="A"||t[0]==="S")&&(t[1]==="A"||t[1]==="S")&&(t[2]==="A"||t[2]==="S")))throw new Error("triangle type must contain three letters; A or S");if(!r6(i,3))throw new Error("triangle values must contain three values");if(!i.every(r=>r>0))throw new Error("triangle values must be greater than zero");switch(t){case"AAA":return o6(i);case"AAS":return a6(i);case"ASA":return c6(i);case"SAS":return l6(i);case"SSA":return h6(i);case"SSS":return u6(i);default:throw new Error("invalid triangle type, try again")}};Ob.exports=f6});var zb=S((XK,Bb)=>{Bb.exports={arc:r2(),circle:Pf(),cube:p2(),cuboid:nc(),cylinder:Lf(),cylinderElliptic:Df(),ellipse:Cf(),ellipsoid:Nf(),geodesicSphere:D2(),line:N2(),polygon:O2(),polyhedron:Uf(),rectangle:rc(),roundedCuboid:Y2(),roundedCylinder:Q2(),roundedRectangle:sw(),sphere:Ff(),square:cw(),star:fw(),torus:Ub(),triangle:Fb()}});var kb=S((YK,qb)=>{qb.exports={height:14,32:[16],33:[10,5,21,5,7,void 0,5,2,4,1,5,0,6,1,5,2],34:[16,4,21,4,14,void 0,12,21,12,14],35:[21,11,25,4,-7,void 0,17,25,10,-7,void 0,4,12,18,12,void 0,3,6,17,6],36:[20,8,25,8,-4,void 0,12,25,12,-4,void 0,17,18,15,20,12,21,8,21,5,20,3,18,3,16,4,14,5,13,7,12,13,10,15,9,16,8,17,6,17,3,15,1,12,0,8,0,5,1,3,3],37:[24,21,21,3,0,void 0,8,21,10,19,10,17,9,15,7,14,5,14,3,16,3,18,4,20,6,21,8,21,10,20,13,19,16,19,19,20,21,21,void 0,17,7,15,6,14,4,14,2,16,0,18,0,20,1,21,3,21,5,19,7,17,7],38:[26,23,12,23,13,22,14,21,14,20,13,19,11,17,6,15,3,13,1,11,0,7,0,5,1,4,2,3,4,3,6,4,8,5,9,12,13,13,14,14,16,14,18,13,20,11,21,9,20,8,18,8,16,9,13,11,10,16,3,18,1,20,0,22,0,23,1,23,2],39:[10,5,19,4,20,5,21,6,20,6,18,5,16,4,15],40:[14,11,25,9,23,7,20,5,16,4,11,4,7,5,2,7,-2,9,-5,11,-7],41:[14,3,25,5,23,7,20,9,16,10,11,10,7,9,2,7,-2,5,-5,3,-7],42:[16,8,21,8,9,void 0,3,18,13,12,void 0,13,18,3,12],43:[26,13,18,13,0,void 0,4,9,22,9],44:[10,6,1,5,0,4,1,5,2,6,1,6,-1,5,-3,4,-4],45:[26,4,9,22,9],46:[10,5,2,4,1,5,0,6,1,5,2],47:[22,20,25,2,-7],48:[20,9,21,6,20,4,17,3,12,3,9,4,4,6,1,9,0,11,0,14,1,16,4,17,9,17,12,16,17,14,20,11,21,9,21],49:[20,6,17,8,18,11,21,11,0],50:[20,4,16,4,17,5,19,6,20,8,21,12,21,14,20,15,19,16,17,16,15,15,13,13,10,3,0,17,0],51:[20,5,21,16,21,10,13,13,13,15,12,16,11,17,8,17,6,16,3,14,1,11,0,8,0,5,1,4,2,3,4],52:[20,13,21,3,7,18,7,void 0,13,21,13,0],53:[20,15,21,5,21,4,12,5,13,8,14,11,14,14,13,16,11,17,8,17,6,16,3,14,1,11,0,8,0,5,1,4,2,3,4],54:[20,16,18,15,20,12,21,10,21,7,20,5,17,4,12,4,7,5,3,7,1,10,0,11,0,14,1,16,3,17,6,17,7,16,10,14,12,11,13,10,13,7,12,5,10,4,7],55:[20,17,21,7,0,void 0,3,21,17,21],56:[20,8,21,5,20,4,18,4,16,5,14,7,13,11,12,14,11,16,9,17,7,17,4,16,2,15,1,12,0,8,0,5,1,4,2,3,4,3,7,4,9,6,11,9,12,13,13,15,14,16,16,16,18,15,20,12,21,8,21],57:[20,16,14,15,11,13,9,10,8,9,8,6,9,4,11,3,14,3,15,4,18,6,20,9,21,10,21,13,20,15,18,16,14,16,9,15,4,13,1,10,0,8,0,5,1,4,3],58:[10,5,14,4,13,5,12,6,13,5,14,void 0,5,2,4,1,5,0,6,1,5,2],59:[10,5,14,4,13,5,12,6,13,5,14,void 0,6,1,5,0,4,1,5,2,6,1,6,-1,5,-3,4,-4],60:[24,20,18,4,9,20,0],61:[26,4,12,22,12,void 0,4,6,22,6],62:[24,4,18,20,9,4,0],63:[18,3,16,3,17,4,19,5,20,7,21,11,21,13,20,14,19,15,17,15,15,14,13,13,12,9,10,9,7,void 0,9,2,8,1,9,0,10,1,9,2],64:[27,18,13,17,15,15,16,12,16,10,15,9,14,8,11,8,8,9,6,11,5,14,5,16,6,17,8,void 0,12,16,10,14,9,11,9,8,10,6,11,5,void 0,18,16,17,8,17,6,19,5,21,5,23,7,24,10,24,12,23,15,22,17,20,19,18,20,15,21,12,21,9,20,7,19,5,17,4,15,3,12,3,9,4,6,5,4,7,2,9,1,12,0,15,0,18,1,20,2,21,3,void 0,19,16,18,8,18,6,19,5],65:[18,9,21,1,0,void 0,9,21,17,0,void 0,4,7,14,7],66:[21,4,21,4,0,void 0,4,21,13,21,16,20,17,19,18,17,18,15,17,13,16,12,13,11,void 0,4,11,13,11,16,10,17,9,18,7,18,4,17,2,16,1,13,0,4,0],67:[21,18,16,17,18,15,20,13,21,9,21,7,20,5,18,4,16,3,13,3,8,4,5,5,3,7,1,9,0,13,0,15,1,17,3,18,5],68:[21,4,21,4,0,void 0,4,21,11,21,14,20,16,18,17,16,18,13,18,8,17,5,16,3,14,1,11,0,4,0],69:[19,4,21,4,0,void 0,4,21,17,21,void 0,4,11,12,11,void 0,4,0,17,0],70:[18,4,21,4,0,void 0,4,21,17,21,void 0,4,11,12,11],71:[21,18,16,17,18,15,20,13,21,9,21,7,20,5,18,4,16,3,13,3,8,4,5,5,3,7,1,9,0,13,0,15,1,17,3,18,5,18,8,void 0,13,8,18,8],72:[22,4,21,4,0,void 0,18,21,18,0,void 0,4,11,18,11],73:[8,4,21,4,0],74:[16,12,21,12,5,11,2,10,1,8,0,6,0,4,1,3,2,2,5,2,7],75:[21,4,21,4,0,void 0,18,21,4,7,void 0,9,12,18,0],76:[17,4,21,4,0,void 0,4,0,16,0],77:[24,4,21,4,0,void 0,4,21,12,0,void 0,20,21,12,0,void 0,20,21,20,0],78:[22,4,21,4,0,void 0,4,21,18,0,void 0,18,21,18,0],79:[22,9,21,7,20,5,18,4,16,3,13,3,8,4,5,5,3,7,1,9,0,13,0,15,1,17,3,18,5,19,8,19,13,18,16,17,18,15,20,13,21,9,21],80:[21,4,21,4,0,void 0,4,21,13,21,16,20,17,19,18,17,18,14,17,12,16,11,13,10,4,10],81:[22,9,21,7,20,5,18,4,16,3,13,3,8,4,5,5,3,7,1,9,0,13,0,15,1,17,3,18,5,19,8,19,13,18,16,17,18,15,20,13,21,9,21,void 0,12,4,18,-2],82:[21,4,21,4,0,void 0,4,21,13,21,16,20,17,19,18,17,18,15,17,13,16,12,13,11,4,11,void 0,11,11,18,0],83:[20,17,18,15,20,12,21,8,21,5,20,3,18,3,16,4,14,5,13,7,12,13,10,15,9,16,8,17,6,17,3,15,1,12,0,8,0,5,1,3,3],84:[16,8,21,8,0,void 0,1,21,15,21],85:[22,4,21,4,6,5,3,7,1,10,0,12,0,15,1,17,3,18,6,18,21],86:[18,1,21,9,0,void 0,17,21,9,0],87:[24,2,21,7,0,void 0,12,21,7,0,void 0,12,21,17,0,void 0,22,21,17,0],88:[20,3,21,17,0,void 0,17,21,3,0],89:[18,1,21,9,11,9,0,void 0,17,21,9,11],90:[20,17,21,3,0,void 0,3,21,17,21,void 0,3,0,17,0],91:[14,4,25,4,-7,void 0,5,25,5,-7,void 0,4,25,11,25,void 0,4,-7,11,-7],92:[14,0,21,14,-3],93:[14,9,25,9,-7,void 0,10,25,10,-7,void 0,3,25,10,25,void 0,3,-7,10,-7],94:[16,6,15,8,18,10,15,void 0,3,12,8,17,13,12,void 0,8,17,8,0],95:[16,0,-2,16,-2],96:[10,6,21,5,20,4,18,4,16,5,15,6,16,5,17],97:[19,15,14,15,0,void 0,15,11,13,13,11,14,8,14,6,13,4,11,3,8,3,6,4,3,6,1,8,0,11,0,13,1,15,3],98:[19,4,21,4,0,void 0,4,11,6,13,8,14,11,14,13,13,15,11,16,8,16,6,15,3,13,1,11,0,8,0,6,1,4,3],99:[18,15,11,13,13,11,14,8,14,6,13,4,11,3,8,3,6,4,3,6,1,8,0,11,0,13,1,15,3],100:[19,15,21,15,0,void 0,15,11,13,13,11,14,8,14,6,13,4,11,3,8,3,6,4,3,6,1,8,0,11,0,13,1,15,3],101:[18,3,8,15,8,15,10,14,12,13,13,11,14,8,14,6,13,4,11,3,8,3,6,4,3,6,1,8,0,11,0,13,1,15,3],102:[12,10,21,8,21,6,20,5,17,5,0,void 0,2,14,9,14],103:[19,15,14,15,-2,14,-5,13,-6,11,-7,8,-7,6,-6,void 0,15,11,13,13,11,14,8,14,6,13,4,11,3,8,3,6,4,3,6,1,8,0,11,0,13,1,15,3],104:[19,4,21,4,0,void 0,4,10,7,13,9,14,12,14,14,13,15,10,15,0],105:[8,3,21,4,20,5,21,4,22,3,21,void 0,4,14,4,0],106:[10,5,21,6,20,7,21,6,22,5,21,void 0,6,14,6,-3,5,-6,3,-7,1,-7],107:[17,4,21,4,0,void 0,14,14,4,4,void 0,8,8,15,0],108:[8,4,21,4,0],109:[30,4,14,4,0,void 0,4,10,7,13,9,14,12,14,14,13,15,10,15,0,void 0,15,10,18,13,20,14,23,14,25,13,26,10,26,0],110:[19,4,14,4,0,void 0,4,10,7,13,9,14,12,14,14,13,15,10,15,0],111:[19,8,14,6,13,4,11,3,8,3,6,4,3,6,1,8,0,11,0,13,1,15,3,16,6,16,8,15,11,13,13,11,14,8,14],112:[19,4,14,4,-7,void 0,4,11,6,13,8,14,11,14,13,13,15,11,16,8,16,6,15,3,13,1,11,0,8,0,6,1,4,3],113:[19,15,14,15,-7,void 0,15,11,13,13,11,14,8,14,6,13,4,11,3,8,3,6,4,3,6,1,8,0,11,0,13,1,15,3],114:[13,4,14,4,0,void 0,4,8,5,11,7,13,9,14,12,14],115:[17,14,11,13,13,10,14,7,14,4,13,3,11,4,9,6,8,11,7,13,6,14,4,14,3,13,1,10,0,7,0,4,1,3,3],116:[12,5,21,5,4,6,1,8,0,10,0,void 0,2,14,9,14],117:[19,4,14,4,4,5,1,7,0,10,0,12,1,15,4,void 0,15,14,15,0],118:[16,2,14,8,0,void 0,14,14,8,0],119:[22,3,14,7,0,void 0,11,14,7,0,void 0,11,14,15,0,void 0,19,14,15,0],120:[17,3,14,14,0,void 0,14,14,3,0],121:[16,2,14,8,0,void 0,14,14,8,0,6,-4,4,-6,2,-7,1,-7],122:[17,14,14,3,0,void 0,3,14,14,14,void 0,3,0,14,0],123:[14,9,25,7,24,6,23,5,21,5,19,6,17,7,16,8,14,8,12,6,10,void 0,7,24,6,22,6,20,7,18,8,17,9,15,9,13,8,11,4,9,8,7,9,5,9,3,8,1,7,0,6,-2,6,-4,7,-6,void 0,6,8,8,6,8,4,7,2,6,1,5,-1,5,-3,6,-5,7,-6,9,-7],124:[8,4,25,4,-7],125:[14,5,25,7,24,8,23,9,21,9,19,8,17,7,16,6,14,6,12,8,10,void 0,7,24,8,22,8,20,7,18,6,17,5,15,5,13,6,11,10,9,6,7,5,5,5,3,6,1,7,0,8,-2,8,-4,7,-6,void 0,8,8,6,6,6,4,7,2,8,1,9,-1,9,-3,8,-5,7,-6,5,-7],126:[24,3,6,3,8,4,11,6,12,8,12,10,11,14,8,16,7,18,7,20,8,21,10,void 0,3,8,4,10,6,11,8,11,10,10,14,7,16,6,18,6,20,7,21,10,21,12]}});var Kf=S((ZK,Vb)=>{var d6=kb(),p6={xOffset:0,yOffset:0,input:"?",align:"left",font:d6,height:14,lineSpacing:2.142857142857143,letterSpacing:1,extrudeOffset:0},m6=(n,e)=>{!e&&typeof n=="string"&&(n={input:n}),n=n||{};let t=Object.assign({},p6,n);return t.input=e||t.input,t};Vb.exports=m6});var jf=S(($K,Hb)=>{var g6=Kf(),x6=(n,e)=>{let{xOffset:t,yOffset:i,input:r,font:s,height:o,extrudeOffset:a}=g6(n,e),c=r.charCodeAt(0);(!c||!s[c])&&(c=63);let l=[].concat(s[c]),h=(o-a)/s.height,u=a/2,f=l.shift()*h,d=[],g=[];for(let x=0,m=l.length;x<m;x+=2){let p=h*l[x]+t,w=h*l[x+1]+i+u;if(l[x]!==void 0){g.push([p,w]);continue}d.push(g),g=[],x--}return g.length&&d.push(g),{width:f,height:o,segments:d}};Hb.exports=x6});var Xb=S((JK,Wb)=>{var v6=jf(),_6=Kf(),Gb=(n,e)=>{let{x:t,y:i}=Object.assign({x:0,y:0},n||{}),r=e.segments,s=null,o=null;for(let a=0,c=r.length;a<c;a++){s=r[a];for(let l=0,h=s.length;l<h;l++)o=s[l],s[l]=[o[0]+t,o[1]+i]}return e},y6=(n,e)=>{let{xOffset:t,yOffset:i,input:r,font:s,height:o,align:a,extrudeOffset:c,lineSpacing:l,letterSpacing:h}=_6(n,e),[u,f]=[t,i],d,g,x,m,p,w,M={width:0,segments:[]},v=[],P=[],E=0,b=u,T=()=>{v.push(M),E=Math.max(E,M.width),M={width:0,segments:[]}};for(d=0,g=r.length;d<g;d++){if(x=r[d],m=v6({xOffset:u,yOffset:f,font:s,height:o,extrudeOffset:c},x),x===`
`){u=b,f-=m.height*l,T();continue}p=m.width*h,M.width+=p,u+=p,x!==" "&&(M.segments=M.segments.concat(m.segments))}for(M.segments.length&&T(),d=0,g=v.length;d<g;d++)M=v[d],E>M.width&&(w=E-M.width,a==="right"?M=Gb({x:w},M):a==="center"&&(M=Gb({x:w/2},M))),P=P.concat(M.segments);return P};Wb.exports=y6});var Zb=S((KK,Yb)=>{Yb.exports={vectorChar:jf(),vectorText:Xb()}});var hs=S((jK,$b)=>{var M6=Re(),S6=Ie(),w6=rt(),b6=n=>{let e;for(let t of n){let i=0;if(M6.isA(t)&&(i=1),S6.isA(t)&&(i=2),w6.isA(t)&&(i=3),e&&i!==e)return!1;e=i}return!0};$b.exports=b6});var Kb=S((QK,Jb)=>{var E6=n=>n*.017453292519943295;Jb.exports=E6});var Qf=S((ej,jb)=>{var A6=(n,e)=>n-e;jb.exports=A6});var eE=S((tj,Qb)=>{var T6=(n,e,t)=>{let i=0,r=n.length;for(;r>i;){let s=Math.floor((i+r)/2),o=n[s];t(e,o)>0?i=s+1:r=s}n.splice(i,0,e)};Qb.exports=T6});var iE=S((nj,nE)=>{var{TAU:tE}=Xe(),C6=(n,e,t)=>{let i=e>0?n*tE/e:0,r=t>0?tE/t:0;return Math.ceil(Math.max(i,r,4))};nE.exports=C6});var sE=S((ij,rE)=>{var P6=n=>n*57.29577951308232;rE.exports=P6});var ed=S((rj,oE)=>{oE.exports={areAllShapesTheSameType:hs(),degToRad:Kb(),flatten:Ce(),fnNumberSort:Qf(),insertSorted:eE(),radiusToSegments:iE(),radToDeg:sE()}});var wc=S((sj,cE)=>{var aE=Ue(),R6=Re(),I6=(n,e)=>{if(e.vertices.length<4)return null;let t=[],i=e.vertices.filter((o,a)=>o[2]>0?(t.push(a),!0):!1);if(i.length!==2)throw new Error("Assertion failed: fromFakePolygon: not enough points found");let r=i.map(o=>{let a=Math.round(o[0]/n)*n+0,c=Math.round(o[1]/n)*n+0;return aE.fromValues(a,c)});if(aE.equals(r[0],r[1]))return null;let s=t[1]-t[0];if(s===1||s===3)s===1&&r.reverse();else throw new Error("Assertion failed: fromFakePolygon: unknown index ordering");return r},D6=(n,e)=>{let t=e.map(i=>I6(n,i)).filter(i=>i!==null);return R6.create(t)};cE.exports=D6});var bc=S((oj,lE)=>{var Di=xe(),L6=Re(),N6=Ie(),U6=We(),O6=(n,e,t)=>{let i=[Di.fromVec2(Di.create(),t[0],n),Di.fromVec2(Di.create(),t[1],n),Di.fromVec2(Di.create(),t[1],e),Di.fromVec2(Di.create(),t[0],e)];return U6.create(i)},F6=(n,e)=>{let i=L6.toSides(e).map(s=>O6(n.z0,n.z1,s));return N6.create(i)};lE.exports=F6});var dE=S((aj,fE)=>{var hE=ot(),B6=Ue(),Tt=xe(),uE=function(n,e){arguments.length<2&&(e=Tt.orthogonal(Tt.create(),n)),this.v=Tt.normalize(Tt.create(),Tt.cross(Tt.create(),n,e)),this.u=Tt.cross(Tt.create(),this.v,n),this.plane=n,this.planeorigin=Tt.scale(Tt.create(),n,n[3])};uE.prototype={getProjectionMatrix:function(){return hE.fromValues(this.u[0],this.v[0],this.plane[0],0,this.u[1],this.v[1],this.plane[1],0,this.u[2],this.v[2],this.plane[2],0,0,0,-this.plane[3],1)},getInverseProjectionMatrix:function(){let n=Tt.scale(Tt.create(),this.plane,this.plane[3]);return hE.fromValues(this.u[0],this.u[1],this.u[2],0,this.v[0],this.v[1],this.v[2],0,this.plane[0],this.plane[1],this.plane[2],0,n[0],n[1],n[2],1)},to2D:function(n){return B6.fromValues(Tt.dot(n,this.u),Tt.dot(n,this.v))},to3D:function(n){let e=Tt.scale(Tt.create(),this.u,n[0]),t=Tt.scale(Tt.create(),this.v,n[1]),i=Tt.add(e,e,this.planeorigin);return Tt.add(t,t,i)}};fE.exports=uE});var gE=S((cj,mE)=>{var{EPS:ci}=Xe(),Li=Ka(),In=Ue(),z6=dE(),us=df(),{insertSorted:q6,fnNumberSort:k6}=ed(),pE=We(),V6=n=>{if(n.length<2)return n;let e=[],t=n.length,i=pE.plane(n[0]),r=new z6(i),s=[],o=[],a=new Map,c=new Map,l=new Map,h=10/ci;for(let g=0;g<t;g++){let x=n[g],m=[],p=x.vertices.length,w=-1;if(p>0){let M,v;for(let P=0;P<p;P++){let E=r.to2D(x.vertices[P]),b=Math.floor(E[1]*h),T;l.has(b)?T=l.get(b):l.has(b+1)?T=l.get(b+1):l.has(b-1)?T=l.get(b-1):(T=E[1],l.set(b,E[1])),E=In.fromValues(E[0],T),m.push(E);let _=E[1];(P===0||_<M)&&(M=_,w=P),(P===0||_>v)&&(v=_);let y=c.get(_);y||(y={},c.set(_,y)),y[g]=!0}if(M>=v)m=[],p=0,w=-1;else{let P=a.get(M);P||(P=[],a.set(M,P)),P.push(g)}}m.reverse(),w=p-w-1,s.push(m),o.push(w)}let u=[];c.forEach((g,x)=>u.push(x)),u.sort(k6);let f=[],d=[];for(let g=0;g<u.length;g++){let x=[],m=u[g],p=c.get(m);for(let M=0;M<f.length;++M){let v=f[M],P=v.polygonindex;if(p[P]){let E=s[P],b=E.length,T=v.leftvertexindex,_=v.rightvertexindex;for(;;){let R=T+1;if(R>=b&&(R=0),E[R][1]!==m)break;T=R}let y=_-1;if(y<0&&(y=b-1),E[y][1]===m&&(_=y),T!==v.leftvertexindex&&T===_)f.splice(M,1),--M;else{v.leftvertexindex=T,v.rightvertexindex=_,v.topleft=E[T],v.topright=E[_];let R=T+1;R>=b&&(R=0),v.bottomleft=E[R];let D=_-1;D<0&&(D=b-1),v.bottomright=E[D]}}}let w;if(g>=u.length-1)f=[],w=null;else{w=Number(u[g+1]);let M=.5*(m+w),v=a.get(m);for(let P in v){let E=v[P],b=s[E],T=b.length,_=o[E],y=_;for(;;){let V=y+1;if(V>=T&&(V=0),b[V][1]!==m||V===_)break;y=V}let R=_;for(;;){let V=R-1;if(V<0&&(V=T-1),b[V][1]!==m||V===y)break;R=V}let D=y+1;D>=T&&(D=0);let N=R-1;N<0&&(N=T-1);let U={polygonindex:E,leftvertexindex:y,rightvertexindex:R,topleft:b[y],topright:b[R],bottomleft:b[D],bottomright:b[N]};q6(f,U,(V,L)=>{let Z=us(V.topleft,V.bottomleft,M),k=us(L.topleft,L.bottomleft,M);return Z>k?1:Z<k?-1:0})}}for(let M in f){let v=f[M],P=us(v.topleft,v.bottomleft,m),E=In.fromValues(P,m);P=us(v.topright,v.bottomright,m);let b=In.fromValues(P,m);P=us(v.topleft,v.bottomleft,w);let T=In.fromValues(P,w);P=us(v.topright,v.bottomright,w);let _=In.fromValues(P,w),y={topleft:E,topright:b,bottomleft:T,bottomright:_,leftline:Li.fromPoints(Li.create(),E,T),rightline:Li.fromPoints(Li.create(),_,b)};if(x.length>0){let R=x[x.length-1],D=In.distance(y.topleft,R.topright),N=In.distance(y.bottomleft,R.bottomright);D<ci&&N<ci&&(y.topleft=R.topleft,y.leftline=R.leftline,y.bottomleft=R.bottomleft,x.splice(x.length-1,1))}x.push(y)}if(g>0){let M=new Set,v=new Set;for(let P=0;P<x.length;P++){let E=x[P];for(let b=0;b<d.length;b++)if(!v.has(b)){let T=d[b];if(In.distance(T.bottomleft,E.topleft)<ci&&In.distance(T.bottomright,E.topright)<ci){v.add(b);let _=Li.direction(E.leftline),y=Li.direction(T.leftline),R=_[0]-y[0],D=Li.direction(E.rightline),N=Li.direction(T.rightline),U=D[0]-N[0],V=Math.abs(R)<ci,L=Math.abs(U)<ci,Z=V||R>=0,k=L||U>=0;Z&&k&&(E.outpolygon=T.outpolygon,E.leftlinecontinues=V,E.rightlinecontinues=L,M.add(b));break}}}for(let P=0;P<d.length;P++)if(!M.has(P)){let E=d[P];E.outpolygon.rightpoints.push(E.bottomright),In.distance(E.bottomright,E.bottomleft)>ci&&E.outpolygon.leftpoints.push(E.bottomleft),E.outpolygon.leftpoints.reverse();let T=E.outpolygon.rightpoints.concat(E.outpolygon.leftpoints).map(y=>r.to3D(y)),_=pE.fromPointsAndPlane(T,i);_.vertices.length&&e.push(_)}}for(let M=0;M<x.length;M++){let v=x[M];v.outpolygon?(v.leftlinecontinues||v.outpolygon.leftpoints.push(v.topleft),v.rightlinecontinues||v.outpolygon.rightpoints.push(v.topright)):(v.outpolygon={leftpoints:[],rightpoints:[]},v.outpolygon.leftpoints.push(v.topleft),In.distance(v.topleft,v.topright)>ci&&v.outpolygon.rightpoints.push(v.topright))}d=x}return e};mE.exports=V6});var fs=S((lj,vE)=>{var xE=Ie(),H6=We(),{NEPS:G6}=Xe(),W6=gE(),X6=n=>{if(n.isRetesselated)return n;let e=xE.toPolygons(n).map((s,o)=>({vertices:s.vertices,plane:H6.plane(s),index:o})),t=Y6(e),i=[];t.forEach(s=>{if(Array.isArray(s)){let o=W6(s);i.push(...o)}else i.push(s)});let r=xE.create(i);return r.isRetesselated=!0,r},Y6=n=>{let e=[n],t=[];for(let r=3;r>=0;r--){let s=[],o=r===3?15e-9:G6;e.forEach(a=>{a.sort(Z6(r,o));let c=0;for(let l=1;l<a.length;l++)a[l].plane[r]-a[c].plane[r]>o&&(l-c===1?t.push(a[c]):s.push(a.slice(c,l)),c=l);a.length-c===1?t.push(a[c]):s.push(a.slice(c))}),e=s}let i=[];return e.forEach(r=>{r[0]&&(i[r[0].index]=r)}),t.forEach(r=>{i[r.index]=r}),i},Z6=(n,e)=>(t,i)=>t.plane[n]-i.plane[n]>e?1:i.plane[n]-t.plane[n]>e?-1:0;vE.exports=X6});var Ec=S((hj,yE)=>{var{EPS:ds}=Xe(),_E=Ei(),$6=(n,e)=>{if(n.polygons.length===0||e.polygons.length===0)return!1;let t=_E(n),i=t[0],r=t[1],s=_E(e),o=s[0],a=s[1];return!(o[0]-r[0]>ds||i[0]-a[0]>ds||o[1]-r[1]>ds||i[1]-a[1]>ds||o[2]-r[2]>ds||i[2]-a[2]>ds)};yE.exports=$6});var wE=S((uj,SE)=>{var ME=Rn(),J6=We(),td=class n{constructor(e){this.plane=null,this.front=null,this.back=null,this.polygontreenodes=[],this.parent=e}invert(){let e=[this],t;for(let i=0;i<e.length;i++){t=e[i],t.plane&&(t.plane=ME.flip(ME.create(),t.plane)),t.front&&e.push(t.front),t.back&&e.push(t.back);let r=t.front;t.front=t.back,t.back=r}}clipPolygons(e,t){let i={node:this,polygontreenodes:e},r,s=[];do{if(r=i.node,e=i.polygontreenodes,r.plane){let o=r.plane,a=[],c=[],l=t?a:c,h=e.length;for(let f=0;f<h;f++){let d=e[f];d.isRemoved()||d.splitByPlane(o,l,a,c,a)}r.front&&c.length>0&&s.push({node:r.front,polygontreenodes:c});let u=a.length;if(r.back&&u>0)s.push({node:r.back,polygontreenodes:a});else for(let f=0;f<u;f++)a[f].remove()}i=s.pop()}while(i!==void 0)}clipTo(e,t){let i=this,r=[];do i.polygontreenodes.length>0&&e.rootnode.clipPolygons(i.polygontreenodes,t),i.front&&r.push(i.front),i.back&&r.push(i.back),i=r.pop();while(i!==void 0)}addPolygonTreeNodes(e){let t={node:this,polygontreenodes:e},i=[];do{let r=t.node,s=t.polygontreenodes;if(s.length===0){t=i.pop();continue}if(!r.plane){let l=0;l=Math.floor(s.length/2);let h=s[l].getPolygon();r.plane=J6.plane(h)}let o=[],a=[],c=s.length;for(let l=0;l<c;++l)s[l].splitByPlane(r.plane,r.polygontreenodes,a,o,a);o.length>0&&(r.front||(r.front=new n(r)),c===o.length&&a.length===0?r.front.polygontreenodes=o:i.push({node:r.front,polygontreenodes:o})),a.length>0&&(r.back||(r.back=new n(r)),c===a.length&&o.length===0?r.back.polygontreenodes=a:i.push({node:r.back,polygontreenodes:a})),t=i.pop()}while(t!==void 0)}};SE.exports=td});var EE=S((fj,bE)=>{var ps=xe(),K6=(n,e,t)=>{let i=ps.subtract(ps.create(),t,e),r=(n[3]-ps.dot(n,e))/ps.dot(n,i);return Number.isNaN(r)&&(r=0),r>1&&(r=1),r<0&&(r=0),ps.scale(i,i,r),ps.add(i,e,i),i};bE.exports=K6});var TE=S((dj,AE)=>{var{EPS:Ac}=Xe(),j6=Rn(),Tc=xe(),nd=We(),Q6=EE(),eH=(n,e)=>{let t={type:null,front:null,back:null},i=e.vertices,r=i.length,s=nd.plane(e);if(j6.equals(s,n))t.type=0;else{let o=!1,a=!1,c=[],l=-Ac;for(let h=0;h<r;h++){let u=Tc.dot(n,i[h])-n[3],f=u<l;c.push(f),u>Ac&&(o=!0),u<l&&(a=!0)}if(!o&&!a){let h=Tc.dot(n,s);t.type=h>=0?0:1}else if(!a)t.type=2;else if(!o)t.type=3;else{t.type=4;let h=[],u=[],f=c[0];for(let g=0;g<r;g++){let x=i[g],m=g+1;m>=r&&(m=0);let p=c[m];if(f===p)f?u.push(x):h.push(x);else{let w=i[m],M=Q6(n,x,w);f?(u.push(x),u.push(M),h.push(M)):(h.push(x),h.push(M),u.push(M))}f=p}let d=Ac*Ac;if(u.length>=3){let g=u[u.length-1];for(let x=0;x<u.length;x++){let m=u[x];Tc.squaredDistance(m,g)<d&&(u.splice(x,1),x--),g=m}}if(h.length>=3){let g=h[h.length-1];for(let x=0;x<h.length;x++){let m=h[x];Tc.squaredDistance(m,g)<d&&(h.splice(x,1),x--),g=m}}h.length>=3&&(t.front=nd.fromPointsAndPlane(h,s)),u.length>=3&&(t.back=nd.fromPointsAndPlane(u,s))}}return t};AE.exports=eH});var RE=S((pj,PE)=>{var{EPS:tH}=Xe(),nH=xe(),CE=We(),iH=TE(),id=class n{constructor(e,t){this.parent=e,this.children=[],this.polygon=t,this.removed=!1}addPolygons(e){if(!this.isRootNode())throw new Error("Assertion failed");let t=this;e.forEach(i=>{t.addChild(i)})}remove(){if(!this.removed){this.removed=!0,this.polygon=null;let e=this.parent.children,t=e.indexOf(this);if(t<0)throw new Error("Assertion failed");e.splice(t,1),this.parent.recursivelyInvalidatePolygon()}}isRemoved(){return this.removed}isRootNode(){return!this.parent}invert(){if(!this.isRootNode())throw new Error("Assertion failed");this.invertSub()}getPolygon(){if(!this.polygon)throw new Error("Assertion failed");return this.polygon}getPolygons(e){let t=[this],i=[t],r,s,o,a;for(r=0;r<i.length;++r)for(t=i[r],s=0,o=t.length;s<o;s++)a=t[s],a.polygon?e.push(a.polygon):a.children.length>0&&i.push(a.children)}splitByPlane(e,t,i,r,s){if(this.children.length){let o=[this.children],a,c,l,h,u;for(a=0;a<o.length;a++)for(u=o[a],c=0,l=u.length;c<l;c++)h=u[c],h.children.length>0?o.push(h.children):h._splitByPlane(e,t,i,r,s)}else this._splitByPlane(e,t,i,r,s)}_splitByPlane(e,t,i,r,s){let o=this.polygon;if(o){let a=CE.measureBoundingSphere(o),c=a[3]+tH,l=a,h=nH.dot(e,l)-e[3];if(h>c)r.push(this);else if(h<-c)s.push(this);else{let u=iH(e,o);switch(u.type){case 0:t.push(this);break;case 1:i.push(this);break;case 2:r.push(this);break;case 3:s.push(this);break;case 4:if(u.front){let f=this.addChild(u.front);r.push(f)}if(u.back){let f=this.addChild(u.back);s.push(f)}break}}}}addChild(e){let t=new n(this,e);return this.children.push(t),t}invertSub(){let e=[this],t=[e],i,r,s,o;for(i=0;i<t.length;i++)for(e=t[i],r=0,s=e.length;r<s;r++)o=e[r],o.polygon&&(o.polygon=CE.invert(o.polygon)),o.children.length>0&&t.push(o.children)}recursivelyInvalidatePolygon(){this.polygon=null,this.parent&&this.parent.recursivelyInvalidatePolygon()}clear(){let e=[this],t=[e];for(let i=0;i<t.length;++i){e=t[i];let r=e.length;for(let s=0;s<r;s++){let o=e[s];o.polygon&&(o.polygon=null),o.parent&&(o.parent=null),o.children.length>0&&t.push(o.children),o.children=[]}}}toString(){let e="",t=[this],i=[t],r,s,o,a;for(r=0;r<i.length;++r){t=i[r];let c=" ".repeat(r);for(s=0,o=t.length;s<o;s++)a=t[s],e+=`${c}PolygonTreeNode (${a.isRootNode()}): ${a.children.length}`,a.polygon?e+=`
 ${c}polygon: ${a.polygon.vertices}
`:e+=`
`,a.children.length>0&&i.push(a.children)}return e}};PE.exports=id});var DE=S((mj,IE)=>{var rH=wE(),sH=RE(),rd=class{constructor(e){this.polygonTree=new sH,this.rootnode=new rH(null),e&&this.addPolygons(e)}invert(){this.polygonTree.invert(),this.rootnode.invert()}clipTo(e,t=!1){this.rootnode.clipTo(e,t)}allPolygons(){let e=[];return this.polygonTree.getPolygons(e),e}addPolygons(e){let t=new Array(e.length);for(let i=0;i<e.length;i++)t[i]=this.polygonTree.addChild(e[i]);this.rootnode.addPolygonTreeNodes(t)}clear(){this.polygonTree.clear()}toString(){return"Tree: "+this.polygonTree.toString("")}};IE.exports=rd});var Cc=S((gj,LE)=>{LE.exports={Tree:DE()}});var OE=S((xj,UE)=>{var Pc=Ie(),oH=Ec(),{Tree:NE}=Cc(),aH=(n,e)=>{if(!oH(n,e))return Pc.create();let t=new NE(Pc.toPolygons(n)),i=new NE(Pc.toPolygons(e));t.invert(),i.clipTo(t),i.invert(),t.clipTo(i),i.clipTo(t),t.addPolygons(i.allPolygons()),t.invert();let r=t.allPolygons();return Pc.create(r)};UE.exports=aH});var sd=S((vj,FE)=>{var cH=Ce(),lH=fs(),hH=OE(),uH=(...n)=>{n=cH(n);let e=n.shift();return n.forEach(t=>{e=hH(e,t)}),e=lH(e),e};FE.exports=uH});var zE=S((_j,BE)=>{var fH=Ce(),dH=Ie(),pH=oi(),mH=wc(),gH=bc(),xH=sd(),vH=(...n)=>{n=fH(n);let e=n.map(r=>gH({z0:-1,z1:1},r)),t=xH(e),i=pH(t);return mH(i,dH.toPolygons(t))};BE.exports=vH});var kE=S((yj,qE)=>{var _H=Ce(),yH=hs(),MH=Re(),SH=Ie(),wH=zE(),bH=sd(),EH=(...n)=>{if(n=_H(n),n.length===0)throw new Error("wrong number of arguments");if(!yH(n))throw new Error("only intersect of the types are supported");let e=n[0];return MH.isA(e)?wH(n):SH.isA(e)?bH(n):e};qE.exports=EH});var GE=S((Mj,HE)=>{var od=xe(),AH=oi(),VE=Ie(),TH=n=>n.sort((e,t)=>e-t).filter((e,t,i)=>!t||e!==i[t-1]),CH=(n,e,t)=>{let i=`${e}`,r=n.get(i);r===void 0?n.set(i,[t]):r.push(t)},PH=(n,e)=>{let t=`${e}`;return n.get(t)},RH=n=>{let e=AH(n),t=VE.toPolygons(n),i=t.length,r=new Map,s=od.create();t.forEach((h,u)=>{h.vertices.forEach(f=>{CH(r,od.snap(s,f,e),u)})});let o=t.map(h=>{let u=[];return h.vertices.forEach(f=>{u=u.concat(PH(r,od.snap(s,f,e)))}),{e:1,d:TH(u)}});r.clear();let a=0,c=o.length;for(let h=0;h<c;h++){let u=o[h];if(u.e>0){let f=new Array(i);f[h]=!0;do a=0,f.forEach((d,g)=>{let x=o[g];if(x.e>0){x.e=-1;for(let m=0;m<x.d.length;m++)f[x.d[m]]=!0;a++}});while(a>0);u.indexes=f}}let l=[];for(let h=0;h<c;h++)if(o[h].indexes){let u=[];o[h].indexes.forEach((f,d)=>u.push(t[d])),l.push(VE.create(u))}return l};HE.exports=RH});var XE=S((Sj,WE)=>{var IH=Ce(),DH=Ie(),LH=GE(),NH=(...n)=>{if(n=IH(n),n.length===0)throw new Error("wrong number of arguments");let e=n.map(t=>DH.isA(t)?LH(t):t);return e.length===1?e[0]:e};WE.exports=NH});var $E=S((wj,ZE)=>{var Rc=Ie(),UH=Ec(),{Tree:YE}=Cc(),OH=(n,e)=>{if(!UH(n,e))return Rc.clone(n);let t=new YE(Rc.toPolygons(n)),i=new YE(Rc.toPolygons(e));t.invert(),t.clipTo(i),i.clipTo(t,!0),t.addPolygons(i.allPolygons()),t.invert();let r=t.allPolygons();return Rc.create(r)};ZE.exports=OH});var ad=S((bj,JE)=>{var FH=Ce(),BH=fs(),zH=$E(),qH=(...n)=>{n=FH(n);let e=n.shift();return n.forEach(t=>{e=zH(e,t)}),e=BH(e),e};JE.exports=qH});var jE=S((Ej,KE)=>{var kH=Ce(),VH=Ie(),HH=oi(),GH=wc(),WH=bc(),XH=ad(),YH=(...n)=>{n=kH(n);let e=n.map(r=>WH({z0:-1,z1:1},r)),t=XH(e),i=HH(t);return GH(i,VH.toPolygons(t))};KE.exports=YH});var eA=S((Aj,QE)=>{var ZH=Ce(),$H=hs(),JH=Re(),KH=Ie(),jH=jE(),QH=ad(),eG=(...n)=>{if(n=ZH(n),n.length===0)throw new Error("wrong number of arguments");if(!$H(n))throw new Error("only subtract of the types are supported");let e=n[0];return JH.isA(e)?jH(n):KH.isA(e)?QH(n):e};QE.exports=eG});var cd=S((Tj,nA)=>{var ms=Ie(),tG=Ec(),{Tree:tA}=Cc(),nG=(n,e)=>{if(!tG(n,e))return iG(n,e);let t=new tA(ms.toPolygons(n)),i=new tA(ms.toPolygons(e));t.clipTo(i,!1),i.clipTo(t),i.invert(),i.clipTo(t),i.invert();let r=t.allPolygons().concat(i.allPolygons());return ms.create(r)},iG=(n,e)=>{let t=ms.toPolygons(n);return t=t.concat(ms.toPolygons(e)),ms.create(t)};nA.exports=nG});var ld=S((Cj,iA)=>{var rG=Ce(),sG=fs(),oG=cd(),aG=(...n)=>{n=rG(n);let e;for(e=1;e<n.length;e+=2)n.push(oG(n[e-1],n[e]));let t=n[e-1];return t=sG(t),t};iA.exports=aG});var hd=S((Pj,rA)=>{var cG=Ce(),lG=Ie(),hG=oi(),uG=wc(),fG=bc(),dG=ld(),pG=(...n)=>{n=cG(n);let e=n.map(r=>fG({z0:-1,z1:1},r)),t=dG(e),i=hG(t);return uG(i,lG.toPolygons(t))};rA.exports=pG});var Ic=S((Rj,sA)=>{var mG=Ce(),gG=hs(),xG=Re(),vG=Ie(),_G=hd(),yG=ld(),MG=(...n)=>{if(n=mG(n),n.length===0)throw new Error("wrong number of arguments");if(!gG(n))throw new Error("only unions of the same type are supported");let e=n[0];return xG.isA(e)?_G(n):vG.isA(e)?yG(n):e};sA.exports=MG});var aA=S((Ij,oA)=>{oA.exports={intersect:kE(),scission:XE(),subtract:eA(),union:Ic()}});var fo=S((Dj,lA)=>{var{EPS:SG,TAU:wG}=Xe(),cA=pf(),uo=Ka(),_t=Ue(),bG=js(),EG=(n,e)=>{let t={delta:1,corners:"edge",closed:!1,segments:16},{delta:i,corners:r,closed:s,segments:o}=Object.assign({},t,n);if(Math.abs(i)<SG)return e;let a=n.closed?bG(e):1;a===0&&(a=1);let c=a>0&&i>=0||a<0&&i<0;i=Math.abs(i);let l=null,h=[],u=[],f=_t.create(),d=e.length;for(let g=0;g<d;g++){let x=(g+1)%d,m=e[g],p=e[x];c?_t.subtract(f,m,p):_t.subtract(f,p,m),_t.normal(f,f),_t.normalize(f,f),_t.scale(f,f,i);let w=_t.add(_t.create(),m,f),M=_t.add(_t.create(),p,f),v=[w,M];if(l!=null&&(s||!s&&x!==0)){let P=cA(l[0],l[1],v[0],v[1]);P?(h.pop(),v[0]=P):u.push({c:m,s0:l,s1:v})}l=[w,M],!(x===0&&!s)&&(h.push(v[0]),h.push(v[1]))}if(s&&l!=null){let g=h[0],x=h[1],m=cA(l[0],l[1],g,x);if(m)h[0]=m,h.pop();else{let p=e[0],w=[g,x];u.push({c:p,s0:l,s1:w})}}if(r==="edge"){let g=new Map;h.forEach((p,w)=>g.set(p,w));let x=uo.create(),m=uo.create();u.forEach(p=>{uo.fromPoints(x,p.s0[0],p.s0[1]),uo.fromPoints(m,p.s1[0],p.s1[1]);let w=uo.intersectPointOfLines(x,m);if(Number.isFinite(w[0])&&Number.isFinite(w[1])){let M=p.s0[1],v=g.get(M);h[v]=w,h[(v+1)%h.length]=void 0}else{let M=p.s1[0],v=g.get(M);h[v]=void 0}}),h=h.filter(p=>p!==void 0)}if(r==="round"){let g=Math.floor(o/4),x=_t.create();u.forEach(m=>{let p=_t.angle(_t.subtract(x,m.s1[0],m.c));if(p-=_t.angle(_t.subtract(x,m.s0[1],m.c)),c&&p<0&&(p=p+Math.PI,p<0&&(p=p+Math.PI)),!c&&p>0&&(p=p-Math.PI,p>0&&(p=p-Math.PI)),p!==0){g=Math.floor(o*(Math.abs(p)/wG));let w=p/g,M=_t.angle(_t.subtract(x,m.s0[1],m.c)),v=[];for(let P=1;P<g;P++){let E=M+w*P,b=_t.fromAngleRadians(_t.create(),E);_t.scale(b,b,i),_t.add(b,b,m.c),v.push(b)}if(v.length>0){let P=m.s0[1],E=h.findIndex(b=>_t.equals(P,b));E=(E+1)%h.length,h.splice(E,0,...v)}}else{let w=m.s1[0],M=h.findIndex(v=>_t.equals(w,v));h.splice(M,1)}})}return h};lA.exports=EG});var uA=S((Lj,hA)=>{var Dc=Re(),AG=fo(),TG=(n,e)=>{let t={delta:1,corners:"edge",segments:16},{delta:i,corners:r,segments:s}=Object.assign({},t,n);if(!(r==="edge"||r==="chamfer"||r==="round"))throw new Error('corners must be "edge", "chamfer", or "round"');let c=Dc.toOutlines(e).map(l=>(n={delta:i,corners:r,closed:!0,segments:s},AG(n,l))).reduce((l,h)=>l.concat(Dc.toSides(Dc.fromPoints(h))),[]);return Dc.create(c)};hA.exports=TG});var pA=S((Nj,dA)=>{var fA=ot(),CG=xe(),PG=Ie(),po=We(),RG=(n,e)=>{CG.dot(po.plane(e),n)>0&&(e=po.invert(e));let i=[e],r=po.transform(fA.fromTranslation(fA.create(),n),e),s=e.vertices.length;for(let o=0;o<s;o++){let a=o<s-1?o+1:0,c=po.create([e.vertices[o],r.vertices[o],r.vertices[a],e.vertices[a]]);i.push(c)}return i.push(po.invert(r)),PG.create(i)};dA.exports=RG});var xA=S((Uj,gA)=>{var{EPS:IG,TAU:ud}=Xe(),mA=ot(),lt=xe(),DG=Qf(),fd=Ie(),cr=We(),LG=Ff(),NG=fs(),dd=cd(),UG=pA(),OG=(n,e,t)=>{let i=e.toString();if(n.has(i))n.get(i)[1].push(t);else{let r=[e,[t]];n.set(i,r)}},FG=(n,e,t)=>{let i=e[0].toString(),r=e[1].toString(),s=i<r?`${i},${r}`:`${r},${i}`;if(n.has(s))n.get(s)[1].push(t);else{let o=[e,[t]];n.set(s,o)}},pd=(n,e)=>{n.findIndex(i=>i===e)<0&&n.push(e)},BG=(n,e)=>{let t={delta:1,segments:12},{delta:i,segments:r}=Object.assign({},t,n),s=fd.create(),o=new Map,a=new Map,c=lt.create(),l=lt.create();return fd.toPolygons(e).forEach((u,f)=>{let d=lt.scale(lt.create(),cr.plane(u),2*i),g=cr.transform(mA.fromTranslation(mA.create(),lt.scale(lt.create(),d,-.5)),u),x=UG(d,g);s=dd(s,x);let m=u.vertices;for(let p=0;p<m.length;p++){OG(o,m[p],cr.plane(u));let w=(p+1)%m.length,M=[m[p],m[w]];FG(a,M,cr.plane(u))}}),a.forEach(u=>{let f=u[0],d=u[1],g=f[0],x=f[1],m=lt.subtract(lt.create(),x,g);lt.normalize(m,m);let p=d[0],w=lt.cross(lt.create(),p,m),M=[];for(let R=0;R<r;R++)pd(M,R*ud/r);for(let R=0,D=d.length;R<D;R++){let N=d[R],U=lt.dot(w,N),V=lt.dot(p,N),L=Math.atan2(U,V);L<0&&(L+=ud),pd(M,L),L=Math.atan2(-U,-V),L<0&&(L+=ud),pd(M,L)}M=M.sort(DG);let v=M.length,P,E,b=[],T=[],_=[];for(let R=-1;R<v;R++){let D=M[R<0?R+v:R],N=Math.sin(D),U=Math.cos(D);lt.scale(c,p,U*i),lt.scale(l,w,N*i),lt.add(c,c,l);let V=lt.add(lt.create(),g,c),L=lt.add(lt.create(),x,c),Z=!1;if(R>=0&&lt.distance(V,P)<IG&&(Z=!0),!Z){if(R>=0){b.push(V),T.push(L);let k=[E,L,V,P],ee=cr.create(k);_.push(ee)}P=V,E=L}}T.reverse(),_.push(cr.create(b)),_.push(cr.create(T));let y=fd.create(_);s=dd(s,y)}),o.forEach(u=>{let f=u[0],d=u[1],g=d[0],x=null,m=0;for(let v=1;v<d.length;v++){let P=d[v],E=lt.cross(c,g,P),b=lt.length(E);b>.05&&b>m&&(m=b,x=P)}x||(x=lt.orthogonal(c,g));let p=lt.cross(c,g,x);lt.normalize(p,p);let w=lt.cross(l,p,g),M=LG({center:[f[0],f[1],f[2]],radius:i,segments:r,axes:[g,p,w]});s=dd(s,M)}),NG(s)};gA.exports=BG});var _A=S((Oj,vA)=>{var zG=Ie(),qG=Ic(),kG=xA(),VG=(n,e)=>{let t={delta:1,corners:"round",segments:12},{delta:i,corners:r,segments:s}=Object.assign({},t,n);if(r!=="round")throw new Error('corners must be "round" for 3D geometries');if(zG.toPolygons(e).length===0)throw new Error("the given geometry cannot be empty");n={delta:i,corners:r,segments:s};let a=kG(n,e);return qG(e,a)};vA.exports=VG});var SA=S((Fj,MA)=>{var HG=js(),en=Ue(),gs=Re(),mo=rt(),yA=fo(),GG=n=>{let{external:e,internal:t}=n;HG(e)<0?e=e.reverse():t=t.reverse();let i=mo.fromPoints({closed:!0},e),r=mo.fromPoints({closed:!0},t),s=gs.toSides(gs.fromPoints(mo.toPoints(i))),o=gs.toSides(gs.fromPoints(mo.toPoints(r)));return s.push(...o),gs.create(s)},WG=(n,e,t,i)=>{let{points:r,external:s,internal:o}=n,a=Math.floor(e/2),c=[],l=[];if(t==="round"&&a>0){let u=Math.PI/a,f=r[r.length-1],d=en.angle(en.subtract(en.create(),s[s.length-1],f)),g=r[0],x=en.angle(en.subtract(en.create(),o[0],g));for(let m=1;m<a;m++){let p=d+u*m,w=en.fromAngleRadians(en.create(),p);en.scale(w,w,i),en.add(w,w,f),c.push(w),p=x+u*m,w=en.fromAngleRadians(en.create(),p),en.scale(w,w,i),en.add(w,w,g),l.push(w)}}let h=[];return h.push(...s,...c,...o.reverse(),...l),gs.fromPoints(h)},XG=(n,e)=>{n=Object.assign({},{delta:1,corners:"edge",segments:16},n);let{delta:i,corners:r,segments:s}=n;if(i<=0)throw new Error("the given delta must be positive for paths");if(!(r==="edge"||r==="chamfer"||r==="round"))throw new Error('corners must be "edge", "chamfer", or "round"');let o=e.isClosed,a=mo.toPoints(e);if(a.length===0)throw new Error("the given geometry cannot be empty");let c={points:a,external:yA({delta:i,corners:r,segments:s,closed:o},a),internal:yA({delta:-i,corners:r,segments:s,closed:o},a)};return e.isClosed?GG(c):WG(c,s,r,i)};MA.exports=XG});var Lc=S((Bj,wA)=>{var YG=Ce(),ZG=Re(),$G=Ie(),JG=rt(),KG=uA(),jG=_A(),QG=SA(),eW=(n,...e)=>{if(e=YG(e),e.length===0)throw new Error("wrong number of arguments");let t=e.map(i=>JG.isA(i)?QG(n,i):ZG.isA(i)?KG(n,i):$G.isA(i)?jG(n,i):i);return t.length===1?t[0]:t};wA.exports=eW});var AA=S((zj,EA)=>{var Nc=Re(),bA=Xa(),tW=fo(),nW=(n,e)=>{let t={delta:1,corners:"edge",segments:0},{delta:i,corners:r,segments:s}=Object.assign({},t,n);if(!(r==="edge"||r==="chamfer"||r==="round"))throw new Error('corners must be "edge", "chamfer", or "round"');let o=Nc.toOutlines(e),c=o.map(l=>(n={delta:o.reduce((f,d)=>f+bA.arePointsInside(l,bA.create(d)),0)%2===0?i:-i,corners:r,closed:!0,segments:s},tW(n,l))).reduce((l,h)=>l.concat(Nc.toSides(Nc.fromPoints(h))),[]);return Nc.create(c)};EA.exports=nW});var PA=S((qj,CA)=>{var TA=rt(),iW=fo(),rW=(n,e)=>{let t={delta:1,corners:"edge",closed:e.isClosed,segments:16},{delta:i,corners:r,closed:s,segments:o}=Object.assign({},t,n);if(!(r==="edge"||r==="chamfer"||r==="round"))throw new Error('corners must be "edge", "chamfer", or "round"');n={delta:i,corners:r,closed:s,segments:o};let a=iW(n,TA.toPoints(e));return TA.fromPoints({closed:s},a)};CA.exports=rW});var IA=S((kj,RA)=>{var sW=Ce(),oW=Re(),aW=rt(),cW=AA(),lW=PA(),hW=(n,...e)=>{if(e=sW(e),e.length===0)throw new Error("wrong number of arguments");let t=e.map(i=>aW.isA(i)?lW(n,i):oW.isA(i)?cW(n,i):i);return t.length===1?t[0]:t};RA.exports=hW});var LA=S((Vj,DA)=>{DA.exports={expand:Lc(),offset:IA()}});var xo=S((Hj,NA)=>{var go=ot(),md=xe(),uW=Re(),gd=ar(),fW=co(),dW=(n,e)=>{let t={offset:[0,0,1],twistAngle:0,twistSteps:12,repair:!0},{offset:i,twistAngle:r,twistSteps:s,repair:o}=Object.assign({},t,n);if(s<1)throw new Error("twistSteps must be 1 or more");r===0&&(s=1);let a=md.clone(i),c=uW.toSides(e);if(c.length===0)throw new Error("the given geometry cannot be empty");let l=gd.fromSides(c);a[2]<0&&gd.reverse(l,l);let h=go.create(),u=(f,d,g)=>{let x=d/s*r,m=md.scale(md.create(),a,d/s);return go.multiply(h,go.fromZRotation(h,x),go.fromTranslation(go.create(),m)),gd.transform(h,g)};return n={numberOfSlices:s+1,capStart:!0,capEnd:!0,repair:o,callback:u},fW(n,l)};NA.exports=dW});var OA=S((Gj,UA)=>{var pW=Re(),mW=rt(),gW=xo(),xW=(n,e)=>{if(!e.isClosed)throw new Error("extruded path must be closed");let t=mW.toPoints(e),i=pW.fromPoints(t);return gW(n,i)};UA.exports=xW});var BA=S((Wj,FA)=>{var vW=Ce(),_W=Re(),yW=rt(),MW=xo(),SW=OA(),wW=(n,...e)=>{let t={height:1,twistAngle:0,twistSteps:1,repair:!0},{height:i,twistAngle:r,twistSteps:s,repair:o}=Object.assign({},t,n);if(e=vW(e),e.length===0)throw new Error("wrong number of arguments");n={offset:[0,0,i],twistAngle:r,twistSteps:s,repair:o};let a=e.map(c=>yW.isA(c)?SW(n,c):_W.isA(c)?MW(n,c):c);return a.length===1?a[0]:a};FA.exports=wW});var qA=S((Xj,zA)=>{var bW=rt(),EW=Lc(),AW=xo(),TW=(n,e)=>{let t={size:1,height:1},{size:i,height:r}=Object.assign({},t,n);if(n.delta=i,n.offset=[0,0,r],bW.toPoints(e).length===0)throw new Error("the given geometry cannot be empty");let o=EW(n,e);return AW(n,o)};zA.exports=TW});var VA=S((Yj,kA)=>{var{area:CW}=Kr(),xd=Re(),PW=rt(),RW=Lc(),IW=xo(),DW=(n,e)=>{let t={size:1,height:1},{size:i,height:r}=Object.assign({},t,n);n.delta=i,n.offset=[0,0,r];let s=xd.toOutlines(e);if(s.length===0)throw new Error("the given geometry cannot be empty");let a=s.map(l=>(CW(l)<0&&l.reverse(),RW(n,PW.fromPoints({closed:!0},l)))).reduce((l,h)=>l.concat(xd.toSides(h)),[]),c=xd.create(a);return IW(n,c)};kA.exports=DW});var GA=S((Zj,HA)=>{var LW=Ce(),NW=Re(),UW=rt(),OW=qA(),FW=VA(),BW=(n,...e)=>{let t={size:1,height:1},{size:i,height:r}=Object.assign({},t,n);if(e=LW(e),e.length===0)throw new Error("wrong number of arguments");if(i<=0)throw new Error("size must be positive");if(r<=0)throw new Error("height must be positive");let s=e.map(o=>UW.isA(o)?OW(n,o):NW.isA(o)?FW(n,o):o);return s.length===1?s[0]:s};HA.exports=BW});var XA=S(($j,WA)=>{var{TAU:vo}=Xe(),kn=ot(),zW=Re(),qW=co(),vd=ar(),kW=(n,e)=>{let t={angle:vo,startAngle:0,pitch:10,height:0,endOffset:0,segmentsPerRotation:32},{angle:i,startAngle:r,pitch:s,height:o,endOffset:a,segmentsPerRotation:c}=Object.assign({},t,n);if(o!=0&&(s=o/(i/vo)),c<3)throw new Error("The number of segments per rotation needs to be at least 3.");let h=zW.toSides(e);if(h.length===0)throw new Error("The given geometry cannot be empty");let u=h.filter(w=>w[0][0]>=0),f=vd.fromSides(h);u.length===0&&(f=vd.reverse(f));let d=Math.round(c/vo*Math.abs(i)),g=d>=2?d:2,x=kn.create(),m=kn.create(),p=(w,M,v)=>{let P=r+i/g*M,E=a/g*M,b=(P-r)/vo*s;return kn.multiply(x,kn.fromTranslation(kn.create(),[E,0,b*Math.sign(i)]),kn.fromXRotation(kn.create(),-vo/4*Math.sign(i))),kn.multiply(m,kn.fromZRotation(kn.create(),P),x),vd.transform(m,v)};return qW({numberOfSlices:g+1,callback:p},f)};WA.exports=kW});var jA=S((Jj,KA)=>{var VW=Ce(),YA=Ja(),_d=Rn(),ZA=ot(),$A=Re(),JA=Ie(),xs=We(),HW=oi(),GW=hd(),WW=(n,e)=>{let t=_d.fromNormalAndPoint(_d.create(),n.axis,n.origin);if(Number.isNaN(t[0])||Number.isNaN(t[1])||Number.isNaN(t[2])||Number.isNaN(t[3]))throw new Error("project: invalid axis or origin");let i=HW(e),r=i*i*Math.sqrt(3)/4;if(i===0)return $A.create();let s=JA.toPolygons(e),o=[];for(let c=0;c<s.length;c++){let l=s[c].vertices.map(f=>_d.projectionOfPoint(t,f)),h=xs.create(l),u=xs.plane(h);YA(t,u)&&(xs.measureArea(h)<r||o.push(h))}if(!YA(t,[0,0,1])){let c=ZA.fromVectorRotation(ZA.create(),t,[0,0,1]);o=o.map(l=>xs.transform(c,l))}o=o.sort((c,l)=>xs.measureArea(l)-xs.measureArea(c));let a=o.map(c=>$A.fromPoints(c.vertices));return GW(a)},XW=(n,...e)=>{let t={axis:[0,0,1],origin:[0,0,0]},{axis:i,origin:r}=Object.assign({},t,n);if(e=VW(e),e.length===0)throw new Error("wrong number of arguments");n={axis:i,origin:r};let s=e.map(o=>JA.isA(o)?WW(n,o):o);return s.length===1?s[0]:s};KA.exports=XW});var eT=S((Kj,QA)=>{QA.exports={extrudeFromSlices:co(),extrudeLinear:BA(),extrudeRectangular:GA(),extrudeRotate:Yf(),extrudeHelical:XA(),project:jA(),slice:ar()}});var Uc=S((jj,nT)=>{var tT=Ue(),YW=n=>{let e=tT.fromValues(1/0,1/0);n.forEach(r=>{(r[1]<e[1]||r[1]===e[1]&&r[0]<e[0])&&(e=r)});let t=[];n.forEach(r=>{let s=$W(r[1]-e[1],r[0]-e[0]),o=tT.squaredDistance(r,e);t.push({point:r,angle:s,distSq:o})}),t.sort((r,s)=>r.angle!==s.angle?r.angle-s.angle:r.distSq-s.distSq);let i=[];return t.forEach(r=>{let s=i.length;for(;s>1&&ZW(i[s-2],i[s-1],r.point)<=Number.EPSILON;)i.pop(),s=i.length;i.push(r.point)}),i},ZW=(n,e,t)=>(e[0]-n[0])*(t[1]-n[1])-(e[1]-n[1])*(t[0]-n[0]),$W=(n,e)=>n===0&&e===0?-1/0:-e/n;nT.exports=YW});var Oc=S((Qj,oT)=>{var iT=Re(),rT=Ie(),sT=rt(),JW=n=>{let e=new Set,t=[],i=r=>{let s=r.toString();e.has(s)||(t.push(r),e.add(s))};return n.forEach(r=>{iT.isA(r)?iT.toPoints(r).forEach(i):rT.isA(r)?rT.toPoints(r).forEach(s=>s.forEach(i)):sT.isA(r)&&sT.toPoints(r).forEach(i)}),t};oT.exports=JW});var cT=S((eQ,aT)=>{var KW=Ce(),jW=rt(),QW=Uc(),e7=Oc(),t7=(...n)=>{n=KW(n);let e=e7(n),t=QW(e);return jW.fromPoints({closed:!0},t)};aT.exports=t7});var uT=S((tQ,hT)=>{var n7=Ce(),lT=Re(),i7=Uc(),r7=Oc(),s7=(...n)=>{n=n7(n);let e=r7(n),t=i7(e);return t.length<3?lT.create():lT.fromPoints(t)};hT.exports=s7});var yd=S((nQ,fT)=>{var o7=We(),a7=Iu(),c7=n=>a7(n,{skipTriangulation:!0}).map(i=>{let r=i.map(s=>n[s]);return o7.create(r)});fT.exports=c7});var mT=S((iQ,pT)=>{var l7=Ce(),dT=Ie(),h7=Oc(),u7=yd(),f7=(...n)=>{n=l7(n);let e=h7(n);return e.length===0?dT.create():dT.create(u7(e))};pT.exports=f7});var Md=S((rQ,gT)=>{var d7=Ce(),p7=hs(),m7=Re(),g7=Ie(),x7=rt(),v7=cT(),_7=uT(),y7=mT(),M7=(...n)=>{if(n=d7(n),n.length===0)throw new Error("wrong number of arguments");if(!p7(n))throw new Error("only hulls of the same type are supported");let e=n[0];return x7.isA(e)?v7(n):m7.isA(e)?_7(n):g7.isA(e)?y7(n):e};gT.exports=M7});var vT=S((sQ,xT)=>{var S7=Ce(),w7=Ic(),b7=Md(),E7=(...n)=>{if(n=S7(n),n.length<2)throw new Error("wrong number of arguments");let e=[];for(let t=1;t<n.length;t++)e.push(b7(n[t-1],n[t]));return w7(e)};xT.exports=E7});var yT=S((oQ,_T)=>{_T.exports={hull:Md(),hullChain:vT(),hullPoints2:Uc(),hullPoints3:yd()}});var wd=S((aQ,ST)=>{var Sd=xe(),MT=We(),A7=(n,e)=>{let t=Math.abs(MT.measureArea(e));return Number.isFinite(t)&&t>n},T7=(n,e)=>{let t=e.map(r=>{let s=r.vertices.map(c=>Sd.snap(Sd.create(),c,n)),o=[];for(let c=0;c<s.length;c++){let l=(c+1)%s.length;Sd.equals(s[c],s[l])||o.push(s[c])}let a=MT.create(o);return r.color&&(a.color=r.color),a}),i=n*n*Math.sqrt(3)/4;return t=t.filter(r=>A7(i,r)),t};ST.exports=T7});var ET=S((cQ,bT)=>{var C7=Ja(),vs=xe(),Fc=We(),P7=n=>{let e=Fc.toPoints(n),t=[];for(let i=0;i<e.length;i++){let r=(i+1)%e.length,s={v1:e[i],v2:e[r]};t.push(s)}for(let i=0;i<t.length;i++){let r=(i+1)%e.length;t[i].next=t[r],t[r].prev=t[i]}return t},R7=(n,e)=>{let t=`${e.v1}:${e.v2}`;n.set(t,e)},bd=(n,e)=>{let t=`${e.v1}:${e.v2}`;n.delete(t)},I7=(n,e)=>{let t=`${e.v2}:${e.v1}`;return n.get(t)},D7=(n,e,t)=>{let i=n.prev.v1,r=n.prev.v2,s=e.next.v2,o=wT(i,r,s,t);i=e.prev.v1,r=e.prev.v2,s=n.next.v2;let a=wT(i,r,s,t);return[o,a]},L7=vs.create(),N7=vs.create(),wT=(n,e,t,i)=>{let r=vs.subtract(L7,e,n),s=vs.subtract(N7,t,e);return vs.cross(r,r,s),vs.dot(r,i)},U7=n=>{let e,t=[];for(;n.next;){let i=n.next;t.push(n.v1),n.v1=null,n.v2=null,n.next=null,n.prev=null,n=i}return t.length>0&&(e=Fc.create(t)),e},O7=n=>{if(n.length<2)return n;let e=n[0].plane,t=n.slice(),i=new Map;for(;t.length>0;){let s=t.shift(),o=P7(s);for(let a=0;a<o.length;a++){let c=o[a],l=I7(i,c);if(l){let h=D7(c,l,e);if(h[0]>=0&&h[1]>=0){let u=l.next,f=c.next;c.prev.next=l.next,c.next.prev=l.prev,l.prev.next=c.next,l.next.prev=c.prev,c.v1=null,c.v2=null,c.next=null,c.prev=null,bd(i,l),l.v1=null,l.v2=null,l.next=null,l.prev=null;let d=(g,x,m)=>{let p={v1:m.v1,v2:x.v2,next:x.next,prev:m.prev};m.prev.next=p,x.next.prev=p,bd(g,x),x.v1=null,x.v2=null,x.next=null,x.prev=null,bd(g,m),m.v1=null,m.v2=null,m.next=null,m.prev=null};h[0]===0&&d(i,u,u.prev),h[1]===0&&d(i,f,f.prev)}}else c.next&&R7(i,c)}}let r=[];return i.forEach(s=>{let o=U7(s);o&&r.push(o)}),i.clear(),r},F7=(n,e)=>Math.abs(n[3]-e[3])<15e-8?C7(n,e):!1,B7=(n,e)=>{let t=[];e.forEach(r=>{let s=t.find(o=>F7(o[0],Fc.plane(r)));s?s[1].push(r):t.push([Fc.plane(r),[r]])});let i=[];return t.forEach(r=>{let s=r[1],o=O7(s);i=i.concat(o)}),i};bT.exports=B7});var PT=S((lQ,CT)=>{var AT=Xe(),Vn=xe(),z7=We(),Ni=!1,Vt=n=>`${n}`,TT=(n,e,t,i,r,s)=>{let o=Vt(i),a=Vt(r);if(Ni&&o===a)throw new Error("assert failed");let c=`${o}/${a}`,l=`${a}/${o}`;if(n.has(l))return Bc(n,e,t,r,i,null),null;let h={vertex0:i,vertex1:r,polygonindex:s};return n.has(c)?n.get(c).push(h):n.set(c,[h]),e.has(o)?e.get(o).push(c):e.set(o,[c]),t.has(a)?t.get(a).push(c):t.set(a,[c]),c},Bc=(n,e,t,i,r,s)=>{let o=Vt(i),a=Vt(r),c=`${o}/${a}`;if(Ni&&!n.has(c))throw new Error("assert failed");let l=-1,h=n.get(c);for(let u=0;u<h.length;u++){let f=h[u],d=Vt(f.vertex0);if(d===o&&(d=Vt(f.vertex1),d===a&&!(s!==null&&f.polygonindex!==s))){l=u;break}}if(Ni&&l<0)throw new Error("assert failed");if(h.splice(l,1),h.length===0&&n.delete(c),l=e.get(o).indexOf(c),Ni&&l<0)throw new Error("assert failed");if(e.get(o).splice(l,1),e.get(o).length===0&&e.delete(o),l=t.get(a).indexOf(c),Ni&&l<0)throw new Error("assert failed");t.get(a).splice(l,1),t.get(a).length===0&&t.delete(a)},q7=n=>{let e=new Map;for(let t=0;t<n.length;t++){let i=n[t],r=i.vertices.length;if(r>=3){let s=i.vertices[0],o=Vt(s);for(let a=0;a<r;a++){let c=a+1;c===r&&(c=0);let l=i.vertices[c],h=Vt(l),u=`${o}/${h}`,f=`${h}/${o}`;if(e.has(f)){let d=e.get(f);d.splice(-1,1),d.length===0&&e.delete(f)}else{let d={vertex0:s,vertex1:l,polygonindex:t};e.has(u)?e.get(u).push(d):e.set(u,[d])}s=l,o=h}}else console.warn("warning: invalid polygon found during insertTjunctions")}if(e.size>0){let t=new Map,i=new Map,r=new Map;for(let[o,a]of e)r.set(o,!0),a.forEach(c=>{let l=Vt(c.vertex0),h=Vt(c.vertex1);t.has(l)?t.get(l).push(o):t.set(l,[o]),i.has(h)?i.get(h).push(o):i.set(h,[o])});let s=n.slice(0);for(;e.size!==0;){for(let a of e.keys())r.set(a,!0);let o=!1;for(;;){let a=Array.from(r.keys());if(a.length===0)break;let c=a[0],l=!0;if(e.has(c)){let h=e.get(c);if(Ni&&h.length===0)throw new Error("assert failed");let u=h[0];for(let f=0;f<2;f++){let d=f===0?u.vertex0:u.vertex1,g=f===0?u.vertex1:u.vertex0,x=Vt(d),m=Vt(g),p=[];f===0?i.has(x)&&(p=i.get(x)):t.has(x)&&(p=t.get(x));for(let w=0;w<p.length;w++){let M=p[w],v=e.get(M)[0],P=f===0?v.vertex0:v.vertex1,E=f===0?v.vertex1:v.vertex0,b=Vt(P),T=Vt(E);if(Ni&&T!==x)throw new Error("assert failed");if(b===m){Bc(e,t,i,d,g,null),Bc(e,t,i,g,d,null),l=!1,f=2,o=!0;break}else{let _=d,y=g,R=P,D=Vn.subtract(Vn.create(),R,_),N=Vn.dot(Vn.subtract(Vn.create(),y,_),D)/Vn.dot(D,D);if(N>0&&N<1){let U=Vn.scale(Vn.create(),D,N);if(Vn.add(U,U,_),Vn.squaredDistance(U,y)<AT.EPS*AT.EPS){let L=v.polygonindex,Z=s[L],k=Vt(v.vertex1),ee=-1;for(let X=0;X<Z.vertices.length;X++)if(Vt(Z.vertices[X])===k){ee=X;break}if(Ni&&ee<0)throw new Error("assert failed");let re=Z.vertices.slice(0);re.splice(ee,0,g);let ae=z7.create(re);s[L]=ae,Bc(e,t,i,v.vertex0,v.vertex1,L);let be=TT(e,t,i,v.vertex0,g,L),Ye=TT(e,t,i,g,v.vertex1,L);be!==null&&r.set(be,!0),Ye!==null&&r.set(Ye,!0),l=!1,f=2,o=!0;break}}}}}}l&&r.delete(c)}if(!o)break}n=s}return e.clear(),n};CT.exports=q7});var IT=S((hQ,RT)=>{var Ed=xe(),Ad=We(),k7=(n,e,t)=>{let i=e.vertices.length;if(i>3){if(i>4){let o=[0,0,0];e.vertices.forEach(a=>Ed.add(o,o,a)),Ed.snap(o,Ed.divide(o,o,[i,i,i]),n);for(let a=0;a<i;a++){let c=Ad.create([o,e.vertices[a],e.vertices[(a+1)%i]]);e.color&&(c.color=e.color),t.push(c)}return}let r=Ad.create([e.vertices[0],e.vertices[1],e.vertices[2]]),s=Ad.create([e.vertices[0],e.vertices[2],e.vertices[3]]);e.color&&(r.color=e.color,s.color=e.color),t.push(r,s);return}t.push(e)},V7=(n,e)=>{let t=[];return e.forEach(i=>{k7(n,i,t)}),t};RT.exports=V7});var NT=S((uQ,LT)=>{var H7=Ce(),G7=oi(),W7=Re(),DT=Ie(),X7=rt(),Y7=wd(),Z7=ET(),$7=PT(),J7=IT(),K7=(n,e)=>e,j7=(n,e)=>e,Q7=(n,e)=>{let t={snap:!1,simplify:!1,triangulate:!1},{snap:i,simplify:r,triangulate:s}=Object.assign({},t,n),o=G7(e),a=DT.toPolygons(e);i&&(a=Y7(o,a)),r&&(a=Z7(o,a)),s&&(a=$7(a),a=J7(o,a));let c=Object.assign({},e);return c.polygons=a,c},e9=(n,...e)=>{if(e=H7(e),e.length===0)throw new Error("wrong number of arguments");let t=e.map(i=>{if(X7.isA(i))return K7(n,i);if(W7.isA(i))return j7(n,i);if(DT.isA(i))return Q7(n,i);throw new Error("invalid geometry")});return t.length===1?t[0]:t};LT.exports=e9});var OT=S((fQ,UT)=>{var t9=Ce(),lr=Ue(),Td=Re(),Cd=Ie(),Pd=rt(),Rd=oi(),n9=wd(),i9=n=>{let e=Rd(n),i=Pd.toPoints(n).map(r=>lr.snap(lr.create(),r,e));return Pd.create(i)},r9=n=>{let e=Rd(n),i=Td.toSides(n).map(r=>[lr.snap(lr.create(),r[0],e),lr.snap(lr.create(),r[1],e)]);return i=i.filter(r=>!lr.equals(r[0],r[1])),Td.create(i)},s9=n=>{let e=Rd(n),t=Cd.toPolygons(n),i=n9(e,t);return Cd.create(i)},o9=(...n)=>{if(n=t9(n),n.length===0)throw new Error("wrong number of arguments");let e=n.map(t=>Pd.isA(t)?i9(t):Td.isA(t)?r9(t):Cd.isA(t)?s9(t):t);return e.length===1?e[0]:e};UT.exports=o9});var BT=S((dQ,FT)=>{FT.exports={generalize:NT(),snap:OT(),retessellate:fs()}});var qT=S((pQ,zT)=>{var a9=(n,e,t)=>{for(n=n.slice();n.length<t;)n.push(e);return n};zT.exports=a9});var WT=S((mQ,GT)=>{var c9=Ce(),kT=qT(),HT=ec(),{translate:l9}=Ii(),h9=n=>{if(!Array.isArray(n.modes)||n.modes.length>3)throw new Error("align(): modes must be an array of length <= 3");if(n.modes=kT(n.modes,"none",3),n.modes.filter(e=>["center","max","min","none"].includes(e)).length!==3)throw new Error('align(): all modes must be one of "center", "max" or "min"');if(!Array.isArray(n.relativeTo)||n.relativeTo.length>3)throw new Error("align(): relativeTo must be an array of length <= 3");if(n.relativeTo=kT(n.relativeTo,0,3),n.relativeTo.filter(e=>Number.isFinite(e)||e==null).length!==3)throw new Error("align(): all relativeTo values must be a number, or null.");if(typeof n.grouped!="boolean")throw new Error("align(): grouped must be a boolean value.");return n},u9=(n,e,t)=>{for(let i=0;i<3;i++)n[i]==null&&(e[i]==="center"?n[i]=(t[0][i]+t[1][i])/2:e[i]==="max"?n[i]=t[1][i]:e[i]==="min"&&(n[i]=t[0][i]));return n},VT=(n,e,t)=>{let i=HT(n),r=[0,0,0];for(let s=0;s<3;s++)e[s]==="center"?r[s]=t[s]-(i[0][s]+i[1][s])/2:e[s]==="max"?r[s]=t[s]-i[1][s]:e[s]==="min"&&(r[s]=t[s]-i[0][s]);return l9(r,n)},f9=(n,...e)=>{n=Object.assign({},{modes:["center","center","min"],relativeTo:[0,0,0],grouped:!1},n),n=h9(n);let{modes:i,relativeTo:r,grouped:s}=n;if(e=c9(e),e.length===0)throw new Error("align(): No geometries were provided to act upon");if(r.filter(o=>o==null).length){let o=HT(e);r=u9(r,i,o)}return s?e=VT(e,i,r):e=e.map(o=>VT(o,i,r)),e.length===1?e[0]:e};GT.exports=f9});var _o=S((gQ,XT)=>{var d9=Ce(),p9=Re(),m9=Ie(),g9=rt(),x9=Ei(),{translate:v9}=Ii(),Id=(n,e)=>{let t={axes:[!0,!0,!0],relativeTo:[0,0,0]},{axes:i,relativeTo:r}=Object.assign({},t,n),s=x9(e),o=[0,0,0];return i[0]&&(o[0]=r[0]-(s[0][0]+(s[1][0]-s[0][0])/2)),i[1]&&(o[1]=r[1]-(s[0][1]+(s[1][1]-s[0][1])/2)),i[2]&&(o[2]=r[2]-(s[0][2]+(s[1][2]-s[0][2])/2)),v9(o,e)},zc=(n,...e)=>{let t={axes:[!0,!0,!0],relativeTo:[0,0,0]},{axes:i,relativeTo:r}=Object.assign({},t,n);if(e=d9(e),e.length===0)throw new Error("wrong number of arguments");if(r.length!==3)throw new Error("relativeTo must be an array of length 3");n={axes:i,relativeTo:r};let s=e.map(o=>g9.isA(o)||p9.isA(o)||m9.isA(o)?Id(n,o):o);return s.length===1?s[0]:s},_9=(...n)=>zc({axes:[!0,!1,!1]},n),y9=(...n)=>zc({axes:[!1,!0,!1]},n),M9=(...n)=>zc({axes:[!1,!1,!0]},n);XT.exports={center:zc,centerX:_9,centerY:y9,centerZ:M9}});var yo=S((xQ,KT)=>{var S9=Ce(),YT=ot(),ZT=Re(),$T=Ie(),JT=rt(),qc=(n,...e)=>{if(!Array.isArray(n))throw new Error("factors must be an array");if(e=S9(e),e.length===0)throw new Error("wrong number of arguments");for(n=n.slice();n.length<3;)n.push(1);if(n[0]<=0||n[1]<=0||n[2]<=0)throw new Error("factors must be positive");let t=YT.fromScaling(YT.create(),n),i=e.map(r=>JT.isA(r)?JT.transform(t,r):ZT.isA(r)?ZT.transform(t,r):$T.isA(r)?$T.transform(t,r):r);return i.length===1?i[0]:i},w9=(n,...e)=>qc([n,1,1],e),b9=(n,...e)=>qc([1,n,1],e),E9=(n,...e)=>qc([1,1,n],e);KT.exports={scale:qc,scaleX:w9,scaleY:b9,scaleZ:E9}});var n3=S((vQ,t3)=>{var A9=Ce(),jT=Re(),QT=Ie(),e3=rt(),T9=(n,...e)=>{if(e=A9(e),e.length===0)throw new Error("wrong number of arguments");let t=e.map(i=>e3.isA(i)?e3.transform(n,i):jT.isA(i)?jT.transform(n,i):QT.isA(i)?QT.transform(n,i):i);return t.length===1?t[0]:t};t3.exports=T9});var r3=S((_Q,i3)=>{i3.exports={align:WT(),center:_o().center,centerX:_o().centerX,centerY:_o().centerY,centerZ:_o().centerZ,mirror:ss().mirror,mirrorX:ss().mirrorX,mirrorY:ss().mirrorY,mirrorZ:ss().mirrorZ,rotate:as().rotate,rotateX:as().rotateX,rotateY:as().rotateY,rotateZ:as().rotateZ,scale:yo().scale,scaleX:yo().scaleX,scaleY:yo().scaleY,scaleZ:yo().scaleZ,transform:n3(),translate:Ii().translate,translateX:Ii().translateX,translateY:Ii().translateY,translateZ:Ii().translateZ}});var o3=S((yQ,s3)=>{s3.exports={colors:Py(),curves:Yy(),geometries:Ya(),maths:xS(),measurements:e2(),primitives:zb(),text:Zb(),utils:ed(),booleans:aA(),expansions:LA(),extrusions:eT(),hulls:yT(),modifiers:BT(),transforms:r3()}});var ji={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Qi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},B3=0,rp=1,z3=2;var um=1,q3=2,Jn=3,Si=0,Jt=1,Kn=2,yi=0,Ir=1,sp=2,op=3,ap=4,k3=5,Gi=100,V3=101,H3=102,G3=103,W3=104,X3=200,Y3=201,Z3=202,$3=203,El=204,Al=205,J3=206,K3=207,j3=208,Q3=209,eC=210,tC=211,nC=212,iC=213,rC=214,Tl=0,Cl=1,Pl=2,Ur=3,Rl=4,Il=5,Dl=6,Ll=7,fm=0,sC=1,oC=2,Mi=0,aC=1,cC=2,lC=3,hC=4,uC=5,fC=6,dC=7;var dm=300,Or=301,Fr=302,Nl=303,Ul=304,Ra=306,Ol=1e3,Yi=1001,Fl=1002,An=1003,pC=1004;var Po=1005;var Nn=1006,$c=1007;var Zi=1008;var ti=1009,pm=1010,mm=1011,Us=1012,kh=1013,$i=1014,jn=1015,ks=1016,Vh=1017,Hh=1018,Br=1020,gm=35902,xm=1021,vm=1022,En=1023,_m=1024,ym=1025,Dr=1026,zr=1027,Mm=1028,Gh=1029,Sm=1030,Wh=1031;var Xh=1033,Qo=33776,ea=33777,ta=33778,na=33779,Bl=35840,zl=35841,ql=35842,kl=35843,Vl=36196,Hl=37492,Gl=37496,Wl=37808,Xl=37809,Yl=37810,Zl=37811,$l=37812,Jl=37813,Kl=37814,jl=37815,Ql=37816,eh=37817,th=37818,nh=37819,ih=37820,rh=37821,ia=36492,sh=36494,oh=36495,wm=36283,ah=36284,ch=36285,lh=36286;var ra=2300,hh=2301,Jc=2302,cp=2400,lp=2401,hp=2402;var mC=3200,gC=3201;var bm=0,xC=1,_i="",gn="srgb",Gr="srgb-linear",Ia="linear",at="srgb";var pr=7680;var up=519,vC=512,_C=513,yC=514,Em=515,MC=516,SC=517,wC=518,bC=519,fp=35044;var dp="300 es",Qn=2e3,sa=2001,ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pp=1234567,Ds=Math.PI/180,Os=180/Math.PI;function Wr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Bt[n&255]+Bt[n>>8&255]+Bt[n>>16&255]+Bt[n>>24&255]+"-"+Bt[e&255]+Bt[e>>8&255]+"-"+Bt[e>>16&15|64]+Bt[e>>24&255]+"-"+Bt[t&63|128]+Bt[t>>8&255]+"-"+Bt[t>>16&255]+Bt[t>>24&255]+Bt[i&255]+Bt[i>>8&255]+Bt[i>>16&255]+Bt[i>>24&255]).toLowerCase()}function qt(n,e,t){return Math.max(e,Math.min(t,n))}function Yh(n,e){return(n%e+e)%e}function EC(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function AC(n,e,t){return n!==e?(t-n)/(e-n):0}function Ls(n,e,t){return(1-t)*n+t*e}function TC(n,e,t,i){return Ls(n,e,1-Math.exp(-t*i))}function CC(n,e=1){return e-Math.abs(Yh(n,e*2)-e)}function PC(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function RC(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function IC(n,e){return n+Math.floor(Math.random()*(e-n+1))}function DC(n,e){return n+Math.random()*(e-n)}function LC(n){return n*(.5-Math.random())}function NC(n){n!==void 0&&(pp=n);let e=pp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function UC(n){return n*Ds}function OC(n){return n*Os}function FC(n){return(n&n-1)===0&&n!==0}function BC(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function zC(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function qC(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),h=o((e+i)/2),u=s((e-i)/2),f=o((e-i)/2),d=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Cr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ht(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Am={DEG2RAD:Ds,RAD2DEG:Os,generateUUID:Wr,clamp:qt,euclideanModulo:Yh,mapLinear:EC,inverseLerp:AC,lerp:Ls,damp:TC,pingpong:CC,smoothstep:PC,smootherstep:RC,randInt:IC,randFloat:DC,randFloatSpread:LC,seededRandom:NC,degToRad:UC,radToDeg:OC,isPowerOfTwo:FC,ceilPowerOfTwo:BC,floorPowerOfTwo:zC,setQuaternionFromProperEuler:qC,normalize:Ht,denormalize:Cr},Oe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qe=class n{constructor(e,t,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],x=r[0],m=r[3],p=r[6],w=r[1],M=r[4],v=r[7],P=r[2],E=r[5],b=r[8];return s[0]=o*x+a*w+c*P,s[3]=o*m+a*M+c*E,s[6]=o*p+a*v+c*b,s[1]=l*x+h*w+u*P,s[4]=l*m+h*M+u*E,s[7]=l*p+h*v+u*b,s[2]=f*x+d*w+g*P,s[5]=f*m+d*M+g*E,s[8]=f*p+d*v+g*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*s*h+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*s,d=l*s-o*c,g=t*u+i*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(r*l-h*i)*x,e[2]=(a*i-r*o)*x,e[3]=f*x,e[4]=(h*t-r*c)*x,e[5]=(r*s-a*t)*x,e[6]=d*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Kc.makeScale(e,t)),this}rotate(e){return this.premultiply(Kc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Kc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Kc=new qe;function Tm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function oa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function kC(){let n=oa("canvas");return n.style.display="block",n}var mp={};function Rs(n){n in mp||(mp[n]=!0,console.warn(n))}function VC(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function HC(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function GC(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Qe={enabled:!0,workingColorSpace:Gr,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===at&&(n.r=ei(n.r),n.g=ei(n.g),n.b=ei(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===at&&(n.r=Lr(n.r),n.g=Lr(n.g),n.b=Lr(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===_i?Ia:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ei(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Lr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var gp=[.64,.33,.3,.6,.15,.06],xp=[.2126,.7152,.0722],vp=[.3127,.329],_p=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yp=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Qe.define({[Gr]:{primaries:gp,whitePoint:vp,transfer:Ia,toXYZ:_p,fromXYZ:yp,luminanceCoefficients:xp,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:gp,whitePoint:vp,transfer:at,toXYZ:_p,fromXYZ:yp,luminanceCoefficients:xp,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}});var mr,uh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{mr===void 0&&(mr=oa("canvas")),mr.width=e.width,mr.height=e.height;let i=mr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=mr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=oa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ei(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ei(t[i]/255)*255):t[i]=ei(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},WC=0,aa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:WC++}),this.uuid=Wr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(jc(r[o].image)):s.push(jc(r[o]))}else s=jc(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function jc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?uh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var XC=0,vn=class n extends ni{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Yi,r=Yi,s=Nn,o=Zi,a=En,c=ti,l=n.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:XC++}),this.uuid=Wr(),this.name="",this.source=new aa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ol:e.x=e.x-Math.floor(e.x);break;case Yi:e.x=e.x<0?0:1;break;case Fl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ol:e.y=e.y-Math.floor(e.y);break;case Yi:e.y=e.y<0?0:1;break;case Fl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=dm;vn.DEFAULT_ANISOTROPY=1;var Mt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,v=(d+1)/2,P=(p+1)/2,E=(h+f)/4,b=(u+x)/4,T=(g+m)/4;return M>v&&M>P?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=E/i,s=b/i):v>P?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=E/r,s=T/r):P<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),i=b/s,r=T/s),this.set(i,r,s,t),this}let w=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-x)/w,this.z=(f-h)/w,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fh=class extends ni{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new vn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new aa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ii=class extends fh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ca=class extends vn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var dh=class extends vn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3],f=s[o+0],d=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*x,w=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let P=Math.sqrt(M),E=Math.atan2(P,p*w);m=Math.sin(m*E)/P,a=Math.sin(a*E)/P}let v=a*w;if(c=c*m+f*v,l=l*m+d*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let P=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=P,l*=P,h*=P,u*=P}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],h=i[r+3],u=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(r/2),u=a(s/2),f=c(i/2),d=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-i*l,this._z=s*h+o*l+i*c-r*a,this._w=o*h-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),h=2*(a*t-s*r),u=2*(s*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-s*u,this.z=r+c*u+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Qc.copy(this).projectOnVector(e),this.sub(Qc)}reflect(e){return this.sub(Qc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qc=new q,Mp=new Tn,Un=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Mn):Mn.fromBufferAttribute(s,o),Mn.applyMatrix4(e.matrixWorld),this.expandByPoint(Mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ro.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ro.copy(i.boundingBox)),Ro.applyMatrix4(e.matrixWorld),this.union(Ro)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mn),Mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Es),Io.subVectors(this.max,Es),gr.subVectors(e.a,Es),xr.subVectors(e.b,Es),vr.subVectors(e.c,Es),di.subVectors(xr,gr),pi.subVectors(vr,xr),Fi.subVectors(gr,vr);let t=[0,-di.z,di.y,0,-pi.z,pi.y,0,-Fi.z,Fi.y,di.z,0,-di.x,pi.z,0,-pi.x,Fi.z,0,-Fi.x,-di.y,di.x,0,-pi.y,pi.x,0,-Fi.y,Fi.x,0];return!el(t,gr,xr,vr,Io)||(t=[1,0,0,0,1,0,0,0,1],!el(t,gr,xr,vr,Io))?!1:(Do.crossVectors(di,pi),t=[Do.x,Do.y,Do.z],el(t,gr,xr,vr,Io))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Wn=[new q,new q,new q,new q,new q,new q,new q,new q],Mn=new q,Ro=new Un,gr=new q,xr=new q,vr=new q,di=new q,pi=new q,Fi=new q,Es=new q,Io=new q,Do=new q,Bi=new q;function el(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Bi.fromArray(n,s);let a=r.x*Math.abs(Bi.x)+r.y*Math.abs(Bi.y)+r.z*Math.abs(Bi.z),c=e.dot(Bi),l=t.dot(Bi),h=i.dot(Bi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var YC=new Un,As=new q,tl=new q,qr=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):YC.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;As.subVectors(e,this.center);let t=As.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(As,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(As.copy(e.center).add(tl)),this.expandByPoint(As.copy(e.center).sub(tl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Xn=new q,nl=new q,Lo=new q,mi=new q,il=new q,No=new q,rl=new q,kr=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xn.copy(this.origin).addScaledVector(this.direction,t),Xn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){nl.copy(e).add(t).multiplyScalar(.5),Lo.copy(t).sub(e).normalize(),mi.copy(this.origin).sub(nl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Lo),a=mi.dot(this.direction),c=-mi.dot(Lo),l=mi.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=s*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(nl).addScaledVector(Lo,f),d}intersectSphere(e,t){Xn.subVectors(e.center,this.origin);let i=Xn.dot(this.direction),r=Xn.dot(Xn)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),h>=0?(s=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Xn)!==null}intersectTriangle(e,t,i,r,s){il.subVectors(t,e),No.subVectors(i,e),rl.crossVectors(il,No);let o=this.direction.dot(rl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;mi.subVectors(this.origin,e);let c=a*this.direction.dot(No.crossVectors(mi,No));if(c<0)return null;let l=a*this.direction.dot(il.cross(mi));if(l<0||c+l>o)return null;let h=-a*mi.dot(rl);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},St=class n{constructor(e,t,i,r,s,o,a,c,l,h,u,f,d,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,h,u,f,d,g,x,m)}set(e,t,i,r,s,o,a,c,l,h,u,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/_r.setFromMatrixColumn(e,0).length(),s=1/_r.setFromMatrixColumn(e,1).length(),o=1/_r.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ZC,e,$C)}lookAt(e,t,i){let r=this.elements;return nn.subVectors(e,t),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),gi.crossVectors(i,nn),gi.lengthSq()===0&&(Math.abs(i.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),gi.crossVectors(i,nn)),gi.normalize(),Uo.crossVectors(nn,gi),r[0]=gi.x,r[4]=Uo.x,r[8]=nn.x,r[1]=gi.y,r[5]=Uo.y,r[9]=nn.y,r[2]=gi.z,r[6]=Uo.z,r[10]=nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],w=i[3],M=i[7],v=i[11],P=i[15],E=r[0],b=r[4],T=r[8],_=r[12],y=r[1],R=r[5],D=r[9],N=r[13],U=r[2],V=r[6],L=r[10],Z=r[14],k=r[3],ee=r[7],re=r[11],ae=r[15];return s[0]=o*E+a*y+c*U+l*k,s[4]=o*b+a*R+c*V+l*ee,s[8]=o*T+a*D+c*L+l*re,s[12]=o*_+a*N+c*Z+l*ae,s[1]=h*E+u*y+f*U+d*k,s[5]=h*b+u*R+f*V+d*ee,s[9]=h*T+u*D+f*L+d*re,s[13]=h*_+u*N+f*Z+d*ae,s[2]=g*E+x*y+m*U+p*k,s[6]=g*b+x*R+m*V+p*ee,s[10]=g*T+x*D+m*L+p*re,s[14]=g*_+x*N+m*Z+p*ae,s[3]=w*E+M*y+v*U+P*k,s[7]=w*b+M*R+v*V+P*ee,s[11]=w*T+M*D+v*L+P*re,s[15]=w*_+M*N+v*Z+P*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+s*c*u-r*l*u-s*a*f+i*l*f+r*a*d-i*c*d)+x*(+t*c*d-t*l*f+s*o*f-r*o*d+r*l*h-s*c*h)+m*(+t*l*u-t*a*d-s*o*u+i*o*d+s*a*h-i*l*h)+p*(-r*a*h-t*c*u+t*a*f+r*o*u-i*o*f+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],w=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,M=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,v=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,P=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,E=t*w+i*M+r*v+s*P;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/E;return e[0]=w*b,e[1]=(x*f*s-u*m*s-x*r*d+i*m*d+u*r*p-i*f*p)*b,e[2]=(a*m*s-x*c*s+x*r*l-i*m*l-a*r*p+i*c*p)*b,e[3]=(u*c*s-a*f*s-u*r*l+i*f*l+a*r*d-i*c*d)*b,e[4]=M*b,e[5]=(h*m*s-g*f*s+g*r*d-t*m*d-h*r*p+t*f*p)*b,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*p-t*c*p)*b,e[7]=(o*f*s-h*c*s+h*r*l-t*f*l-o*r*d+t*c*d)*b,e[8]=v*b,e[9]=(g*u*s-h*x*s-g*i*d+t*x*d+h*i*p-t*u*p)*b,e[10]=(o*x*s-g*a*s+g*i*l-t*x*l-o*i*p+t*a*p)*b,e[11]=(h*a*s-o*u*s-h*i*l+t*u*l+o*i*d-t*a*d)*b,e[12]=P*b,e[13]=(h*x*r-g*u*r+g*i*f-t*x*f-h*i*m+t*u*m)*b,e[14]=(g*a*r-o*x*r-g*i*c+t*x*c+o*i*m-t*a*m)*b,e[15]=(o*u*r-h*a*r+h*i*c-t*u*c-o*i*f+t*a*f)*b,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+i,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,u=a+a,f=s*l,d=s*h,g=s*u,x=o*h,m=o*u,p=a*u,w=c*l,M=c*h,v=c*u,P=i.x,E=i.y,b=i.z;return r[0]=(1-(x+p))*P,r[1]=(d+v)*P,r[2]=(g-M)*P,r[3]=0,r[4]=(d-v)*E,r[5]=(1-(f+p))*E,r[6]=(m+w)*E,r[7]=0,r[8]=(g+M)*b,r[9]=(m-w)*b,r[10]=(1-(f+x))*b,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=_r.set(r[0],r[1],r[2]).length(),o=_r.set(r[4],r[5],r[6]).length(),a=_r.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Sn.copy(this);let l=1/s,h=1/o,u=1/a;return Sn.elements[0]*=l,Sn.elements[1]*=l,Sn.elements[2]*=l,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=u,Sn.elements[9]*=u,Sn.elements[10]*=u,t.setFromRotationMatrix(Sn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Qn){let c=this.elements,l=2*s/(t-e),h=2*s/(i-r),u=(t+e)/(t-e),f=(i+r)/(i-r),d,g;if(a===Qn)d=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===sa)d=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Qn){let c=this.elements,l=1/(t-e),h=1/(i-r),u=1/(o-s),f=(t+e)*l,d=(i+r)*h,g,x;if(a===Qn)g=(o+s)*u,x=-2*u;else if(a===sa)g=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},_r=new q,Sn=new St,ZC=new q(0,0,0),$C=new q(1,1,1),gi=new q,Uo=new q,nn=new q,Sp=new St,wp=new Tn,On=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Sp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wp.setFromEuler(this),this.setFromQuaternion(wp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var la=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},JC=0,bp=new q,yr=new Tn,Yn=new St,Oo=new q,Ts=new q,KC=new q,jC=new Tn,Ep=new q(1,0,0),Ap=new q(0,1,0),Tp=new q(0,0,1),Cp={type:"added"},QC={type:"removed"},Mr={type:"childadded",child:null},sl={type:"childremoved",child:null},kt=class n extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:JC++}),this.uuid=Wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new q,t=new On,i=new Tn,r=new q(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new St},normalMatrix:{value:new qe}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new la,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.multiply(yr),this}rotateOnWorldAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.premultiply(yr),this}rotateX(e){return this.rotateOnAxis(Ep,e)}rotateY(e){return this.rotateOnAxis(Ap,e)}rotateZ(e){return this.rotateOnAxis(Tp,e)}translateOnAxis(e,t){return bp.copy(e).applyQuaternion(this.quaternion),this.position.add(bp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ep,e)}translateY(e){return this.translateOnAxis(Ap,e)}translateZ(e){return this.translateOnAxis(Tp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Oo.copy(e):Oo.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Ts,Oo,this.up):Yn.lookAt(Oo,Ts,this.up),this.quaternion.setFromRotationMatrix(Yn),r&&(Yn.extractRotation(r.matrixWorld),yr.setFromRotationMatrix(Yn),this.quaternion.premultiply(yr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cp),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(QC),sl.child=e,this.dispatchEvent(sl),sl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cp),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,e,KC),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,jC,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};kt.DEFAULT_UP=new q(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wn=new q,Zn=new q,ol=new q,$n=new q,Sr=new q,wr=new q,Pp=new q,al=new q,cl=new q,ll=new q,hl=new Mt,ul=new Mt,fl=new Mt,Wi=class n{constructor(e=new q,t=new q,i=new q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),wn.subVectors(e,t),r.cross(wn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){wn.subVectors(r,t),Zn.subVectors(i,t),ol.subVectors(e,t);let o=wn.dot(wn),a=wn.dot(Zn),c=wn.dot(ol),l=Zn.dot(Zn),h=Zn.dot(ol),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,$n)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,$n.x),c.addScaledVector(o,$n.y),c.addScaledVector(a,$n.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return hl.setScalar(0),ul.setScalar(0),fl.setScalar(0),hl.fromBufferAttribute(e,t),ul.fromBufferAttribute(e,i),fl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(hl,s.x),o.addScaledVector(ul,s.y),o.addScaledVector(fl,s.z),o}static isFrontFacing(e,t,i,r){return wn.subVectors(i,t),Zn.subVectors(e,t),wn.cross(Zn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),wn.cross(Zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Sr.subVectors(r,i),wr.subVectors(s,i),al.subVectors(e,i);let c=Sr.dot(al),l=wr.dot(al);if(c<=0&&l<=0)return t.copy(i);cl.subVectors(e,r);let h=Sr.dot(cl),u=wr.dot(cl);if(h>=0&&u<=h)return t.copy(r);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(Sr,o);ll.subVectors(e,s);let d=Sr.dot(ll),g=wr.dot(ll);if(g>=0&&d<=g)return t.copy(s);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(wr,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Pp.subVectors(s,r),a=(u-h)/(u-h+(d-g)),t.copy(r).addScaledVector(Pp,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(i).addScaledVector(Sr,o).addScaledVector(wr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},Fo={h:0,s:0,l:0};function dl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ge=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Qe.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Qe.workingColorSpace){if(e=Yh(e,1),t=qt(t,0,1),i=qt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=dl(o,s,e+1/3),this.g=dl(o,s,e),this.b=dl(o,s,e-1/3)}return Qe.toWorkingColorSpace(this,r),this}setStyle(e,t=gn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gn){let i=Cm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=Lr(e.r),this.g=Lr(e.g),this.b=Lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gn){return Qe.fromWorkingColorSpace(zt.copy(this),e),Math.round(qt(zt.r*255,0,255))*65536+Math.round(qt(zt.g*255,0,255))*256+Math.round(qt(zt.b*255,0,255))}getHexString(e=gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.fromWorkingColorSpace(zt.copy(this),t);let i=zt.r,r=zt.g,s=zt.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.fromWorkingColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=gn){Qe.fromWorkingColorSpace(zt.copy(this),e);let t=zt.r,i=zt.g,r=zt.b;return e!==gn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(xi),this.setHSL(xi.h+e,xi.s+t,xi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(xi),e.getHSL(Fo);let i=Ls(xi.h,Fo.h,t),r=Ls(xi.s,Fo.s,t),s=Ls(xi.l,Fo.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zt=new Ge;Ge.NAMES=Cm;var eP=0,wi=class extends ni{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:eP++}),this.uuid=Wr(),this.name="",this.blending=Ir,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=El,this.blendDst=Al,this.blendEquation=Gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=up,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pr,this.stencilZFail=pr,this.stencilZPass=pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ir&&(i.blending=this.blending),this.side!==Si&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==El&&(i.blendSrc=this.blendSrc),this.blendDst!==Al&&(i.blendDst=this.blendDst),this.blendEquation!==Gi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ur&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==up&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==pr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==pr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ha=class extends wi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=fm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var bt=new q,Bo=new Oe,xn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=fp,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Bo.fromBufferAttribute(this,t),Bo.applyMatrix3(e),this.setXY(t,Bo.x,Bo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Cr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ht(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Cr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Cr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Cr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Cr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),i=Ht(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),i=Ht(i,this.array),r=Ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),i=Ht(i,this.array),r=Ht(r,this.array),s=Ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==fp&&(e.usage=this.usage),e}};var ua=class extends xn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var fa=class extends xn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Xt=class extends xn{constructor(e,t,i){super(new Float32Array(e),t,i)}},tP=0,mn=new St,pl=new kt,br=new q,rn=new Un,Cs=new Un,It=new q,Cn=class n extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tP++}),this.uuid=Wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tm(e)?fa:ua)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new qe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return mn.makeRotationFromQuaternion(e),this.applyMatrix4(mn),this}rotateX(e){return mn.makeRotationX(e),this.applyMatrix4(mn),this}rotateY(e){return mn.makeRotationY(e),this.applyMatrix4(mn),this}rotateZ(e){return mn.makeRotationZ(e),this.applyMatrix4(mn),this}translate(e,t,i){return mn.makeTranslation(e,t,i),this.applyMatrix4(mn),this}scale(e,t,i){return mn.makeScale(e,t,i),this.applyMatrix4(mn),this}lookAt(e){return pl.lookAt(e),pl.updateMatrix(),this.applyMatrix4(pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(i,3))}else{for(let i=0,r=t.count;i<r;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];rn.setFromBufferAttribute(s),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let i=this.boundingSphere.center;if(rn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Cs.setFromBufferAttribute(a),this.morphTargetsRelative?(It.addVectors(rn.min,Cs.min),rn.expandByPoint(It),It.addVectors(rn.max,Cs.max),rn.expandByPoint(It)):(rn.expandByPoint(Cs.min),rn.expandByPoint(Cs.max))}rn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)It.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(It));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)It.fromBufferAttribute(a,l),c&&(br.fromBufferAttribute(e,l),It.add(br)),r=Math.max(r,i.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<i.count;T++)a[T]=new q,c[T]=new q;let l=new q,h=new q,u=new q,f=new Oe,d=new Oe,g=new Oe,x=new q,m=new q;function p(T,_,y){l.fromBufferAttribute(i,T),h.fromBufferAttribute(i,_),u.fromBufferAttribute(i,y),f.fromBufferAttribute(s,T),d.fromBufferAttribute(s,_),g.fromBufferAttribute(s,y),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(R),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(R),a[T].add(x),a[_].add(x),a[y].add(x),c[T].add(m),c[_].add(m),c[y].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let T=0,_=w.length;T<_;++T){let y=w[T],R=y.start,D=y.count;for(let N=R,U=R+D;N<U;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let M=new q,v=new q,P=new q,E=new q;function b(T){P.fromBufferAttribute(r,T),E.copy(P);let _=a[T];M.copy(_),M.sub(P.multiplyScalar(P.dot(_))).normalize(),v.crossVectors(E,_);let R=v.dot(c[T])<0?-1:1;o.setXYZW(T,M.x,M.y,M.z,R)}for(let T=0,_=w.length;T<_;++T){let y=w[T],R=y.start,D=y.count;for(let N=R,U=R+D;N<U;N+=3)b(e.getX(N+0)),b(e.getX(N+1)),b(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new xn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let r=new q,s=new q,o=new q,a=new q,c=new q,l=new q,h=new q,u=new q;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new xn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rp=new St,zi=new kr,zo=new qr,Ip=new q,qo=new q,ko=new q,Vo=new q,ml=new q,Ho=new q,Dp=new q,Go=new q,sn=class extends kt{constructor(e=new Cn,t=new ha){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Ho.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],u=s[c];h!==0&&(ml.fromBufferAttribute(u,e),o?Ho.addScaledVector(ml,h):Ho.addScaledVector(ml.sub(t),h))}t.add(Ho)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),zo.copy(i.boundingSphere),zo.applyMatrix4(s),zi.copy(e.ray).recast(e.near),!(zo.containsPoint(zi.origin)===!1&&(zi.intersectSphere(zo,Ip)===null||zi.origin.distanceToSquared(Ip)>(e.far-e.near)**2))&&(Rp.copy(s).invert(),zi.copy(e.ray).applyMatrix4(Rp),!(i.boundingBox!==null&&zi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,zi)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],w=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=w,P=M;v<P;v+=3){let E=a.getX(v),b=a.getX(v+1),T=a.getX(v+2);r=Wo(this,p,e,i,l,h,u,E,b,T),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let w=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);r=Wo(this,o,e,i,l,h,u,w,M,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],w=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=w,P=M;v<P;v+=3){let E=v,b=v+1,T=v+2;r=Wo(this,p,e,i,l,h,u,E,b,T),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let w=m,M=m+1,v=m+2;r=Wo(this,o,e,i,l,h,u,w,M,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function nP(n,e,t,i,r,s,o,a){let c;if(e.side===Jt?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Si,a),c===null)return null;Go.copy(a),Go.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Go);return l<t.near||l>t.far?null:{distance:l,point:Go.clone(),object:n}}function Wo(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,qo),n.getVertexPosition(c,ko),n.getVertexPosition(l,Vo);let h=nP(n,e,t,i,qo,ko,Vo,Dp);if(h){let u=new q;Wi.getBarycoord(Dp,qo,ko,Vo,u),r&&(h.uv=Wi.getInterpolatedAttribute(r,a,c,l,u,new Oe)),s&&(h.uv1=Wi.getInterpolatedAttribute(s,a,c,l,u,new Oe)),o&&(h.normal=Wi.getInterpolatedAttribute(o,a,c,l,u,new q),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new q,materialIndex:0};Wi.getNormal(qo,ko,Vo,f.normal),h.face=f,h.barycoord=u}return h}var Fs=class n extends Cn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2));function g(x,m,p,w,M,v,P,E,b,T,_){let y=v/b,R=P/T,D=v/2,N=P/2,U=E/2,V=b+1,L=T+1,Z=0,k=0,ee=new q;for(let re=0;re<L;re++){let ae=re*R-N;for(let be=0;be<V;be++){let Ye=be*y-D;ee[x]=Ye*w,ee[m]=ae*M,ee[p]=U,l.push(ee.x,ee.y,ee.z),ee[x]=0,ee[m]=0,ee[p]=E>0?1:-1,h.push(ee.x,ee.y,ee.z),u.push(be/b),u.push(1-re/T),Z+=1}}for(let re=0;re<T;re++)for(let ae=0;ae<b;ae++){let be=f+ae+V*re,Ye=f+ae+V*(re+1),X=f+(ae+1)+V*(re+1),j=f+(ae+1)+V*re;c.push(be,Ye,j),c.push(Ye,X,j),k+=6}a.addGroup(d,k,_),d+=k,f+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Vr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Gt(n){let e={};for(let t=0;t<n.length;t++){let i=Vr(n[t]);for(let r in i)e[r]=i[r]}return e}function iP(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Pm(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var rP={clone:Vr,merge:Gt},sP=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,oP=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fn=class extends wi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sP,this.fragmentShader=oP,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vr(e.uniforms),this.uniformsGroups=iP(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},da=class extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=Qn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vi=new q,Lp=new Oe,Np=new Oe,Wt=class extends da{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Os*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ds*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Os*2*Math.atan(Math.tan(Ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vi.x,vi.y).multiplyScalar(-e/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vi.x,vi.y).multiplyScalar(-e/vi.z)}getViewSize(e,t){return this.getViewBounds(e,Lp,Np),t.subVectors(Np,Lp)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ds*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Er=-90,Ar=1,ph=class extends kt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Wt(Er,Ar,e,t);r.layers=this.layers,this.add(r);let s=new Wt(Er,Ar,e,t);s.layers=this.layers,this.add(s);let o=new Wt(Er,Ar,e,t);o.layers=this.layers,this.add(o);let a=new Wt(Er,Ar,e,t);a.layers=this.layers,this.add(a);let c=new Wt(Er,Ar,e,t);c.layers=this.layers,this.add(c);let l=new Wt(Er,Ar,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===Qn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===sa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},pa=class extends vn{constructor(e,t,i,r,s,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Or,super(e,t,i,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},mh=class extends ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new pa(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Nn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Fs(5,5,5),s=new Fn({name:"CubemapFromEquirect",uniforms:Vr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Jt,blending:yi});s.uniforms.tEquirect.value=t;let o=new sn(r,s),a=t.minFilter;return t.minFilter===Zi&&(t.minFilter=Nn),new ph(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},gl=new q,aP=new q,cP=new qe,bn=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=gl.subVectors(i,t).cross(aP.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(gl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||cP.getNormalMatrix(e),r=this.coplanarPoint(gl).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},qi=new qr,Xo=new q,Bs=class{constructor(e=new bn,t=new bn,i=new bn,r=new bn,s=new bn,o=new bn){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Qn){let i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],c=r[3],l=r[4],h=r[5],u=r[6],f=r[7],d=r[8],g=r[9],x=r[10],m=r[11],p=r[12],w=r[13],M=r[14],v=r[15];if(i[0].setComponents(c-s,f-l,m-d,v-p).normalize(),i[1].setComponents(c+s,f+l,m+d,v+p).normalize(),i[2].setComponents(c+o,f+h,m+g,v+w).normalize(),i[3].setComponents(c-o,f-h,m-g,v-w).normalize(),i[4].setComponents(c-a,f-u,m-x,v-M).normalize(),t===Qn)i[5].setComponents(c+a,f+u,m+x,v+M).normalize();else if(t===sa)i[5].setComponents(a,u,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){return qi.center.set(0,0,0),qi.radius=.7071067811865476,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Xo.x=r.normal.x>0?e.max.x:e.min.x,Xo.y=r.normal.y>0?e.max.y:e.min.y,Xo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Rm(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function lP(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var ma=class n extends Cn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let w=p*f-o;for(let M=0;M<l;M++){let v=M*u-s;g.push(v,-w,0),x.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let w=0;w<a;w++){let M=w+l*p,v=w+l*(p+1),P=w+1+l*(p+1),E=w+1+l*p;d.push(M,v,E),d.push(v,P,E)}this.setIndex(d),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(x,3)),this.setAttribute("uv",new Xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},hP=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uP=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,fP=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dP=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pP=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mP=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gP=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,xP=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vP=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,_P=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yP=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,MP=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,SP=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,wP=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bP=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,EP=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,AP=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,TP=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,CP=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,PP=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,RP=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,IP=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,DP=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,LP=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,NP=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,UP=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,OP=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,FP=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,BP=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zP=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qP="gl_FragColor = linearToOutputTexel( gl_FragColor );",kP=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,VP=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,HP=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,GP=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,WP=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,XP=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,YP=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ZP=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$P=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,JP=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,KP=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,jP=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,QP=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eR=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tR=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,nR=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,iR=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rR=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sR=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,oR=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,aR=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,cR=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lR=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,hR=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,uR=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fR=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dR=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pR=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mR=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gR=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xR=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vR=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,_R=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yR=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,MR=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,SR=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wR=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bR=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ER=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,AR=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,TR=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,CR=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,PR=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,RR=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,IR=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,DR=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,LR=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,NR=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,UR=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,OR=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,FR=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,BR=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,zR=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qR=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kR=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,VR=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,HR=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,GR=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,WR=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,XR=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,YR=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ZR=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,$R=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,JR=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,KR=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jR=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,QR=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,eI=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tI=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nI=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,iI=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,rI=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,sI=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,oI=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,aI=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,cI=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lI=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hI=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uI=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fI=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dI=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pI=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mI=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,gI=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,xI=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,vI=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,_I=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yI=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,MI=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,SI=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,wI=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,bI=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,EI=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,AI=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,TI=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,CI=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,PI=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,RI=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,II=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,DI=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,LI=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,NI=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,UI=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,OI=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,FI=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,BI=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zI=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qI=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,kI=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,VI=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,He={alphahash_fragment:hP,alphahash_pars_fragment:uP,alphamap_fragment:fP,alphamap_pars_fragment:dP,alphatest_fragment:pP,alphatest_pars_fragment:mP,aomap_fragment:gP,aomap_pars_fragment:xP,batching_pars_vertex:vP,batching_vertex:_P,begin_vertex:yP,beginnormal_vertex:MP,bsdfs:SP,iridescence_fragment:wP,bumpmap_pars_fragment:bP,clipping_planes_fragment:EP,clipping_planes_pars_fragment:AP,clipping_planes_pars_vertex:TP,clipping_planes_vertex:CP,color_fragment:PP,color_pars_fragment:RP,color_pars_vertex:IP,color_vertex:DP,common:LP,cube_uv_reflection_fragment:NP,defaultnormal_vertex:UP,displacementmap_pars_vertex:OP,displacementmap_vertex:FP,emissivemap_fragment:BP,emissivemap_pars_fragment:zP,colorspace_fragment:qP,colorspace_pars_fragment:kP,envmap_fragment:VP,envmap_common_pars_fragment:HP,envmap_pars_fragment:GP,envmap_pars_vertex:WP,envmap_physical_pars_fragment:nR,envmap_vertex:XP,fog_vertex:YP,fog_pars_vertex:ZP,fog_fragment:$P,fog_pars_fragment:JP,gradientmap_pars_fragment:KP,lightmap_pars_fragment:jP,lights_lambert_fragment:QP,lights_lambert_pars_fragment:eR,lights_pars_begin:tR,lights_toon_fragment:iR,lights_toon_pars_fragment:rR,lights_phong_fragment:sR,lights_phong_pars_fragment:oR,lights_physical_fragment:aR,lights_physical_pars_fragment:cR,lights_fragment_begin:lR,lights_fragment_maps:hR,lights_fragment_end:uR,logdepthbuf_fragment:fR,logdepthbuf_pars_fragment:dR,logdepthbuf_pars_vertex:pR,logdepthbuf_vertex:mR,map_fragment:gR,map_pars_fragment:xR,map_particle_fragment:vR,map_particle_pars_fragment:_R,metalnessmap_fragment:yR,metalnessmap_pars_fragment:MR,morphinstance_vertex:SR,morphcolor_vertex:wR,morphnormal_vertex:bR,morphtarget_pars_vertex:ER,morphtarget_vertex:AR,normal_fragment_begin:TR,normal_fragment_maps:CR,normal_pars_fragment:PR,normal_pars_vertex:RR,normal_vertex:IR,normalmap_pars_fragment:DR,clearcoat_normal_fragment_begin:LR,clearcoat_normal_fragment_maps:NR,clearcoat_pars_fragment:UR,iridescence_pars_fragment:OR,opaque_fragment:FR,packing:BR,premultiplied_alpha_fragment:zR,project_vertex:qR,dithering_fragment:kR,dithering_pars_fragment:VR,roughnessmap_fragment:HR,roughnessmap_pars_fragment:GR,shadowmap_pars_fragment:WR,shadowmap_pars_vertex:XR,shadowmap_vertex:YR,shadowmask_pars_fragment:ZR,skinbase_vertex:$R,skinning_pars_vertex:JR,skinning_vertex:KR,skinnormal_vertex:jR,specularmap_fragment:QR,specularmap_pars_fragment:eI,tonemapping_fragment:tI,tonemapping_pars_fragment:nI,transmission_fragment:iI,transmission_pars_fragment:rI,uv_pars_fragment:sI,uv_pars_vertex:oI,uv_vertex:aI,worldpos_vertex:cI,background_vert:lI,background_frag:hI,backgroundCube_vert:uI,backgroundCube_frag:fI,cube_vert:dI,cube_frag:pI,depth_vert:mI,depth_frag:gI,distanceRGBA_vert:xI,distanceRGBA_frag:vI,equirect_vert:_I,equirect_frag:yI,linedashed_vert:MI,linedashed_frag:SI,meshbasic_vert:wI,meshbasic_frag:bI,meshlambert_vert:EI,meshlambert_frag:AI,meshmatcap_vert:TI,meshmatcap_frag:CI,meshnormal_vert:PI,meshnormal_frag:RI,meshphong_vert:II,meshphong_frag:DI,meshphysical_vert:LI,meshphysical_frag:NI,meshtoon_vert:UI,meshtoon_frag:OI,points_vert:FI,points_frag:BI,shadow_vert:zI,shadow_frag:qI,sprite_vert:kI,sprite_frag:VI},se={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Ln={basic:{uniforms:Gt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Gt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Ge(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Gt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Gt([se.common,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.roughnessmap,se.metalnessmap,se.fog,se.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Gt([se.common,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.gradientmap,se.fog,se.lights,{emissive:{value:new Ge(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Gt([se.common,se.bumpmap,se.normalmap,se.displacementmap,se.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Gt([se.points,se.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Gt([se.common,se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Gt([se.common,se.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Gt([se.common,se.bumpmap,se.normalmap,se.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Gt([se.sprite,se.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:Gt([se.common,se.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:Gt([se.lights,se.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};Ln.physical={uniforms:Gt([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var Yo={r:0,b:0,g:0},ki=new On,HI=new St;function GI(n,e,t,i,r,s,o){let a=new Ge(0),c=s===!0?0:1,l,h,u=null,f=0,d=null;function g(w){let M=w.isScene===!0?w.background:null;return M&&M.isTexture&&(M=(w.backgroundBlurriness>0?t:e).get(M)),M}function x(w){let M=!1,v=g(w);v===null?p(a,c):v&&v.isColor&&(p(v,1),M=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(w,M){let v=g(M);v&&(v.isCubeTexture||v.mapping===Ra)?(h===void 0&&(h=new sn(new Fs(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:Vr(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,E,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),ki.copy(M.backgroundRotation),ki.x*=-1,ki.y*=-1,ki.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ki.y*=-1,ki.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(HI.makeRotationFromEuler(ki)),h.material.toneMapped=Qe.getTransfer(v.colorSpace)!==at,(u!==v||f!==v.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=n.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new sn(new ma(2,2),new Fn({name:"BackgroundMaterial",uniforms:Vr(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(v.colorSpace)!==at,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,d=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function p(w,M){w.getRGB(Yo,Pm(n)),i.buffers.color.setClear(Yo.r,Yo.g,Yo.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,p(a,c)},render:x,addToRenderList:m}}function WI(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(y,R,D,N,U){let V=!1,L=u(N,D,R);s!==L&&(s=L,l(s.object)),V=d(y,N,D,U),V&&g(y,N,D,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,v(y,R,D,N),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return n.createVertexArray()}function l(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,R,D){let N=D.wireframe===!0,U=i[y.id];U===void 0&&(U={},i[y.id]=U);let V=U[R.id];V===void 0&&(V={},U[R.id]=V);let L=V[N];return L===void 0&&(L=f(c()),V[N]=L),L}function f(y){let R=[],D=[],N=[];for(let U=0;U<t;U++)R[U]=0,D[U]=0,N[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:N,object:y,attributes:{},index:null}}function d(y,R,D,N){let U=s.attributes,V=R.attributes,L=0,Z=D.getAttributes();for(let k in Z)if(Z[k].location>=0){let re=U[k],ae=V[k];if(ae===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(ae=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(ae=y.instanceColor)),re===void 0||re.attribute!==ae||ae&&re.data!==ae.data)return!0;L++}return s.attributesNum!==L||s.index!==N}function g(y,R,D,N){let U={},V=R.attributes,L=0,Z=D.getAttributes();for(let k in Z)if(Z[k].location>=0){let re=V[k];re===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(re=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(re=y.instanceColor));let ae={};ae.attribute=re,re&&re.data&&(ae.data=re.data),U[k]=ae,L++}s.attributes=U,s.attributesNum=L,s.index=N}function x(){let y=s.newAttributes;for(let R=0,D=y.length;R<D;R++)y[R]=0}function m(y){p(y,0)}function p(y,R){let D=s.newAttributes,N=s.enabledAttributes,U=s.attributeDivisors;D[y]=1,N[y]===0&&(n.enableVertexAttribArray(y),N[y]=1),U[y]!==R&&(n.vertexAttribDivisor(y,R),U[y]=R)}function w(){let y=s.newAttributes,R=s.enabledAttributes;for(let D=0,N=R.length;D<N;D++)R[D]!==y[D]&&(n.disableVertexAttribArray(D),R[D]=0)}function M(y,R,D,N,U,V,L){L===!0?n.vertexAttribIPointer(y,R,D,U,V):n.vertexAttribPointer(y,R,D,N,U,V)}function v(y,R,D,N){x();let U=N.attributes,V=D.getAttributes(),L=R.defaultAttributeValues;for(let Z in V){let k=V[Z];if(k.location>=0){let ee=U[Z];if(ee===void 0&&(Z==="instanceMatrix"&&y.instanceMatrix&&(ee=y.instanceMatrix),Z==="instanceColor"&&y.instanceColor&&(ee=y.instanceColor)),ee!==void 0){let re=ee.normalized,ae=ee.itemSize,be=e.get(ee);if(be===void 0)continue;let Ye=be.buffer,X=be.type,j=be.bytesPerElement,de=X===n.INT||X===n.UNSIGNED_INT||ee.gpuType===kh;if(ee.isInterleavedBufferAttribute){let oe=ee.data,Ee=oe.stride,Le=ee.offset;if(oe.isInstancedInterleavedBuffer){for(let ke=0;ke<k.locationSize;ke++)p(k.location+ke,oe.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let ke=0;ke<k.locationSize;ke++)m(k.location+ke);n.bindBuffer(n.ARRAY_BUFFER,Ye);for(let ke=0;ke<k.locationSize;ke++)M(k.location+ke,ae/k.locationSize,X,re,Ee*j,(Le+ae/k.locationSize*ke)*j,de)}else{if(ee.isInstancedBufferAttribute){for(let oe=0;oe<k.locationSize;oe++)p(k.location+oe,ee.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let oe=0;oe<k.locationSize;oe++)m(k.location+oe);n.bindBuffer(n.ARRAY_BUFFER,Ye);for(let oe=0;oe<k.locationSize;oe++)M(k.location+oe,ae/k.locationSize,X,re,ae*j,ae/k.locationSize*oe*j,de)}}else if(L!==void 0){let re=L[Z];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(k.location,re);break;case 3:n.vertexAttrib3fv(k.location,re);break;case 4:n.vertexAttrib4fv(k.location,re);break;default:n.vertexAttrib1fv(k.location,re)}}}}w()}function P(){T();for(let y in i){let R=i[y];for(let D in R){let N=R[D];for(let U in N)h(N[U].object),delete N[U];delete R[D]}delete i[y]}}function E(y){if(i[y.id]===void 0)return;let R=i[y.id];for(let D in R){let N=R[D];for(let U in N)h(N[U].object),delete N[U];delete R[D]}delete i[y.id]}function b(y){for(let R in i){let D=i[R];if(D[y.id]===void 0)continue;let N=D[y.id];for(let U in N)h(N[U].object),delete N[U];delete D[y.id]}}function T(){_(),o=!0,s!==r&&(s=r,l(s.object))}function _(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:_,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:m,disableUnusedAttributes:w}}function XI(n,e,t){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,i,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function YI(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(b){return!(b!==En&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let T=b===ks&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==ti&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==jn&&!T)}function c(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:P,maxSamples:E}}function ZI(n){let e=this,t=null,i=0,r=!1,s=!1,o=new bn,a=new qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||r;return r=f,i=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):l();else{let w=s?0:i,M=w*4,v=p.clippingState||null;c.value=v,v=h(g,f,M,d);for(let P=0;P!==M;++P)v[P]=t[P];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=d;M!==x;++M,v+=4)o.copy(u[M]).applyMatrix4(w,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function $I(n){let e=new WeakMap;function t(o,a){return a===Nl?o.mapping=Or:a===Ul&&(o.mapping=Fr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Nl||a===Ul)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new mh(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var ga=class extends da{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Pr=4,Up=[.125,.215,.35,.446,.526,.582],Xi=20,xl=new ga,Op=new Ge,vl=null,_l=0,yl=0,Ml=!1,Hi=(1+Math.sqrt(5))/2,Tr=1/Hi,Fp=[new q(-Hi,Tr,0),new q(Hi,Tr,0),new q(-Tr,0,Hi),new q(Tr,0,Hi),new q(0,Hi,-Tr),new q(0,Hi,Tr),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],xa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){vl=this._renderer.getRenderTarget(),_l=this._renderer.getActiveCubeFace(),yl=this._renderer.getActiveMipmapLevel(),Ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(vl,_l,yl),this._renderer.xr.enabled=Ml,e.scissorTest=!1,Zo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Or||e.mapping===Fr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vl=this._renderer.getRenderTarget(),_l=this._renderer.getActiveCubeFace(),yl=this._renderer.getActiveMipmapLevel(),Ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:ks,format:En,colorSpace:Gr,depthBuffer:!1},r=Bp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bp(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=JI(s)),this._blurMaterial=KI(s,e,t)}return r}_compileMaterial(e){let t=new sn(this._lodPlanes[0],e);this._renderer.compile(t,xl)}_sceneToCubeUV(e,t,i,r){let a=new Wt(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Op),h.toneMapping=Mi,h.autoClear=!1;let d=new ha({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),g=new sn(new Fs,d),x=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,x=!0):(d.color.copy(Op),x=!0);for(let p=0;p<6;p++){let w=p%3;w===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):w===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let M=this._cubeSize;Zo(r,w*M,p>2?M:0,M,M),h.setRenderTarget(r),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Or||e.mapping===Fr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=qp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zp());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new sn(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Zo(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,xl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Fp[(r-s-1)%Fp.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new sn(this._lodPlanes[r],l),f=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Xi-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):Xi;m>Xi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Xi}`);let p=[],w=0;for(let b=0;b<Xi;++b){let T=b/x,_=Math.exp(-T*T/2);p.push(_),b===0?w+=_:b<m&&(w+=2*_)}for(let b=0;b<p.length;b++)p[b]=p[b]/w;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-i;let v=this._sizeLods[r],P=3*v*(r>M-Pr?r-M+Pr:0),E=4*(this._cubeSize-v);Zo(t,P,E,3*v,2*v),c.setRenderTarget(t),c.render(u,xl)}};function JI(n){let e=[],t=[],i=[],r=n,s=n-Pr+1+Up.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>n-Pr?c=Up[o-n+Pr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,w=new Float32Array(x*g*d),M=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let E=0;E<d;E++){let b=E%3*2/3-1,T=E>2?0:-1,_=[b,T,0,b+2/3,T,0,b+2/3,T+1,0,b,T,0,b+2/3,T+1,0,b,T+1,0];w.set(_,x*g*E),M.set(f,m*g*E);let y=[E,E,E,E,E,E];v.set(y,p*g*E)}let P=new Cn;P.setAttribute("position",new xn(w,x)),P.setAttribute("uv",new xn(M,m)),P.setAttribute("faceIndex",new xn(v,p)),e.push(P),r>Pr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Bp(n,e,t){let i=new ii(n,e,t);return i.texture.mapping=Ra,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Zo(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function KI(n,e,t){let i=new Float32Array(Xi),r=new q(0,1,0);return new Fn({name:"SphericalGaussianBlur",defines:{n:Xi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Zh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function zp(){return new Fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function qp(){return new Fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Zh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function jI(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Nl||c===Ul,h=c===Or||c===Fr;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new xa(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&r(d)?(t===null&&(t=new xa(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function QI(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Rs("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function e5(n,e,t,i){let r={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)e.remove(x[m])}f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let g in f)e.update(f[g],n.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let x=d[g];for(let m=0,p=x.length;m<p;m++)e.update(x[m],n.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let w=d.array;x=d.version;for(let M=0,v=w.length;M<v;M+=3){let P=w[M+0],E=w[M+1],b=w[M+2];f.push(P,E,E,b,b,P)}}else if(g!==void 0){let w=g.array;x=g.version;for(let M=0,v=w.length/3-1;M<v;M+=3){let P=M+0,E=M+1,b=M+2;f.push(P,E,E,b,b,P)}}else return;let m=new(Tm(f)?fa:ua)(f,1);m.version=x;let p=s.get(u);p&&e.remove(p),s.set(u,m)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function t5(n,e,t){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,s,f*o),t.update(d,i,1)}function l(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,s,f*o,g),t.update(d,i,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,i,1)}function u(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,s,f,0,x,0,g);let p=0;for(let w=0;w<g;w++)p+=d[w]*x[w];t.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function n5(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function i5(n,e,t){let i=new WeakMap,r=new Mt;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let _=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",_)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let v=a.attributes.position.count*M,P=1;v>e.maxTextureSize&&(P=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*P*4*u),b=new ca(E,v,P,u);b.type=jn,b.needsUpdate=!0;let T=M*4;for(let y=0;y<u;y++){let R=m[y],D=p[y],N=w[y],U=v*P*4*y;for(let V=0;V<R.count;V++){let L=V*T;d===!0&&(r.fromBufferAttribute(R,V),E[U+L+0]=r.x,E[U+L+1]=r.y,E[U+L+2]=r.z,E[U+L+3]=0),g===!0&&(r.fromBufferAttribute(D,V),E[U+L+4]=r.x,E[U+L+5]=r.y,E[U+L+6]=r.z,E[U+L+7]=0),x===!0&&(r.fromBufferAttribute(N,V),E[U+L+8]=r.x,E[U+L+9]=r.y,E[U+L+10]=r.z,E[U+L+11]=N.itemSize===4?r.w:1)}}f={count:u,texture:b,size:new Oe(v,P)},i.set(a,f),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function r5(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return u}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var va=class extends vn{constructor(e,t,i,r,s,o,a,c,l,h=Dr){if(h!==Dr&&h!==zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Dr&&(i=$i),i===void 0&&h===zr&&(i=Br),super(null,r,s,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:An,this.minFilter=c!==void 0?c:An,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Im=new vn,kp=new va(1,1),Dm=new ca,Lm=new dh,Nm=new pa,Vp=[],Hp=[],Gp=new Float32Array(16),Wp=new Float32Array(9),Xp=new Float32Array(4);function Xr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Vp[r];if(s===void 0&&(s=new Float32Array(r),Vp[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Ct(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Pt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Da(n,e){let t=Hp[e];t===void 0&&(t=new Int32Array(e),Hp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function s5(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function o5(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;n.uniform2fv(this.addr,e),Pt(t,e)}}function a5(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;n.uniform3fv(this.addr,e),Pt(t,e)}}function c5(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;n.uniform4fv(this.addr,e),Pt(t,e)}}function l5(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,i))return;Xp.set(i),n.uniformMatrix2fv(this.addr,!1,Xp),Pt(t,i)}}function h5(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,i))return;Wp.set(i),n.uniformMatrix3fv(this.addr,!1,Wp),Pt(t,i)}}function u5(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,i))return;Gp.set(i),n.uniformMatrix4fv(this.addr,!1,Gp),Pt(t,i)}}function f5(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function d5(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;n.uniform2iv(this.addr,e),Pt(t,e)}}function p5(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;n.uniform3iv(this.addr,e),Pt(t,e)}}function m5(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;n.uniform4iv(this.addr,e),Pt(t,e)}}function g5(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function x5(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;n.uniform2uiv(this.addr,e),Pt(t,e)}}function v5(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;n.uniform3uiv(this.addr,e),Pt(t,e)}}function _5(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;n.uniform4uiv(this.addr,e),Pt(t,e)}}function y5(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(kp.compareFunction=Em,s=kp):s=Im,t.setTexture2D(e||s,r)}function M5(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Lm,r)}function S5(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Nm,r)}function w5(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Dm,r)}function b5(n){switch(n){case 5126:return s5;case 35664:return o5;case 35665:return a5;case 35666:return c5;case 35674:return l5;case 35675:return h5;case 35676:return u5;case 5124:case 35670:return f5;case 35667:case 35671:return d5;case 35668:case 35672:return p5;case 35669:case 35673:return m5;case 5125:return g5;case 36294:return x5;case 36295:return v5;case 36296:return _5;case 35678:case 36198:case 36298:case 36306:case 35682:return y5;case 35679:case 36299:case 36307:return M5;case 35680:case 36300:case 36308:case 36293:return S5;case 36289:case 36303:case 36311:case 36292:return w5}}function E5(n,e){n.uniform1fv(this.addr,e)}function A5(n,e){let t=Xr(e,this.size,2);n.uniform2fv(this.addr,t)}function T5(n,e){let t=Xr(e,this.size,3);n.uniform3fv(this.addr,t)}function C5(n,e){let t=Xr(e,this.size,4);n.uniform4fv(this.addr,t)}function P5(n,e){let t=Xr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function R5(n,e){let t=Xr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function I5(n,e){let t=Xr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function D5(n,e){n.uniform1iv(this.addr,e)}function L5(n,e){n.uniform2iv(this.addr,e)}function N5(n,e){n.uniform3iv(this.addr,e)}function U5(n,e){n.uniform4iv(this.addr,e)}function O5(n,e){n.uniform1uiv(this.addr,e)}function F5(n,e){n.uniform2uiv(this.addr,e)}function B5(n,e){n.uniform3uiv(this.addr,e)}function z5(n,e){n.uniform4uiv(this.addr,e)}function q5(n,e,t){let i=this.cache,r=e.length,s=Da(t,r);Ct(i,s)||(n.uniform1iv(this.addr,s),Pt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Im,s[o])}function k5(n,e,t){let i=this.cache,r=e.length,s=Da(t,r);Ct(i,s)||(n.uniform1iv(this.addr,s),Pt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Lm,s[o])}function V5(n,e,t){let i=this.cache,r=e.length,s=Da(t,r);Ct(i,s)||(n.uniform1iv(this.addr,s),Pt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Nm,s[o])}function H5(n,e,t){let i=this.cache,r=e.length,s=Da(t,r);Ct(i,s)||(n.uniform1iv(this.addr,s),Pt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Dm,s[o])}function G5(n){switch(n){case 5126:return E5;case 35664:return A5;case 35665:return T5;case 35666:return C5;case 35674:return P5;case 35675:return R5;case 35676:return I5;case 5124:case 35670:return D5;case 35667:case 35671:return L5;case 35668:case 35672:return N5;case 35669:case 35673:return U5;case 5125:return O5;case 36294:return F5;case 36295:return B5;case 36296:return z5;case 35678:case 36198:case 36298:case 36306:case 35682:return q5;case 35679:case 36299:case 36307:return k5;case 35680:case 36300:case 36308:case 36293:return V5;case 36289:case 36303:case 36311:case 36292:return H5}}var gh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=b5(t.type)}},xh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=G5(t.type)}},vh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Sl=/(\w+)(\])?(\[|\.)?/g;function Yp(n,e){n.seq.push(e),n.map[e.id]=e}function W5(n,e,t){let i=n.name,r=i.length;for(Sl.lastIndex=0;;){let s=Sl.exec(i),o=Sl.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Yp(t,l===void 0?new gh(a,n,e):new xh(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new vh(a),Yp(t,u)),t=u}}}var Nr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);W5(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function Zp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var X5=37297,Y5=0;function Z5(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var $p=new qe;function $5(n){Qe._getMatrix($p,Qe.workingColorSpace,n);let e=`mat3( ${$p.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(n)){case Ia:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Jp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Z5(n.getShaderSource(e),o)}else return r}function J5(n,e){let t=$5(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function K5(n,e){let t;switch(e){case aC:t="Linear";break;case cC:t="Reinhard";break;case lC:t="Cineon";break;case hC:t="ACESFilmic";break;case fC:t="AgX";break;case dC:t="Neutral";break;case uC:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var $o=new q;function j5(){Qe.getLuminanceCoefficients($o);let n=$o.x.toFixed(4),e=$o.y.toFixed(4),t=$o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q5(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Is).join(`
`)}function eD(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function tD(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Is(n){return n!==""}function Kp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var nD=/^[ \t]*#include +<([\w\d./]+)>/gm;function _h(n){return n.replace(nD,rD)}var iD=new Map;function rD(n,e){let t=He[e];if(t===void 0){let i=iD.get(e);if(i!==void 0)t=He[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return _h(t)}var sD=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qp(n){return n.replace(sD,oD)}function oD(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function em(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function aD(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===um?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===q3?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Jn&&(e="SHADOWMAP_TYPE_VSM"),e}function cD(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Or:case Fr:e="ENVMAP_TYPE_CUBE";break;case Ra:e="ENVMAP_TYPE_CUBE_UV";break}return e}function lD(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Fr:e="ENVMAP_MODE_REFRACTION";break}return e}function hD(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case fm:e="ENVMAP_BLENDING_MULTIPLY";break;case sC:e="ENVMAP_BLENDING_MIX";break;case oC:e="ENVMAP_BLENDING_ADD";break}return e}function uD(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function fD(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=aD(t),l=cD(t),h=lD(t),u=hD(t),f=uD(t),d=Q5(t),g=eD(s),x=r.createProgram(),m,p,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Is).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Is).join(`
`),p.length>0&&(p+=`
`)):(m=[em(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Is).join(`
`),p=[em(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mi?"#define TONE_MAPPING":"",t.toneMapping!==Mi?He.tonemapping_pars_fragment:"",t.toneMapping!==Mi?K5("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,J5("linearToOutputTexel",t.outputColorSpace),j5(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Is).join(`
`)),o=_h(o),o=Kp(o,t),o=jp(o,t),a=_h(a),a=Kp(a,t),a=jp(a,t),o=Qp(o),a=Qp(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===dp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===dp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=w+m+o,v=w+p+a,P=Zp(r,r.VERTEX_SHADER,M),E=Zp(r,r.FRAGMENT_SHADER,v);r.attachShader(x,P),r.attachShader(x,E),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function b(R){if(n.debug.checkShaderErrors){let D=r.getProgramInfoLog(x).trim(),N=r.getShaderInfoLog(P).trim(),U=r.getShaderInfoLog(E).trim(),V=!0,L=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,P,E);else{let Z=Jp(r,P,"vertex"),k=Jp(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+Z+`
`+k)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(N===""||U==="")&&(L=!1);L&&(R.diagnostics={runnable:V,programLog:D,vertexShader:{log:N,prefix:m},fragmentShader:{log:U,prefix:p}})}r.deleteShader(P),r.deleteShader(E),T=new Nr(r,x),_=tD(r,x)}let T;this.getUniforms=function(){return T===void 0&&b(this),T};let _;this.getAttributes=function(){return _===void 0&&b(this),_};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(x,X5)),y},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Y5++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=E,this}var dD=0,yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Mh(e),t.set(e,i)),i}},Mh=class{constructor(e){this.id=dD++,this.code=e,this.usedTimes=0}};function pD(n,e,t,i,r,s,o){let a=new la,c=new yh,l=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,y,R,D,N){let U=D.fog,V=N.geometry,L=_.isMeshStandardMaterial?D.environment:null,Z=(_.isMeshStandardMaterial?t:e).get(_.envMap||L),k=Z&&Z.mapping===Ra?Z.image.height:null,ee=g[_.type];_.precision!==null&&(d=r.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let re=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ae=re!==void 0?re.length:0,be=0;V.morphAttributes.position!==void 0&&(be=1),V.morphAttributes.normal!==void 0&&(be=2),V.morphAttributes.color!==void 0&&(be=3);let Ye,X,j,de;if(ee){let st=Ln[ee];Ye=st.vertexShader,X=st.fragmentShader}else Ye=_.vertexShader,X=_.fragmentShader,c.update(_),j=c.getVertexShaderID(_),de=c.getFragmentShaderID(_);let oe=n.getRenderTarget(),Ee=n.state.buffers.depth.getReversed(),Le=N.isInstancedMesh===!0,ke=N.isBatchedMesh===!0,ht=!!_.map,Ze=!!_.matcap,dt=!!Z,F=!!_.aoMap,dn=!!_.lightMap,$e=!!_.bumpMap,Je=!!_.normalMap,Te=!!_.displacementMap,pt=!!_.emissiveMap,Ae=!!_.metalnessMap,I=!!_.roughnessMap,A=_.anisotropy>0,H=_.clearcoat>0,J=_.dispersion>0,Q=_.iridescence>0,$=_.sheen>0,Se=_.transmission>0,le=A&&!!_.anisotropyMap,pe=H&&!!_.clearcoatMap,je=H&&!!_.clearcoatNormalMap,te=H&&!!_.clearcoatRoughnessMap,me=Q&&!!_.iridescenceMap,Pe=Q&&!!_.iridescenceThicknessMap,De=$&&!!_.sheenColorMap,ge=$&&!!_.sheenRoughnessMap,Ke=!!_.specularMap,Ve=!!_.specularColorMap,ut=!!_.specularIntensityMap,O=Se&&!!_.transmissionMap,ce=Se&&!!_.thicknessMap,Y=!!_.gradientMap,K=!!_.alphaMap,fe=_.alphaTest>0,he=!!_.alphaHash,Be=!!_.extensions,yt=Mi;_.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(yt=n.toneMapping);let Ft={shaderID:ee,shaderType:_.type,shaderName:_.name,vertexShader:Ye,fragmentShader:X,defines:_.defines,customVertexShaderID:j,customFragmentShaderID:de,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:ke,batchingColor:ke&&N._colorsTexture!==null,instancing:Le,instancingColor:Le&&N.instanceColor!==null,instancingMorph:Le&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:oe===null?n.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Gr,alphaToCoverage:!!_.alphaToCoverage,map:ht,matcap:Ze,envMap:dt,envMapMode:dt&&Z.mapping,envMapCubeUVHeight:k,aoMap:F,lightMap:dn,bumpMap:$e,normalMap:Je,displacementMap:f&&Te,emissiveMap:pt,normalMapObjectSpace:Je&&_.normalMapType===xC,normalMapTangentSpace:Je&&_.normalMapType===bm,metalnessMap:Ae,roughnessMap:I,anisotropy:A,anisotropyMap:le,clearcoat:H,clearcoatMap:pe,clearcoatNormalMap:je,clearcoatRoughnessMap:te,dispersion:J,iridescence:Q,iridescenceMap:me,iridescenceThicknessMap:Pe,sheen:$,sheenColorMap:De,sheenRoughnessMap:ge,specularMap:Ke,specularColorMap:Ve,specularIntensityMap:ut,transmission:Se,transmissionMap:O,thicknessMap:ce,gradientMap:Y,opaque:_.transparent===!1&&_.blending===Ir&&_.alphaToCoverage===!1,alphaMap:K,alphaTest:fe,alphaHash:he,combine:_.combine,mapUv:ht&&x(_.map.channel),aoMapUv:F&&x(_.aoMap.channel),lightMapUv:dn&&x(_.lightMap.channel),bumpMapUv:$e&&x(_.bumpMap.channel),normalMapUv:Je&&x(_.normalMap.channel),displacementMapUv:Te&&x(_.displacementMap.channel),emissiveMapUv:pt&&x(_.emissiveMap.channel),metalnessMapUv:Ae&&x(_.metalnessMap.channel),roughnessMapUv:I&&x(_.roughnessMap.channel),anisotropyMapUv:le&&x(_.anisotropyMap.channel),clearcoatMapUv:pe&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:je&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:De&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:ge&&x(_.sheenRoughnessMap.channel),specularMapUv:Ke&&x(_.specularMap.channel),specularColorMapUv:Ve&&x(_.specularColorMap.channel),specularIntensityMapUv:ut&&x(_.specularIntensityMap.channel),transmissionMapUv:O&&x(_.transmissionMap.channel),thicknessMapUv:ce&&x(_.thicknessMap.channel),alphaMapUv:K&&x(_.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Je||A),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(ht||K),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ee,skinning:N.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:be,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:yt,decodeVideoTexture:ht&&_.map.isVideoTexture===!0&&Qe.getTransfer(_.map.colorSpace)===at,decodeVideoTextureEmissive:pt&&_.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(_.emissiveMap.colorSpace)===at,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Kn,flipSided:_.side===Jt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Be&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&_.extensions.multiDraw===!0||ke)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ft.vertexUv1s=l.has(1),Ft.vertexUv2s=l.has(2),Ft.vertexUv3s=l.has(3),l.clear(),Ft}function p(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)y.push(R),y.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(w(y,_),M(y,_),y.push(n.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function w(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function M(_,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),_.push(a.mask)}function v(_){let y=g[_.type],R;if(y){let D=Ln[y];R=rP.clone(D.uniforms)}else R=_.uniforms;return R}function P(_,y){let R;for(let D=0,N=h.length;D<N;D++){let U=h[D];if(U.cacheKey===y){R=U,++R.usedTimes;break}}return R===void 0&&(R=new fD(n,y,_,s),h.push(R)),R}function E(_){if(--_.usedTimes===0){let y=h.indexOf(_);h[y]=h[h.length-1],h.pop(),_.destroy()}}function b(_){c.remove(_)}function T(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:P,releaseProgram:E,releaseShaderCache:b,programs:h,dispose:T}}function mD(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function gD(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function tm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function nm(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(u,f,d,g,x,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):t.push(p)}function c(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||gD),i.length>1&&i.sort(f||tm),r.length>1&&r.sort(f||tm)}function h(){for(let u=e,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function xD(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new nm,n.set(i,[o])):r>=s.length?(o=new nm,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function vD(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new q,color:new Ge};break;case"SpotLight":t={position:new q,direction:new q,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new q,halfWidth:new q,halfHeight:new q};break}return n[e.id]=t,t}}}function _D(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var yD=0;function MD(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function SD(n){let e=new vD,t=_D(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new q);let r=new q,s=new St,o=new St;function a(l){let h=0,u=0,f=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,w=0,M=0,v=0,P=0,E=0,b=0;l.sort(MD);for(let _=0,y=l.length;_<y;_++){let R=l[_],D=R.color,N=R.intensity,U=R.distance,V=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=D.r*N,u+=D.g*N,f+=D.b*N;else if(R.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(R.sh.coefficients[L],N);b++}else if(R.isDirectionalLight){let L=e.get(R);if(L.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Z=R.shadow,k=t.get(R);k.shadowIntensity=Z.intensity,k.shadowBias=Z.bias,k.shadowNormalBias=Z.normalBias,k.shadowRadius=Z.radius,k.shadowMapSize=Z.mapSize,i.directionalShadow[d]=k,i.directionalShadowMap[d]=V,i.directionalShadowMatrix[d]=R.shadow.matrix,w++}i.directional[d]=L,d++}else if(R.isSpotLight){let L=e.get(R);L.position.setFromMatrixPosition(R.matrixWorld),L.color.copy(D).multiplyScalar(N),L.distance=U,L.coneCos=Math.cos(R.angle),L.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),L.decay=R.decay,i.spot[x]=L;let Z=R.shadow;if(R.map&&(i.spotLightMap[P]=R.map,P++,Z.updateMatrices(R),R.castShadow&&E++),i.spotLightMatrix[x]=Z.matrix,R.castShadow){let k=t.get(R);k.shadowIntensity=Z.intensity,k.shadowBias=Z.bias,k.shadowNormalBias=Z.normalBias,k.shadowRadius=Z.radius,k.shadowMapSize=Z.mapSize,i.spotShadow[x]=k,i.spotShadowMap[x]=V,v++}x++}else if(R.isRectAreaLight){let L=e.get(R);L.color.copy(D).multiplyScalar(N),L.halfWidth.set(R.width*.5,0,0),L.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=L,m++}else if(R.isPointLight){let L=e.get(R);if(L.color.copy(R.color).multiplyScalar(R.intensity),L.distance=R.distance,L.decay=R.decay,R.castShadow){let Z=R.shadow,k=t.get(R);k.shadowIntensity=Z.intensity,k.shadowBias=Z.bias,k.shadowNormalBias=Z.normalBias,k.shadowRadius=Z.radius,k.shadowMapSize=Z.mapSize,k.shadowCameraNear=Z.camera.near,k.shadowCameraFar=Z.camera.far,i.pointShadow[g]=k,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=R.shadow.matrix,M++}i.point[g]=L,g++}else if(R.isHemisphereLight){let L=e.get(R);L.skyColor.copy(R.color).multiplyScalar(N),L.groundColor.copy(R.groundColor).multiplyScalar(N),i.hemi[p]=L,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=se.LTC_FLOAT_1,i.rectAreaLTC2=se.LTC_FLOAT_2):(i.rectAreaLTC1=se.LTC_HALF_1,i.rectAreaLTC2=se.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let T=i.hash;(T.directionalLength!==d||T.pointLength!==g||T.spotLength!==x||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==w||T.numPointShadows!==M||T.numSpotShadows!==v||T.numSpotMaps!==P||T.numLightProbes!==b)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=v+P-E,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=b,T.directionalLength=d,T.pointLength=g,T.spotLength=x,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=w,T.numPointShadows=M,T.numSpotShadows=v,T.numSpotMaps=P,T.numLightProbes=b,i.version=yD++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,w=l.length;p<w;p++){let M=l[p];if(M.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),u++}else if(M.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(M.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function im(n){let e=new SD(n),t=[],i=[];function r(h){l.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function wD(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new im(n),e.set(r,[a])):s>=o.length?(a=new im(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Sh=class extends wi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=mC,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wh=class extends wi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},bD=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ED=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function AD(n,e,t){let i=new Bs,r=new Oe,s=new Oe,o=new Mt,a=new Sh({depthPacking:gC}),c=new wh,l={},h=t.maxTextureSize,u={[Si]:Jt,[Jt]:Si,[Kn]:Kn},f=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:bD,fragmentShader:ED}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Cn;g.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new sn(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=um;let p=this.type;this.render=function(E,b,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let _=n.getRenderTarget(),y=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),D=n.state;D.setBlending(yi),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=p!==Jn&&this.type===Jn,U=p===Jn&&this.type!==Jn;for(let V=0,L=E.length;V<L;V++){let Z=E[V],k=Z.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);let ee=k.getFrameExtents();if(r.multiply(ee),s.copy(k.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ee.x),r.x=s.x*ee.x,k.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ee.y),r.y=s.y*ee.y,k.mapSize.y=s.y)),k.map===null||N===!0||U===!0){let ae=this.type!==Jn?{minFilter:An,magFilter:An}:{};k.map!==null&&k.map.dispose(),k.map=new ii(r.x,r.y,ae),k.map.texture.name=Z.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let re=k.getViewportCount();for(let ae=0;ae<re;ae++){let be=k.getViewport(ae);o.set(s.x*be.x,s.y*be.y,s.x*be.z,s.y*be.w),D.viewport(o),k.updateMatrices(Z,ae),i=k.getFrustum(),v(b,T,k.camera,Z,this.type)}k.isPointLightShadow!==!0&&this.type===Jn&&w(k,T),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(_,y,R)};function w(E,b){let T=e.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ii(r.x,r.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(b,null,T,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(b,null,T,d,x,null)}function M(E,b,T,_){let y=null,R=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)y=R;else if(y=T.isPointLight===!0?c:a,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let D=y.uuid,N=b.uuid,U=l[D];U===void 0&&(U={},l[D]=U);let V=U[N];V===void 0&&(V=y.clone(),U[N]=V,b.addEventListener("dispose",P)),y=V}if(y.visible=b.visible,y.wireframe=b.wireframe,_===Jn?y.side=b.shadowSide!==null?b.shadowSide:b.side:y.side=b.shadowSide!==null?b.shadowSide:u[b.side],y.alphaMap=b.alphaMap,y.alphaTest=b.alphaTest,y.map=b.map,y.clipShadows=b.clipShadows,y.clippingPlanes=b.clippingPlanes,y.clipIntersection=b.clipIntersection,y.displacementMap=b.displacementMap,y.displacementScale=b.displacementScale,y.displacementBias=b.displacementBias,y.wireframeLinewidth=b.wireframeLinewidth,y.linewidth=b.linewidth,T.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let D=n.properties.get(y);D.light=T}return y}function v(E,b,T,_,y){if(E.visible===!1)return;if(E.layers.test(b.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===Jn)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let N=e.update(E),U=E.material;if(Array.isArray(U)){let V=N.groups;for(let L=0,Z=V.length;L<Z;L++){let k=V[L],ee=U[k.materialIndex];if(ee&&ee.visible){let re=M(E,ee,_,y);E.onBeforeShadow(n,E,b,T,N,re,k),n.renderBufferDirect(T,null,N,re,E,k),E.onAfterShadow(n,E,b,T,N,re,k)}}}else if(U.visible){let V=M(E,U,_,y);E.onBeforeShadow(n,E,b,T,N,V,null),n.renderBufferDirect(T,null,N,V,E,null),E.onAfterShadow(n,E,b,T,N,V,null)}}let D=E.children;for(let N=0,U=D.length;N<U;N++)v(D[N],b,T,_,y)}function P(E){E.target.removeEventListener("dispose",P);for(let T in l){let _=l[T],y=E.target.uuid;y in _&&(_[y].dispose(),delete _[y])}}}var TD={[Tl]:Cl,[Pl]:Dl,[Rl]:Ll,[Ur]:Il,[Cl]:Tl,[Dl]:Pl,[Ll]:Rl,[Il]:Ur};function CD(n,e){function t(){let O=!1,ce=new Mt,Y=null,K=new Mt(0,0,0,0);return{setMask:function(fe){Y!==fe&&!O&&(n.colorMask(fe,fe,fe,fe),Y=fe)},setLocked:function(fe){O=fe},setClear:function(fe,he,Be,yt,Ft){Ft===!0&&(fe*=yt,he*=yt,Be*=yt),ce.set(fe,he,Be,yt),K.equals(ce)===!1&&(n.clearColor(fe,he,Be,yt),K.copy(ce))},reset:function(){O=!1,Y=null,K.set(-1,0,0,0)}}}function i(){let O=!1,ce=!1,Y=null,K=null,fe=null;return{setReversed:function(he){if(ce!==he){let Be=e.get("EXT_clip_control");ce?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT);let yt=fe;fe=null,this.setClear(yt)}ce=he},getReversed:function(){return ce},setTest:function(he){he?oe(n.DEPTH_TEST):Ee(n.DEPTH_TEST)},setMask:function(he){Y!==he&&!O&&(n.depthMask(he),Y=he)},setFunc:function(he){if(ce&&(he=TD[he]),K!==he){switch(he){case Tl:n.depthFunc(n.NEVER);break;case Cl:n.depthFunc(n.ALWAYS);break;case Pl:n.depthFunc(n.LESS);break;case Ur:n.depthFunc(n.LEQUAL);break;case Rl:n.depthFunc(n.EQUAL);break;case Il:n.depthFunc(n.GEQUAL);break;case Dl:n.depthFunc(n.GREATER);break;case Ll:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}K=he}},setLocked:function(he){O=he},setClear:function(he){fe!==he&&(ce&&(he=1-he),n.clearDepth(he),fe=he)},reset:function(){O=!1,Y=null,K=null,fe=null,ce=!1}}}function r(){let O=!1,ce=null,Y=null,K=null,fe=null,he=null,Be=null,yt=null,Ft=null;return{setTest:function(st){O||(st?oe(n.STENCIL_TEST):Ee(n.STENCIL_TEST))},setMask:function(st){ce!==st&&!O&&(n.stencilMask(st),ce=st)},setFunc:function(st,_n,Hn){(Y!==st||K!==_n||fe!==Hn)&&(n.stencilFunc(st,_n,Hn),Y=st,K=_n,fe=Hn)},setOp:function(st,_n,Hn){(he!==st||Be!==_n||yt!==Hn)&&(n.stencilOp(st,_n,Hn),he=st,Be=_n,yt=Hn)},setLocked:function(st){O=st},setClear:function(st){Ft!==st&&(n.clearStencil(st),Ft=st)},reset:function(){O=!1,ce=null,Y=null,K=null,fe=null,he=null,Be=null,yt=null,Ft=null}}}let s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,w=null,M=null,v=null,P=null,E=null,b=new Ge(0,0,0),T=0,_=!1,y=null,R=null,D=null,N=null,U=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,Z=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(k)[1]),L=Z>=1):k.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),L=Z>=2);let ee=null,re={},ae=n.getParameter(n.SCISSOR_BOX),be=n.getParameter(n.VIEWPORT),Ye=new Mt().fromArray(ae),X=new Mt().fromArray(be);function j(O,ce,Y,K){let fe=new Uint8Array(4),he=n.createTexture();n.bindTexture(O,he),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Be=0;Be<Y;Be++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(ce,0,n.RGBA,1,1,K,0,n.RGBA,n.UNSIGNED_BYTE,fe):n.texImage2D(ce+Be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,fe);return he}let de={};de[n.TEXTURE_2D]=j(n.TEXTURE_2D,n.TEXTURE_2D,1),de[n.TEXTURE_CUBE_MAP]=j(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[n.TEXTURE_2D_ARRAY]=j(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),de[n.TEXTURE_3D]=j(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),oe(n.DEPTH_TEST),o.setFunc(Ur),$e(!1),Je(rp),oe(n.CULL_FACE),F(yi);function oe(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function Ee(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function Le(O,ce){return u[O]!==ce?(n.bindFramebuffer(O,ce),u[O]=ce,O===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ce),O===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ce),!0):!1}function ke(O,ce){let Y=d,K=!1;if(O){Y=f.get(ce),Y===void 0&&(Y=[],f.set(ce,Y));let fe=O.textures;if(Y.length!==fe.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let he=0,Be=fe.length;he<Be;he++)Y[he]=n.COLOR_ATTACHMENT0+he;Y.length=fe.length,K=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,K=!0);K&&n.drawBuffers(Y)}function ht(O){return g!==O?(n.useProgram(O),g=O,!0):!1}let Ze={[Gi]:n.FUNC_ADD,[V3]:n.FUNC_SUBTRACT,[H3]:n.FUNC_REVERSE_SUBTRACT};Ze[G3]=n.MIN,Ze[W3]=n.MAX;let dt={[X3]:n.ZERO,[Y3]:n.ONE,[Z3]:n.SRC_COLOR,[El]:n.SRC_ALPHA,[eC]:n.SRC_ALPHA_SATURATE,[j3]:n.DST_COLOR,[J3]:n.DST_ALPHA,[$3]:n.ONE_MINUS_SRC_COLOR,[Al]:n.ONE_MINUS_SRC_ALPHA,[Q3]:n.ONE_MINUS_DST_COLOR,[K3]:n.ONE_MINUS_DST_ALPHA,[tC]:n.CONSTANT_COLOR,[nC]:n.ONE_MINUS_CONSTANT_COLOR,[iC]:n.CONSTANT_ALPHA,[rC]:n.ONE_MINUS_CONSTANT_ALPHA};function F(O,ce,Y,K,fe,he,Be,yt,Ft,st){if(O===yi){x===!0&&(Ee(n.BLEND),x=!1);return}if(x===!1&&(oe(n.BLEND),x=!0),O!==k3){if(O!==m||st!==_){if((p!==Gi||v!==Gi)&&(n.blendEquation(n.FUNC_ADD),p=Gi,v=Gi),st)switch(O){case Ir:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sp:n.blendFunc(n.ONE,n.ONE);break;case op:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ap:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Ir:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sp:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case op:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ap:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}w=null,M=null,P=null,E=null,b.set(0,0,0),T=0,m=O,_=st}return}fe=fe||ce,he=he||Y,Be=Be||K,(ce!==p||fe!==v)&&(n.blendEquationSeparate(Ze[ce],Ze[fe]),p=ce,v=fe),(Y!==w||K!==M||he!==P||Be!==E)&&(n.blendFuncSeparate(dt[Y],dt[K],dt[he],dt[Be]),w=Y,M=K,P=he,E=Be),(yt.equals(b)===!1||Ft!==T)&&(n.blendColor(yt.r,yt.g,yt.b,Ft),b.copy(yt),T=Ft),m=O,_=!1}function dn(O,ce){O.side===Kn?Ee(n.CULL_FACE):oe(n.CULL_FACE);let Y=O.side===Jt;ce&&(Y=!Y),$e(Y),O.blending===Ir&&O.transparent===!1?F(yi):F(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);let K=O.stencilWrite;a.setTest(K),K&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),pt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?oe(n.SAMPLE_ALPHA_TO_COVERAGE):Ee(n.SAMPLE_ALPHA_TO_COVERAGE)}function $e(O){y!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),y=O)}function Je(O){O!==B3?(oe(n.CULL_FACE),O!==R&&(O===rp?n.cullFace(n.BACK):O===z3?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ee(n.CULL_FACE),R=O}function Te(O){O!==D&&(L&&n.lineWidth(O),D=O)}function pt(O,ce,Y){O?(oe(n.POLYGON_OFFSET_FILL),(N!==ce||U!==Y)&&(n.polygonOffset(ce,Y),N=ce,U=Y)):Ee(n.POLYGON_OFFSET_FILL)}function Ae(O){O?oe(n.SCISSOR_TEST):Ee(n.SCISSOR_TEST)}function I(O){O===void 0&&(O=n.TEXTURE0+V-1),ee!==O&&(n.activeTexture(O),ee=O)}function A(O,ce,Y){Y===void 0&&(ee===null?Y=n.TEXTURE0+V-1:Y=ee);let K=re[Y];K===void 0&&(K={type:void 0,texture:void 0},re[Y]=K),(K.type!==O||K.texture!==ce)&&(ee!==Y&&(n.activeTexture(Y),ee=Y),n.bindTexture(O,ce||de[O]),K.type=O,K.texture=ce)}function H(){let O=re[ee];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function J(){try{n.compressedTexImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{n.compressedTexImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $(){try{n.texSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Se(){try{n.texSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function le(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function pe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function je(){try{n.texStorage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function te(){try{n.texStorage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function me(){try{n.texImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pe(){try{n.texImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function De(O){Ye.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),Ye.copy(O))}function ge(O){X.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),X.copy(O))}function Ke(O,ce){let Y=l.get(ce);Y===void 0&&(Y=new WeakMap,l.set(ce,Y));let K=Y.get(O);K===void 0&&(K=n.getUniformBlockIndex(ce,O.name),Y.set(O,K))}function Ve(O,ce){let K=l.get(ce).get(O);c.get(ce)!==K&&(n.uniformBlockBinding(ce,K,O.__bindingPointIndex),c.set(ce,K))}function ut(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ee=null,re={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,w=null,M=null,v=null,P=null,E=null,b=new Ge(0,0,0),T=0,_=!1,y=null,R=null,D=null,N=null,U=null,Ye.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:oe,disable:Ee,bindFramebuffer:Le,drawBuffers:ke,useProgram:ht,setBlending:F,setMaterial:dn,setFlipSided:$e,setCullFace:Je,setLineWidth:Te,setPolygonOffset:pt,setScissorTest:Ae,activeTexture:I,bindTexture:A,unbindTexture:H,compressedTexImage2D:J,compressedTexImage3D:Q,texImage2D:me,texImage3D:Pe,updateUBOMapping:Ke,uniformBlockBinding:Ve,texStorage2D:je,texStorage3D:te,texSubImage2D:$,texSubImage3D:Se,compressedTexSubImage2D:le,compressedTexSubImage3D:pe,scissor:De,viewport:ge,reset:ut}}function rm(n,e,t,i){let r=PD(i);switch(t){case xm:return n*e;case _m:return n*e;case ym:return n*e*2;case Mm:return n*e/r.components*r.byteLength;case Gh:return n*e/r.components*r.byteLength;case Sm:return n*e*2/r.components*r.byteLength;case Wh:return n*e*2/r.components*r.byteLength;case vm:return n*e*3/r.components*r.byteLength;case En:return n*e*4/r.components*r.byteLength;case Xh:return n*e*4/r.components*r.byteLength;case Qo:case ea:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ta:case na:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zl:case kl:return Math.max(n,16)*Math.max(e,8)/4;case Bl:case ql:return Math.max(n,8)*Math.max(e,8)/2;case Vl:case Hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Gl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case $l:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Jl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case jl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ql:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case eh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case th:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case nh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ih:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case rh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ia:case sh:case oh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case wm:case ah:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ch:case lh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function PD(n){switch(n){case ti:case pm:return{byteLength:1,components:1};case Us:case mm:case ks:return{byteLength:2,components:1};case Vh:case Hh:return{byteLength:2,components:4};case $i:case kh:case jn:return{byteLength:4,components:1};case gm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function RD(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Oe,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,A){return d?new OffscreenCanvas(I,A):oa("canvas")}function x(I,A,H){let J=1,Q=Ae(I);if((Q.width>H||Q.height>H)&&(J=H/Math.max(Q.width,Q.height)),J<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let $=Math.floor(J*Q.width),Se=Math.floor(J*Q.height);u===void 0&&(u=g($,Se));let le=A?g($,Se):u;return le.width=$,le.height=Se,le.getContext("2d").drawImage(I,0,0,$,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+$+"x"+Se+")."),le}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){n.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(I,A,H,J,Q=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let $=A;if(A===n.RED&&(H===n.FLOAT&&($=n.R32F),H===n.HALF_FLOAT&&($=n.R16F),H===n.UNSIGNED_BYTE&&($=n.R8)),A===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.R8UI),H===n.UNSIGNED_SHORT&&($=n.R16UI),H===n.UNSIGNED_INT&&($=n.R32UI),H===n.BYTE&&($=n.R8I),H===n.SHORT&&($=n.R16I),H===n.INT&&($=n.R32I)),A===n.RG&&(H===n.FLOAT&&($=n.RG32F),H===n.HALF_FLOAT&&($=n.RG16F),H===n.UNSIGNED_BYTE&&($=n.RG8)),A===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RG8UI),H===n.UNSIGNED_SHORT&&($=n.RG16UI),H===n.UNSIGNED_INT&&($=n.RG32UI),H===n.BYTE&&($=n.RG8I),H===n.SHORT&&($=n.RG16I),H===n.INT&&($=n.RG32I)),A===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RGB8UI),H===n.UNSIGNED_SHORT&&($=n.RGB16UI),H===n.UNSIGNED_INT&&($=n.RGB32UI),H===n.BYTE&&($=n.RGB8I),H===n.SHORT&&($=n.RGB16I),H===n.INT&&($=n.RGB32I)),A===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RGBA8UI),H===n.UNSIGNED_SHORT&&($=n.RGBA16UI),H===n.UNSIGNED_INT&&($=n.RGBA32UI),H===n.BYTE&&($=n.RGBA8I),H===n.SHORT&&($=n.RGBA16I),H===n.INT&&($=n.RGBA32I)),A===n.RGB&&H===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),A===n.RGBA){let Se=Q?Ia:Qe.getTransfer(J);H===n.FLOAT&&($=n.RGBA32F),H===n.HALF_FLOAT&&($=n.RGBA16F),H===n.UNSIGNED_BYTE&&($=Se===at?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function v(I,A){let H;return I?A===null||A===$i||A===Br?H=n.DEPTH24_STENCIL8:A===jn?H=n.DEPTH32F_STENCIL8:A===Us&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===$i||A===Br?H=n.DEPTH_COMPONENT24:A===jn?H=n.DEPTH_COMPONENT32F:A===Us&&(H=n.DEPTH_COMPONENT16),H}function P(I,A){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==An&&I.minFilter!==Nn?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function E(I){let A=I.target;A.removeEventListener("dispose",E),T(A),A.isVideoTexture&&h.delete(A)}function b(I){let A=I.target;A.removeEventListener("dispose",b),y(A)}function T(I){let A=i.get(I);if(A.__webglInit===void 0)return;let H=I.source,J=f.get(H);if(J){let Q=J[A.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&_(I),Object.keys(J).length===0&&f.delete(H)}i.remove(I)}function _(I){let A=i.get(I);n.deleteTexture(A.__webglTexture);let H=I.source,J=f.get(H);delete J[A.__cacheKey],o.memory.textures--}function y(I){let A=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(A.__webglFramebuffer[J]))for(let Q=0;Q<A.__webglFramebuffer[J].length;Q++)n.deleteFramebuffer(A.__webglFramebuffer[J][Q]);else n.deleteFramebuffer(A.__webglFramebuffer[J]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[J])}else{if(Array.isArray(A.__webglFramebuffer))for(let J=0;J<A.__webglFramebuffer.length;J++)n.deleteFramebuffer(A.__webglFramebuffer[J]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let J=0;J<A.__webglColorRenderbuffer.length;J++)A.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[J]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let H=I.textures;for(let J=0,Q=H.length;J<Q;J++){let $=i.get(H[J]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(H[J])}i.remove(I)}let R=0;function D(){R=0}function N(){let I=R;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),R+=1,I}function U(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function V(I,A){let H=i.get(I);if(I.isVideoTexture&&Te(I),I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){let J=I.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(H,I,A);return}}t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+A)}function L(I,A){let H=i.get(I);if(I.version>0&&H.__version!==I.version){X(H,I,A);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+A)}function Z(I,A){let H=i.get(I);if(I.version>0&&H.__version!==I.version){X(H,I,A);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+A)}function k(I,A){let H=i.get(I);if(I.version>0&&H.__version!==I.version){j(H,I,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+A)}let ee={[Ol]:n.REPEAT,[Yi]:n.CLAMP_TO_EDGE,[Fl]:n.MIRRORED_REPEAT},re={[An]:n.NEAREST,[pC]:n.NEAREST_MIPMAP_NEAREST,[Po]:n.NEAREST_MIPMAP_LINEAR,[Nn]:n.LINEAR,[$c]:n.LINEAR_MIPMAP_NEAREST,[Zi]:n.LINEAR_MIPMAP_LINEAR},ae={[vC]:n.NEVER,[bC]:n.ALWAYS,[_C]:n.LESS,[Em]:n.LEQUAL,[yC]:n.EQUAL,[wC]:n.GEQUAL,[MC]:n.GREATER,[SC]:n.NOTEQUAL};function be(I,A){if(A.type===jn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Nn||A.magFilter===$c||A.magFilter===Po||A.magFilter===Zi||A.minFilter===Nn||A.minFilter===$c||A.minFilter===Po||A.minFilter===Zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,ee[A.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,ee[A.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,ee[A.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,re[A.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,re[A.minFilter]),A.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,ae[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===An||A.minFilter!==Po&&A.minFilter!==Zi||A.type===jn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Ye(I,A){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",E));let J=A.source,Q=f.get(J);Q===void 0&&(Q={},f.set(J,Q));let $=U(A);if($!==I.__cacheKey){Q[$]===void 0&&(Q[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),Q[$].usedTimes++;let Se=Q[I.__cacheKey];Se!==void 0&&(Q[I.__cacheKey].usedTimes--,Se.usedTimes===0&&_(A)),I.__cacheKey=$,I.__webglTexture=Q[$].texture}return H}function X(I,A,H){let J=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(J=n.TEXTURE_3D);let Q=Ye(I,A),$=A.source;t.bindTexture(J,I.__webglTexture,n.TEXTURE0+H);let Se=i.get($);if($.version!==Se.__version||Q===!0){t.activeTexture(n.TEXTURE0+H);let le=Qe.getPrimaries(Qe.workingColorSpace),pe=A.colorSpace===_i?null:Qe.getPrimaries(A.colorSpace),je=A.colorSpace===_i||le===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let te=x(A.image,!1,r.maxTextureSize);te=pt(A,te);let me=s.convert(A.format,A.colorSpace),Pe=s.convert(A.type),De=M(A.internalFormat,me,Pe,A.colorSpace,A.isVideoTexture);be(J,A);let ge,Ke=A.mipmaps,Ve=A.isVideoTexture!==!0,ut=Se.__version===void 0||Q===!0,O=$.dataReady,ce=P(A,te);if(A.isDepthTexture)De=v(A.format===zr,A.type),ut&&(Ve?t.texStorage2D(n.TEXTURE_2D,1,De,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,De,te.width,te.height,0,me,Pe,null));else if(A.isDataTexture)if(Ke.length>0){Ve&&ut&&t.texStorage2D(n.TEXTURE_2D,ce,De,Ke[0].width,Ke[0].height);for(let Y=0,K=Ke.length;Y<K;Y++)ge=Ke[Y],Ve?O&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,ge.width,ge.height,me,Pe,ge.data):t.texImage2D(n.TEXTURE_2D,Y,De,ge.width,ge.height,0,me,Pe,ge.data);A.generateMipmaps=!1}else Ve?(ut&&t.texStorage2D(n.TEXTURE_2D,ce,De,te.width,te.height),O&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,te.width,te.height,me,Pe,te.data)):t.texImage2D(n.TEXTURE_2D,0,De,te.width,te.height,0,me,Pe,te.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ve&&ut&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ce,De,Ke[0].width,Ke[0].height,te.depth);for(let Y=0,K=Ke.length;Y<K;Y++)if(ge=Ke[Y],A.format!==En)if(me!==null)if(Ve){if(O)if(A.layerUpdates.size>0){let fe=rm(ge.width,ge.height,A.format,A.type);for(let he of A.layerUpdates){let Be=ge.data.subarray(he*fe/ge.data.BYTES_PER_ELEMENT,(he+1)*fe/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,he,ge.width,ge.height,1,me,Be)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,ge.width,ge.height,te.depth,me,ge.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,De,ge.width,ge.height,te.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ve?O&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,ge.width,ge.height,te.depth,me,Pe,ge.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Y,De,ge.width,ge.height,te.depth,0,me,Pe,ge.data)}else{Ve&&ut&&t.texStorage2D(n.TEXTURE_2D,ce,De,Ke[0].width,Ke[0].height);for(let Y=0,K=Ke.length;Y<K;Y++)ge=Ke[Y],A.format!==En?me!==null?Ve?O&&t.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,ge.width,ge.height,me,ge.data):t.compressedTexImage2D(n.TEXTURE_2D,Y,De,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ve?O&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,ge.width,ge.height,me,Pe,ge.data):t.texImage2D(n.TEXTURE_2D,Y,De,ge.width,ge.height,0,me,Pe,ge.data)}else if(A.isDataArrayTexture)if(Ve){if(ut&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ce,De,te.width,te.height,te.depth),O)if(A.layerUpdates.size>0){let Y=rm(te.width,te.height,A.format,A.type);for(let K of A.layerUpdates){let fe=te.data.subarray(K*Y/te.data.BYTES_PER_ELEMENT,(K+1)*Y/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,te.width,te.height,1,me,Pe,fe)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,me,Pe,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,De,te.width,te.height,te.depth,0,me,Pe,te.data);else if(A.isData3DTexture)Ve?(ut&&t.texStorage3D(n.TEXTURE_3D,ce,De,te.width,te.height,te.depth),O&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,me,Pe,te.data)):t.texImage3D(n.TEXTURE_3D,0,De,te.width,te.height,te.depth,0,me,Pe,te.data);else if(A.isFramebufferTexture){if(ut)if(Ve)t.texStorage2D(n.TEXTURE_2D,ce,De,te.width,te.height);else{let Y=te.width,K=te.height;for(let fe=0;fe<ce;fe++)t.texImage2D(n.TEXTURE_2D,fe,De,Y,K,0,me,Pe,null),Y>>=1,K>>=1}}else if(Ke.length>0){if(Ve&&ut){let Y=Ae(Ke[0]);t.texStorage2D(n.TEXTURE_2D,ce,De,Y.width,Y.height)}for(let Y=0,K=Ke.length;Y<K;Y++)ge=Ke[Y],Ve?O&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,me,Pe,ge):t.texImage2D(n.TEXTURE_2D,Y,De,me,Pe,ge);A.generateMipmaps=!1}else if(Ve){if(ut){let Y=Ae(te);t.texStorage2D(n.TEXTURE_2D,ce,De,Y.width,Y.height)}O&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,Pe,te)}else t.texImage2D(n.TEXTURE_2D,0,De,me,Pe,te);m(A)&&p(J),Se.__version=$.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function j(I,A,H){if(A.image.length!==6)return;let J=Ye(I,A),Q=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+H);let $=i.get(Q);if(Q.version!==$.__version||J===!0){t.activeTexture(n.TEXTURE0+H);let Se=Qe.getPrimaries(Qe.workingColorSpace),le=A.colorSpace===_i?null:Qe.getPrimaries(A.colorSpace),pe=A.colorSpace===_i||Se===le?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let je=A.isCompressedTexture||A.image[0].isCompressedTexture,te=A.image[0]&&A.image[0].isDataTexture,me=[];for(let K=0;K<6;K++)!je&&!te?me[K]=x(A.image[K],!0,r.maxCubemapSize):me[K]=te?A.image[K].image:A.image[K],me[K]=pt(A,me[K]);let Pe=me[0],De=s.convert(A.format,A.colorSpace),ge=s.convert(A.type),Ke=M(A.internalFormat,De,ge,A.colorSpace),Ve=A.isVideoTexture!==!0,ut=$.__version===void 0||J===!0,O=Q.dataReady,ce=P(A,Pe);be(n.TEXTURE_CUBE_MAP,A);let Y;if(je){Ve&&ut&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ce,Ke,Pe.width,Pe.height);for(let K=0;K<6;K++){Y=me[K].mipmaps;for(let fe=0;fe<Y.length;fe++){let he=Y[fe];A.format!==En?De!==null?Ve?O&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe,0,0,he.width,he.height,De,he.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe,Ke,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe,0,0,he.width,he.height,De,ge,he.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe,Ke,he.width,he.height,0,De,ge,he.data)}}}else{if(Y=A.mipmaps,Ve&&ut){Y.length>0&&ce++;let K=Ae(me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ce,Ke,K.width,K.height)}for(let K=0;K<6;K++)if(te){Ve?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,me[K].width,me[K].height,De,ge,me[K].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ke,me[K].width,me[K].height,0,De,ge,me[K].data);for(let fe=0;fe<Y.length;fe++){let Be=Y[fe].image[K].image;Ve?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe+1,0,0,Be.width,Be.height,De,ge,Be.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe+1,Ke,Be.width,Be.height,0,De,ge,Be.data)}}else{Ve?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,De,ge,me[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ke,De,ge,me[K]);for(let fe=0;fe<Y.length;fe++){let he=Y[fe];Ve?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe+1,0,0,De,ge,he.image[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe+1,Ke,De,ge,he.image[K])}}}m(A)&&p(n.TEXTURE_CUBE_MAP),$.__version=Q.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function de(I,A,H,J,Q,$){let Se=s.convert(H.format,H.colorSpace),le=s.convert(H.type),pe=M(H.internalFormat,Se,le,H.colorSpace),je=i.get(A),te=i.get(H);if(te.__renderTarget=A,!je.__hasExternalTextures){let me=Math.max(1,A.width>>$),Pe=Math.max(1,A.height>>$);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,$,pe,me,Pe,A.depth,0,Se,le,null):t.texImage2D(Q,$,pe,me,Pe,0,Se,le,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),Je(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,Q,te.__webglTexture,0,$e(A)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,Q,te.__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(I,A,H){if(n.bindRenderbuffer(n.RENDERBUFFER,I),A.depthBuffer){let J=A.depthTexture,Q=J&&J.isDepthTexture?J.type:null,$=v(A.stencilBuffer,Q),Se=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=$e(A);Je(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,le,$,A.width,A.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,le,$,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,$,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Se,n.RENDERBUFFER,I)}else{let J=A.textures;for(let Q=0;Q<J.length;Q++){let $=J[Q],Se=s.convert($.format,$.colorSpace),le=s.convert($.type),pe=M($.internalFormat,Se,le,$.colorSpace),je=$e(A);H&&Je(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,je,pe,A.width,A.height):Je(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,je,pe,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,pe,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ee(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(A.depthTexture);J.__renderTarget=A,(!J.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),V(A.depthTexture,0);let Q=J.__webglTexture,$=$e(A);if(A.depthTexture.format===Dr)Je(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(A.depthTexture.format===zr)Je(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Le(I){let A=i.get(I),H=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let J=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),J){let Q=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,J.removeEventListener("dispose",Q)};J.addEventListener("dispose",Q),A.__depthDisposeCallback=Q}A.__boundDepthTexture=J}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Ee(A.__webglFramebuffer,I)}else if(H){A.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[J]),A.__webglDepthbuffer[J]===void 0)A.__webglDepthbuffer[J]=n.createRenderbuffer(),oe(A.__webglDepthbuffer[J],I,!1);else{let Q=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=A.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,$)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),oe(A.__webglDepthbuffer,I,!1);else{let J=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,Q)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(I,A,H){let J=i.get(I);A!==void 0&&de(J.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Le(I)}function ht(I){let A=I.texture,H=i.get(I),J=i.get(A);I.addEventListener("dispose",b);let Q=I.textures,$=I.isWebGLCubeRenderTarget===!0,Se=Q.length>1;if(Se||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=A.version,o.memory.textures++),$){H.__webglFramebuffer=[];for(let le=0;le<6;le++)if(A.mipmaps&&A.mipmaps.length>0){H.__webglFramebuffer[le]=[];for(let pe=0;pe<A.mipmaps.length;pe++)H.__webglFramebuffer[le][pe]=n.createFramebuffer()}else H.__webglFramebuffer[le]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){H.__webglFramebuffer=[];for(let le=0;le<A.mipmaps.length;le++)H.__webglFramebuffer[le]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Se)for(let le=0,pe=Q.length;le<pe;le++){let je=i.get(Q[le]);je.__webglTexture===void 0&&(je.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&Je(I)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let le=0;le<Q.length;le++){let pe=Q[le];H.__webglColorRenderbuffer[le]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[le]);let je=s.convert(pe.format,pe.colorSpace),te=s.convert(pe.type),me=M(pe.internalFormat,je,te,pe.colorSpace,I.isXRRenderTarget===!0),Pe=$e(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,me,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,H.__webglColorRenderbuffer[le])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),oe(H.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),be(n.TEXTURE_CUBE_MAP,A);for(let le=0;le<6;le++)if(A.mipmaps&&A.mipmaps.length>0)for(let pe=0;pe<A.mipmaps.length;pe++)de(H.__webglFramebuffer[le][pe],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,pe);else de(H.__webglFramebuffer[le],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);m(A)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let le=0,pe=Q.length;le<pe;le++){let je=Q[le],te=i.get(je);t.bindTexture(n.TEXTURE_2D,te.__webglTexture),be(n.TEXTURE_2D,je),de(H.__webglFramebuffer,I,je,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,0),m(je)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let le=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(le=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(le,J.__webglTexture),be(le,A),A.mipmaps&&A.mipmaps.length>0)for(let pe=0;pe<A.mipmaps.length;pe++)de(H.__webglFramebuffer[pe],I,A,n.COLOR_ATTACHMENT0,le,pe);else de(H.__webglFramebuffer,I,A,n.COLOR_ATTACHMENT0,le,0);m(A)&&p(le),t.unbindTexture()}I.depthBuffer&&Le(I)}function Ze(I){let A=I.textures;for(let H=0,J=A.length;H<J;H++){let Q=A[H];if(m(Q)){let $=w(I),Se=i.get(Q).__webglTexture;t.bindTexture($,Se),p($),t.unbindTexture()}}}let dt=[],F=[];function dn(I){if(I.samples>0){if(Je(I)===!1){let A=I.textures,H=I.width,J=I.height,Q=n.COLOR_BUFFER_BIT,$=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=i.get(I),le=A.length>1;if(le)for(let pe=0;pe<A.length;pe++)t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let pe=0;pe<A.length;pe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),le){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Se.__webglColorRenderbuffer[pe]);let je=i.get(A[pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,je,0)}n.blitFramebuffer(0,0,H,J,0,0,H,J,Q,n.NEAREST),c===!0&&(dt.length=0,F.length=0,dt.push(n.COLOR_ATTACHMENT0+pe),I.depthBuffer&&I.resolveDepthBuffer===!1&&(dt.push($),F.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,F)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,dt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),le)for(let pe=0;pe<A.length;pe++){t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,Se.__webglColorRenderbuffer[pe]);let je=i.get(A[pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,je,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let A=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function $e(I){return Math.min(r.maxSamples,I.samples)}function Je(I){let A=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Te(I){let A=o.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function pt(I,A){let H=I.colorSpace,J=I.format,Q=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==Gr&&H!==_i&&(Qe.getTransfer(H)===at?(J!==En||Q!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),A}function Ae(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=D,this.setTexture2D=V,this.setTexture2DArray=L,this.setTexture3D=Z,this.setTextureCube=k,this.rebindTextures=ke,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=Ze,this.updateMultisampleRenderTarget=dn,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=de,this.useMultisampledRTT=Je}function ID(n,e){function t(i,r=_i){let s,o=Qe.getTransfer(r);if(i===ti)return n.UNSIGNED_BYTE;if(i===Vh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Hh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===gm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===pm)return n.BYTE;if(i===mm)return n.SHORT;if(i===Us)return n.UNSIGNED_SHORT;if(i===kh)return n.INT;if(i===$i)return n.UNSIGNED_INT;if(i===jn)return n.FLOAT;if(i===ks)return n.HALF_FLOAT;if(i===xm)return n.ALPHA;if(i===vm)return n.RGB;if(i===En)return n.RGBA;if(i===_m)return n.LUMINANCE;if(i===ym)return n.LUMINANCE_ALPHA;if(i===Dr)return n.DEPTH_COMPONENT;if(i===zr)return n.DEPTH_STENCIL;if(i===Mm)return n.RED;if(i===Gh)return n.RED_INTEGER;if(i===Sm)return n.RG;if(i===Wh)return n.RG_INTEGER;if(i===Xh)return n.RGBA_INTEGER;if(i===Qo||i===ea||i===ta||i===na)if(o===at)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Qo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ea)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Qo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ea)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ta)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===na)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Bl||i===zl||i===ql||i===kl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Bl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ql)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===kl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Vl||i===Hl||i===Gl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Vl||i===Hl)return o===at?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Gl)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Wl||i===Xl||i===Yl||i===Zl||i===$l||i===Jl||i===Kl||i===jl||i===Ql||i===eh||i===th||i===nh||i===ih||i===rh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Wl)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Xl)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Yl)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zl)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$l)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Jl)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kl)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===jl)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ql)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===eh)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===th)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nh)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ih)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rh)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ia||i===sh||i===oh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===ia)return o===at?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===oh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wm||i===ah||i===ch||i===lh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===ia)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ah)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ch)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===lh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Br?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var bh=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Rr=class extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},DD={type:"move"},Ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(DD)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Rr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},LD=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ND=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Eh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new vn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Fn({vertexShader:LD,fragmentShader:ND,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new sn(new ma(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ah=class extends ni{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=new Eh,m=t.getContextAttributes(),p=null,w=null,M=[],v=[],P=new Oe,E=null,b=new Wt;b.viewport=new Mt;let T=new Wt;T.viewport=new Mt;let _=[b,T],y=new bh,R=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let j=M[X];return j===void 0&&(j=new Ns,M[X]=j),j.getTargetRaySpace()},this.getControllerGrip=function(X){let j=M[X];return j===void 0&&(j=new Ns,M[X]=j),j.getGripSpace()},this.getHand=function(X){let j=M[X];return j===void 0&&(j=new Ns,M[X]=j),j.getHandSpace()};function N(X){let j=v.indexOf(X.inputSource);if(j===-1)return;let de=M[j];de!==void 0&&(de.update(X.inputSource,X.frame,l||o),de.dispatchEvent({type:X.type,data:X.inputSource}))}function U(){r.removeEventListener("select",N),r.removeEventListener("selectstart",N),r.removeEventListener("selectend",N),r.removeEventListener("squeeze",N),r.removeEventListener("squeezestart",N),r.removeEventListener("squeezeend",N),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",V);for(let X=0;X<M.length;X++){let j=v[X];j!==null&&(v[X]=null,M[X].disconnect(j))}R=null,D=null,x.reset(),e.setRenderTarget(p),d=null,f=null,u=null,r=null,w=null,Ye.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",N),r.addEventListener("selectstart",N),r.addEventListener("selectend",N),r.addEventListener("squeeze",N),r.addEventListener("squeezestart",N),r.addEventListener("squeezeend",N),r.addEventListener("end",U),r.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(P),r.renderState.layers===void 0){let j={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,j),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new ii(d.framebufferWidth,d.framebufferHeight,{format:En,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let j=null,de=null,oe=null;m.depth&&(oe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=m.stencil?zr:Dr,de=m.stencil?Br:$i);let Ee={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:s};u=new XRWebGLBinding(r,t),f=u.createProjectionLayer(Ee),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new ii(f.textureWidth,f.textureHeight,{format:En,type:ti,depthTexture:new va(f.textureWidth,f.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Ye.setContext(r),Ye.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function V(X){for(let j=0;j<X.removed.length;j++){let de=X.removed[j],oe=v.indexOf(de);oe>=0&&(v[oe]=null,M[oe].disconnect(de))}for(let j=0;j<X.added.length;j++){let de=X.added[j],oe=v.indexOf(de);if(oe===-1){for(let Le=0;Le<M.length;Le++)if(Le>=v.length){v.push(de),oe=Le;break}else if(v[Le]===null){v[Le]=de,oe=Le;break}if(oe===-1)break}let Ee=M[oe];Ee&&Ee.connect(de)}}let L=new q,Z=new q;function k(X,j,de){L.setFromMatrixPosition(j.matrixWorld),Z.setFromMatrixPosition(de.matrixWorld);let oe=L.distanceTo(Z),Ee=j.projectionMatrix.elements,Le=de.projectionMatrix.elements,ke=Ee[14]/(Ee[10]-1),ht=Ee[14]/(Ee[10]+1),Ze=(Ee[9]+1)/Ee[5],dt=(Ee[9]-1)/Ee[5],F=(Ee[8]-1)/Ee[0],dn=(Le[8]+1)/Le[0],$e=ke*F,Je=ke*dn,Te=oe/(-F+dn),pt=Te*-F;if(j.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(pt),X.translateZ(Te),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Ee[10]===-1)X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Ae=ke+Te,I=ht+Te,A=$e-pt,H=Je+(oe-pt),J=Ze*ht/I*Ae,Q=dt*ht/I*Ae;X.projectionMatrix.makePerspective(A,H,J,Q,Ae,I),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function ee(X,j){j===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(j.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let j=X.near,de=X.far;x.texture!==null&&(x.depthNear>0&&(j=x.depthNear),x.depthFar>0&&(de=x.depthFar)),y.near=T.near=b.near=j,y.far=T.far=b.far=de,(R!==y.near||D!==y.far)&&(r.updateRenderState({depthNear:y.near,depthFar:y.far}),R=y.near,D=y.far),b.layers.mask=X.layers.mask|2,T.layers.mask=X.layers.mask|4,y.layers.mask=b.layers.mask|T.layers.mask;let oe=X.parent,Ee=y.cameras;ee(y,oe);for(let Le=0;Le<Ee.length;Le++)ee(Ee[Le],oe);Ee.length===2?k(y,b,T):y.projectionMatrix.copy(b.projectionMatrix),re(X,y,oe)};function re(X,j,de){de===null?X.matrix.copy(j.matrixWorld):(X.matrix.copy(de.matrixWorld),X.matrix.invert(),X.matrix.multiply(j.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Os*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(X){c=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let ae=null;function be(X,j){if(h=j.getViewerPose(l||o),g=j,h!==null){let de=h.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let oe=!1;de.length!==y.cameras.length&&(y.cameras.length=0,oe=!0);for(let Le=0;Le<de.length;Le++){let ke=de[Le],ht=null;if(d!==null)ht=d.getViewport(ke);else{let dt=u.getViewSubImage(f,ke);ht=dt.viewport,Le===0&&(e.setRenderTargetTextures(w,dt.colorTexture,f.ignoreDepthValues?void 0:dt.depthStencilTexture),e.setRenderTarget(w))}let Ze=_[Le];Ze===void 0&&(Ze=new Wt,Ze.layers.enable(Le),Ze.viewport=new Mt,_[Le]=Ze),Ze.matrix.fromArray(ke.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(ke.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(ht.x,ht.y,ht.width,ht.height),Le===0&&(y.matrix.copy(Ze.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),oe===!0&&y.cameras.push(Ze)}let Ee=r.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")){let Le=u.getDepthInformation(de[0]);Le&&Le.isValid&&Le.texture&&x.init(e,Le,r.renderState)}}for(let de=0;de<M.length;de++){let oe=v[de],Ee=M[de];oe!==null&&Ee!==void 0&&Ee.update(oe,j,l||o)}ae&&ae(X,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),g=null}let Ye=new Rm;Ye.setAnimationLoop(be),this.setAnimationLoop=function(X){ae=X},this.dispose=function(){}}},Vi=new On,UD=new St;function OD(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Pm(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,w,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,w,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Jt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Jt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=e.get(p),M=w.envMap,v=w.envMapRotation;M&&(m.envMap.value=M,Vi.copy(v),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),m.envMapRotation.value.setFromMatrix4(UD.makeRotationFromEuler(Vi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,w,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Jt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let w=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function FD(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,M){let v=M.program;i.uniformBlockBinding(w,v)}function l(w,M){let v=r[w.id];v===void 0&&(g(w),v=h(w),r[w.id]=v,w.addEventListener("dispose",m));let P=M.program;i.updateUBOMapping(w,P);let E=e.render.frame;s[w.id]!==E&&(f(w),s[w.id]=E)}function h(w){let M=u();w.__bindingPointIndex=M;let v=n.createBuffer(),P=w.__size,E=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,P,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,v),v}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let M=r[w.id],v=w.uniforms,P=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let E=0,b=v.length;E<b;E++){let T=Array.isArray(v[E])?v[E]:[v[E]];for(let _=0,y=T.length;_<y;_++){let R=T[_];if(d(R,E,_,P)===!0){let D=R.__offset,N=Array.isArray(R.value)?R.value:[R.value],U=0;for(let V=0;V<N.length;V++){let L=N[V],Z=x(L);typeof L=="number"||typeof L=="boolean"?(R.__data[0]=L,n.bufferSubData(n.UNIFORM_BUFFER,D+U,R.__data)):L.isMatrix3?(R.__data[0]=L.elements[0],R.__data[1]=L.elements[1],R.__data[2]=L.elements[2],R.__data[3]=0,R.__data[4]=L.elements[3],R.__data[5]=L.elements[4],R.__data[6]=L.elements[5],R.__data[7]=0,R.__data[8]=L.elements[6],R.__data[9]=L.elements[7],R.__data[10]=L.elements[8],R.__data[11]=0):(L.toArray(R.__data,U),U+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(w,M,v,P){let E=w.value,b=M+"_"+v;if(P[b]===void 0)return typeof E=="number"||typeof E=="boolean"?P[b]=E:P[b]=E.clone(),!0;{let T=P[b];if(typeof E=="number"||typeof E=="boolean"){if(T!==E)return P[b]=E,!0}else if(T.equals(E)===!1)return T.copy(E),!0}return!1}function g(w){let M=w.uniforms,v=0,P=16;for(let b=0,T=M.length;b<T;b++){let _=Array.isArray(M[b])?M[b]:[M[b]];for(let y=0,R=_.length;y<R;y++){let D=_[y],N=Array.isArray(D.value)?D.value:[D.value];for(let U=0,V=N.length;U<V;U++){let L=N[U],Z=x(L),k=v%P,ee=k%Z.boundary,re=k+ee;v+=ee,re!==0&&P-re<Z.storage&&(v+=P-re),D.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=Z.storage}}}let E=v%P;return E>0&&(v+=P-E),w.__size=v,w.__cache={},this}function x(w){let M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=48,M.storage=48):w.isMatrix4?(M.boundary=64,M.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),M}function m(w){let M=w.target;M.removeEventListener("dispose",m);let v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function p(){for(let w in r)n.deleteBuffer(r[w]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var _a=class{constructor(e={}){let{canvas:t=kC(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,w=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=gn,this.toneMapping=Mi,this.toneMappingExposure=1;let v=this,P=!1,E=0,b=0,T=null,_=-1,y=null,R=new Mt,D=new Mt,N=null,U=new Ge(0),V=0,L=t.width,Z=t.height,k=1,ee=null,re=null,ae=new Mt(0,0,L,Z),be=new Mt(0,0,L,Z),Ye=!1,X=new Bs,j=!1,de=!1,oe=new St,Ee=new St,Le=new q,ke=new Mt,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ze=!1;function dt(){return T===null?k:1}let F=i;function dn(C,B){return t.getContext(C,B)}try{let C={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",he,!1),F===null){let B="webgl2";if(F=dn(B,C),F===null)throw dn(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let $e,Je,Te,pt,Ae,I,A,H,J,Q,$,Se,le,pe,je,te,me,Pe,De,ge,Ke,Ve,ut,O;function ce(){$e=new QI(F),$e.init(),Ve=new ID(F,$e),Je=new YI(F,$e,e,Ve),Te=new CD(F,$e),Je.reverseDepthBuffer&&f&&Te.buffers.depth.setReversed(!0),pt=new n5(F),Ae=new mD,I=new RD(F,$e,Te,Ae,Je,Ve,pt),A=new $I(v),H=new jI(v),J=new lP(F),ut=new WI(F,J),Q=new e5(F,J,pt,ut),$=new r5(F,Q,J,pt),De=new i5(F,Je,I),te=new ZI(Ae),Se=new pD(v,A,H,$e,Je,ut,te),le=new OD(v,Ae),pe=new xD,je=new wD($e),Pe=new GI(v,A,H,Te,$,d,c),me=new AD(v,$,Je),O=new FD(F,pt,Je,Te),ge=new XI(F,$e,pt),Ke=new t5(F,$e,pt),pt.programs=Se.programs,v.capabilities=Je,v.extensions=$e,v.properties=Ae,v.renderLists=pe,v.shadowMap=me,v.state=Te,v.info=pt}ce();let Y=new Ah(v,F);this.xr=Y,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let C=$e.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=$e.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(C){C!==void 0&&(k=C,this.setSize(L,Z,!1))},this.getSize=function(C){return C.set(L,Z)},this.setSize=function(C,B,G=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=C,Z=B,t.width=Math.floor(C*k),t.height=Math.floor(B*k),G===!0&&(t.style.width=C+"px",t.style.height=B+"px"),this.setViewport(0,0,C,B)},this.getDrawingBufferSize=function(C){return C.set(L*k,Z*k).floor()},this.setDrawingBufferSize=function(C,B,G){L=C,Z=B,k=G,t.width=Math.floor(C*G),t.height=Math.floor(B*G),this.setViewport(0,0,C,B)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(ae)},this.setViewport=function(C,B,G,W){C.isVector4?ae.set(C.x,C.y,C.z,C.w):ae.set(C,B,G,W),Te.viewport(R.copy(ae).multiplyScalar(k).round())},this.getScissor=function(C){return C.copy(be)},this.setScissor=function(C,B,G,W){C.isVector4?be.set(C.x,C.y,C.z,C.w):be.set(C,B,G,W),Te.scissor(D.copy(be).multiplyScalar(k).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(C){Te.setScissorTest(Ye=C)},this.setOpaqueSort=function(C){ee=C},this.setTransparentSort=function(C){re=C},this.getClearColor=function(C){return C.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor.apply(Pe,arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha.apply(Pe,arguments)},this.clear=function(C=!0,B=!0,G=!0){let W=0;if(C){let z=!1;if(T!==null){let ne=T.texture.format;z=ne===Xh||ne===Wh||ne===Gh}if(z){let ne=T.texture.type,ue=ne===ti||ne===$i||ne===Us||ne===Br||ne===Vh||ne===Hh,_e=Pe.getClearColor(),ye=Pe.getClearAlpha(),Ne=_e.r,ze=_e.g,Me=_e.b;ue?(g[0]=Ne,g[1]=ze,g[2]=Me,g[3]=ye,F.clearBufferuiv(F.COLOR,0,g)):(x[0]=Ne,x[1]=ze,x[2]=Me,x[3]=ye,F.clearBufferiv(F.COLOR,0,x))}else W|=F.COLOR_BUFFER_BIT}B&&(W|=F.DEPTH_BUFFER_BIT),G&&(W|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",he,!1),pe.dispose(),je.dispose(),Ae.dispose(),A.dispose(),H.dispose(),$.dispose(),ut.dispose(),O.dispose(),Se.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",$d),Y.removeEventListener("sessionend",Jd),Oi.stop()};function K(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let C=pt.autoReset,B=me.enabled,G=me.autoUpdate,W=me.needsUpdate,z=me.type;ce(),pt.autoReset=C,me.enabled=B,me.autoUpdate=G,me.needsUpdate=W,me.type=z}function he(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Be(C){let B=C.target;B.removeEventListener("dispose",Be),yt(B)}function yt(C){Ft(C),Ae.remove(C)}function Ft(C){let B=Ae.get(C).programs;B!==void 0&&(B.forEach(function(G){Se.releaseProgram(G)}),C.isShaderMaterial&&Se.releaseShaderCache(C))}this.renderBufferDirect=function(C,B,G,W,z,ne){B===null&&(B=ht);let ue=z.isMesh&&z.matrixWorld.determinant()<0,_e=C3(C,B,G,W,z);Te.setMaterial(W,ue);let ye=G.index,Ne=1;if(W.wireframe===!0){if(ye=Q.getWireframeAttribute(G),ye===void 0)return;Ne=2}let ze=G.drawRange,Me=G.attributes.position,et=ze.start*Ne,ft=(ze.start+ze.count)*Ne;ne!==null&&(et=Math.max(et,ne.start*Ne),ft=Math.min(ft,(ne.start+ne.count)*Ne)),ye!==null?(et=Math.max(et,0),ft=Math.min(ft,ye.count)):Me!=null&&(et=Math.max(et,0),ft=Math.min(ft,Me.count));let mt=ft-et;if(mt<0||mt===1/0)return;ut.setup(z,W,_e,G,ye);let $t,nt=ge;if(ye!==null&&($t=J.get(ye),nt=Ke,nt.setIndex($t)),z.isMesh)W.wireframe===!0?(Te.setLineWidth(W.wireframeLinewidth*dt()),nt.setMode(F.LINES)):nt.setMode(F.TRIANGLES);else if(z.isLine){let we=W.linewidth;we===void 0&&(we=1),Te.setLineWidth(we*dt()),z.isLineSegments?nt.setMode(F.LINES):z.isLineLoop?nt.setMode(F.LINE_LOOP):nt.setMode(F.LINE_STRIP)}else z.isPoints?nt.setMode(F.POINTS):z.isSprite&&nt.setMode(F.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)nt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if($e.get("WEBGL_multi_draw"))nt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let we=z._multiDrawStarts,Gn=z._multiDrawCounts,it=z._multiDrawCount,yn=ye?J.get(ye).bytesPerElement:1,dr=Ae.get(W).currentProgram.getUniforms();for(let tn=0;tn<it;tn++)dr.setValue(F,"_gl_DrawID",tn),nt.render(we[tn]/yn,Gn[tn])}else if(z.isInstancedMesh)nt.renderInstances(et,mt,z.count);else if(G.isInstancedBufferGeometry){let we=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Gn=Math.min(G.instanceCount,we);nt.renderInstances(et,mt,Gn)}else nt.render(et,mt)};function st(C,B,G){C.transparent===!0&&C.side===Kn&&C.forceSinglePass===!1?(C.side=Jt,C.needsUpdate=!0,Co(C,B,G),C.side=Si,C.needsUpdate=!0,Co(C,B,G),C.side=Kn):Co(C,B,G)}this.compile=function(C,B,G=null){G===null&&(G=C),p=je.get(G),p.init(B),M.push(p),G.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),C!==G&&C.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let W=new Set;return C.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ne=z.material;if(ne)if(Array.isArray(ne))for(let ue=0;ue<ne.length;ue++){let _e=ne[ue];st(_e,G,z),W.add(_e)}else st(ne,G,z),W.add(ne)}),M.pop(),p=null,W},this.compileAsync=function(C,B,G=null){let W=this.compile(C,B,G);return new Promise(z=>{function ne(){if(W.forEach(function(ue){Ae.get(ue).currentProgram.isReady()&&W.delete(ue)}),W.size===0){z(C);return}setTimeout(ne,10)}$e.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let _n=null;function Hn(C){_n&&_n(C)}function $d(){Oi.stop()}function Jd(){Oi.start()}let Oi=new Rm;Oi.setAnimationLoop(Hn),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(C){_n=C,Y.setAnimationLoop(C),C===null?Oi.stop():Oi.start()},Y.addEventListener("sessionstart",$d),Y.addEventListener("sessionend",Jd),this.render=function(C,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(B),B=Y.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,B,T),p=je.get(C,M.length),p.init(B),M.push(p),Ee.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),X.setFromProjectionMatrix(Ee),de=this.localClippingEnabled,j=te.init(this.clippingPlanes,de),m=pe.get(C,w.length),m.init(),w.push(m),Y.enabled===!0&&Y.isPresenting===!0){let ne=v.xr.getDepthSensingMesh();ne!==null&&Zc(ne,B,-1/0,v.sortObjects)}Zc(C,B,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ee,re),Ze=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Ze&&Pe.addToRenderList(m,C),this.info.render.frame++,j===!0&&te.beginShadows();let G=p.state.shadowsArray;me.render(G,C,B),j===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,z=m.transmissive;if(p.setupLights(),B.isArrayCamera){let ne=B.cameras;if(z.length>0)for(let ue=0,_e=ne.length;ue<_e;ue++){let ye=ne[ue];jd(W,z,C,ye)}Ze&&Pe.render(C);for(let ue=0,_e=ne.length;ue<_e;ue++){let ye=ne[ue];Kd(m,C,ye,ye.viewport)}}else z.length>0&&jd(W,z,C,B),Ze&&Pe.render(C),Kd(m,C,B);T!==null&&(I.updateMultisampleRenderTarget(T),I.updateRenderTargetMipmap(T)),C.isScene===!0&&C.onAfterRender(v,C,B),ut.resetDefaultState(),_=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],j===!0&&te.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Zc(C,B,G,W){if(C.visible===!1)return;if(C.layers.test(B.layers)){if(C.isGroup)G=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(B);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||X.intersectsSprite(C)){W&&ke.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ee);let ue=$.update(C),_e=C.material;_e.visible&&m.push(C,ue,_e,G,ke.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||X.intersectsObject(C))){let ue=$.update(C),_e=C.material;if(W&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ke.copy(C.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),ke.copy(ue.boundingSphere.center)),ke.applyMatrix4(C.matrixWorld).applyMatrix4(Ee)),Array.isArray(_e)){let ye=ue.groups;for(let Ne=0,ze=ye.length;Ne<ze;Ne++){let Me=ye[Ne],et=_e[Me.materialIndex];et&&et.visible&&m.push(C,ue,et,G,ke.z,Me)}}else _e.visible&&m.push(C,ue,_e,G,ke.z,null)}}let ne=C.children;for(let ue=0,_e=ne.length;ue<_e;ue++)Zc(ne[ue],B,G,W)}function Kd(C,B,G,W){let z=C.opaque,ne=C.transmissive,ue=C.transparent;p.setupLightsView(G),j===!0&&te.setGlobalState(v.clippingPlanes,G),W&&Te.viewport(R.copy(W)),z.length>0&&To(z,B,G),ne.length>0&&To(ne,B,G),ue.length>0&&To(ue,B,G),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function jd(C,B,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new ii(1,1,{generateMipmaps:!0,type:$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float")?ks:ti,minFilter:Zi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));let ne=p.state.transmissionRenderTarget[W.id],ue=W.viewport||R;ne.setSize(ue.z,ue.w);let _e=v.getRenderTarget();v.setRenderTarget(ne),v.getClearColor(U),V=v.getClearAlpha(),V<1&&v.setClearColor(16777215,.5),v.clear(),Ze&&Pe.render(G);let ye=v.toneMapping;v.toneMapping=Mi;let Ne=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),j===!0&&te.setGlobalState(v.clippingPlanes,W),To(C,G,W),I.updateMultisampleRenderTarget(ne),I.updateRenderTargetMipmap(ne),$e.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let Me=0,et=B.length;Me<et;Me++){let ft=B[Me],mt=ft.object,$t=ft.geometry,nt=ft.material,we=ft.group;if(nt.side===Kn&&mt.layers.test(W.layers)){let Gn=nt.side;nt.side=Jt,nt.needsUpdate=!0,Qd(mt,G,W,$t,nt,we),nt.side=Gn,nt.needsUpdate=!0,ze=!0}}ze===!0&&(I.updateMultisampleRenderTarget(ne),I.updateRenderTargetMipmap(ne))}v.setRenderTarget(_e),v.setClearColor(U,V),Ne!==void 0&&(W.viewport=Ne),v.toneMapping=ye}function To(C,B,G){let W=B.isScene===!0?B.overrideMaterial:null;for(let z=0,ne=C.length;z<ne;z++){let ue=C[z],_e=ue.object,ye=ue.geometry,Ne=W===null?ue.material:W,ze=ue.group;_e.layers.test(G.layers)&&Qd(_e,B,G,ye,Ne,ze)}}function Qd(C,B,G,W,z,ne){C.onBeforeRender(v,B,G,W,z,ne),C.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),z.onBeforeRender(v,B,G,W,C,ne),z.transparent===!0&&z.side===Kn&&z.forceSinglePass===!1?(z.side=Jt,z.needsUpdate=!0,v.renderBufferDirect(G,B,W,z,C,ne),z.side=Si,z.needsUpdate=!0,v.renderBufferDirect(G,B,W,z,C,ne),z.side=Kn):v.renderBufferDirect(G,B,W,z,C,ne),C.onAfterRender(v,B,G,W,z,ne)}function Co(C,B,G){B.isScene!==!0&&(B=ht);let W=Ae.get(C),z=p.state.lights,ne=p.state.shadowsArray,ue=z.state.version,_e=Se.getParameters(C,z.state,ne,B,G),ye=Se.getProgramCacheKey(_e),Ne=W.programs;W.environment=C.isMeshStandardMaterial?B.environment:null,W.fog=B.fog,W.envMap=(C.isMeshStandardMaterial?H:A).get(C.envMap||W.environment),W.envMapRotation=W.environment!==null&&C.envMap===null?B.environmentRotation:C.envMapRotation,Ne===void 0&&(C.addEventListener("dispose",Be),Ne=new Map,W.programs=Ne);let ze=Ne.get(ye);if(ze!==void 0){if(W.currentProgram===ze&&W.lightsStateVersion===ue)return tp(C,_e),ze}else _e.uniforms=Se.getUniforms(C),C.onBeforeCompile(_e,v),ze=Se.acquireProgram(_e,ye),Ne.set(ye,ze),W.uniforms=_e.uniforms;let Me=W.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Me.clippingPlanes=te.uniform),tp(C,_e),W.needsLights=R3(C),W.lightsStateVersion=ue,W.needsLights&&(Me.ambientLightColor.value=z.state.ambient,Me.lightProbe.value=z.state.probe,Me.directionalLights.value=z.state.directional,Me.directionalLightShadows.value=z.state.directionalShadow,Me.spotLights.value=z.state.spot,Me.spotLightShadows.value=z.state.spotShadow,Me.rectAreaLights.value=z.state.rectArea,Me.ltc_1.value=z.state.rectAreaLTC1,Me.ltc_2.value=z.state.rectAreaLTC2,Me.pointLights.value=z.state.point,Me.pointLightShadows.value=z.state.pointShadow,Me.hemisphereLights.value=z.state.hemi,Me.directionalShadowMap.value=z.state.directionalShadowMap,Me.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Me.spotShadowMap.value=z.state.spotShadowMap,Me.spotLightMatrix.value=z.state.spotLightMatrix,Me.spotLightMap.value=z.state.spotLightMap,Me.pointShadowMap.value=z.state.pointShadowMap,Me.pointShadowMatrix.value=z.state.pointShadowMatrix),W.currentProgram=ze,W.uniformsList=null,ze}function ep(C){if(C.uniformsList===null){let B=C.currentProgram.getUniforms();C.uniformsList=Nr.seqWithValue(B.seq,C.uniforms)}return C.uniformsList}function tp(C,B){let G=Ae.get(C);G.outputColorSpace=B.outputColorSpace,G.batching=B.batching,G.batchingColor=B.batchingColor,G.instancing=B.instancing,G.instancingColor=B.instancingColor,G.instancingMorph=B.instancingMorph,G.skinning=B.skinning,G.morphTargets=B.morphTargets,G.morphNormals=B.morphNormals,G.morphColors=B.morphColors,G.morphTargetsCount=B.morphTargetsCount,G.numClippingPlanes=B.numClippingPlanes,G.numIntersection=B.numClipIntersection,G.vertexAlphas=B.vertexAlphas,G.vertexTangents=B.vertexTangents,G.toneMapping=B.toneMapping}function C3(C,B,G,W,z){B.isScene!==!0&&(B=ht),I.resetTextureUnits();let ne=B.fog,ue=W.isMeshStandardMaterial?B.environment:null,_e=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Gr,ye=(W.isMeshStandardMaterial?H:A).get(W.envMap||ue),Ne=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,ze=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Me=!!G.morphAttributes.position,et=!!G.morphAttributes.normal,ft=!!G.morphAttributes.color,mt=Mi;W.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(mt=v.toneMapping);let $t=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,nt=$t!==void 0?$t.length:0,we=Ae.get(W),Gn=p.state.lights;if(j===!0&&(de===!0||C!==y)){let pn=C===y&&W.id===_;te.setState(W,C,pn)}let it=!1;W.version===we.__version?(we.needsLights&&we.lightsStateVersion!==Gn.state.version||we.outputColorSpace!==_e||z.isBatchedMesh&&we.batching===!1||!z.isBatchedMesh&&we.batching===!0||z.isBatchedMesh&&we.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&we.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&we.instancing===!1||!z.isInstancedMesh&&we.instancing===!0||z.isSkinnedMesh&&we.skinning===!1||!z.isSkinnedMesh&&we.skinning===!0||z.isInstancedMesh&&we.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&we.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&we.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&we.instancingMorph===!1&&z.morphTexture!==null||we.envMap!==ye||W.fog===!0&&we.fog!==ne||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==te.numPlanes||we.numIntersection!==te.numIntersection)||we.vertexAlphas!==Ne||we.vertexTangents!==ze||we.morphTargets!==Me||we.morphNormals!==et||we.morphColors!==ft||we.toneMapping!==mt||we.morphTargetsCount!==nt)&&(it=!0):(it=!0,we.__version=W.version);let yn=we.currentProgram;it===!0&&(yn=Co(W,B,z));let dr=!1,tn=!1,ws=!1,gt=yn.getUniforms(),Dn=we.uniforms;if(Te.useProgram(yn.program)&&(dr=!0,tn=!0,ws=!0),W.id!==_&&(_=W.id,tn=!0),dr||y!==C){Te.buffers.depth.getReversed()?(oe.copy(C.projectionMatrix),HC(oe),GC(oe),gt.setValue(F,"projectionMatrix",oe)):gt.setValue(F,"projectionMatrix",C.projectionMatrix),gt.setValue(F,"viewMatrix",C.matrixWorldInverse);let ui=gt.map.cameraPosition;ui!==void 0&&ui.setValue(F,Le.setFromMatrixPosition(C.matrixWorld)),Je.logarithmicDepthBuffer&&gt.setValue(F,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&gt.setValue(F,"isOrthographic",C.isOrthographicCamera===!0),y!==C&&(y=C,tn=!0,ws=!0)}if(z.isSkinnedMesh){gt.setOptional(F,z,"bindMatrix"),gt.setOptional(F,z,"bindMatrixInverse");let pn=z.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),gt.setValue(F,"boneTexture",pn.boneTexture,I))}z.isBatchedMesh&&(gt.setOptional(F,z,"batchingTexture"),gt.setValue(F,"batchingTexture",z._matricesTexture,I),gt.setOptional(F,z,"batchingIdTexture"),gt.setValue(F,"batchingIdTexture",z._indirectTexture,I),gt.setOptional(F,z,"batchingColorTexture"),z._colorsTexture!==null&&gt.setValue(F,"batchingColorTexture",z._colorsTexture,I));let bs=G.morphAttributes;if((bs.position!==void 0||bs.normal!==void 0||bs.color!==void 0)&&De.update(z,G,yn),(tn||we.receiveShadow!==z.receiveShadow)&&(we.receiveShadow=z.receiveShadow,gt.setValue(F,"receiveShadow",z.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Dn.envMap.value=ye,Dn.flipEnvMap.value=ye.isCubeTexture&&ye.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&B.environment!==null&&(Dn.envMapIntensity.value=B.environmentIntensity),tn&&(gt.setValue(F,"toneMappingExposure",v.toneMappingExposure),we.needsLights&&P3(Dn,ws),ne&&W.fog===!0&&le.refreshFogUniforms(Dn,ne),le.refreshMaterialUniforms(Dn,W,k,Z,p.state.transmissionRenderTarget[C.id]),Nr.upload(F,ep(we),Dn,I)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Nr.upload(F,ep(we),Dn,I),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&gt.setValue(F,"center",z.center),gt.setValue(F,"modelViewMatrix",z.modelViewMatrix),gt.setValue(F,"normalMatrix",z.normalMatrix),gt.setValue(F,"modelMatrix",z.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let pn=W.uniformsGroups;for(let ui=0,fi=pn.length;ui<fi;ui++){let np=pn[ui];O.update(np,yn),O.bind(np,yn)}}return yn}function P3(C,B){C.ambientLightColor.needsUpdate=B,C.lightProbe.needsUpdate=B,C.directionalLights.needsUpdate=B,C.directionalLightShadows.needsUpdate=B,C.pointLights.needsUpdate=B,C.pointLightShadows.needsUpdate=B,C.spotLights.needsUpdate=B,C.spotLightShadows.needsUpdate=B,C.rectAreaLights.needsUpdate=B,C.hemisphereLights.needsUpdate=B}function R3(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(C,B,G){Ae.get(C.texture).__webglTexture=B,Ae.get(C.depthTexture).__webglTexture=G;let W=Ae.get(C);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||$e.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,B){let G=Ae.get(C);G.__webglFramebuffer=B,G.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(C,B=0,G=0){T=C,E=B,b=G;let W=!0,z=null,ne=!1,ue=!1;if(C){let ye=Ae.get(C);if(ye.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(F.FRAMEBUFFER,null),W=!1;else if(ye.__webglFramebuffer===void 0)I.setupRenderTarget(C);else if(ye.__hasExternalTextures)I.rebindTextures(C,Ae.get(C.texture).__webglTexture,Ae.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Me=C.depthTexture;if(ye.__boundDepthTexture!==Me){if(Me!==null&&Ae.has(Me)&&(C.width!==Me.image.width||C.height!==Me.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(C)}}let Ne=C.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(ue=!0);let ze=Ae.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ze[B])?z=ze[B][G]:z=ze[B],ne=!0):C.samples>0&&I.useMultisampledRTT(C)===!1?z=Ae.get(C).__webglMultisampledFramebuffer:Array.isArray(ze)?z=ze[G]:z=ze,R.copy(C.viewport),D.copy(C.scissor),N=C.scissorTest}else R.copy(ae).multiplyScalar(k).floor(),D.copy(be).multiplyScalar(k).floor(),N=Ye;if(Te.bindFramebuffer(F.FRAMEBUFFER,z)&&W&&Te.drawBuffers(C,z),Te.viewport(R),Te.scissor(D),Te.setScissorTest(N),ne){let ye=Ae.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+B,ye.__webglTexture,G)}else if(ue){let ye=Ae.get(C.texture),Ne=B||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,ye.__webglTexture,G||0,Ne)}_=-1},this.readRenderTargetPixels=function(C,B,G,W,z,ne,ue){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Ae.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ue!==void 0&&(_e=_e[ue]),_e){Te.bindFramebuffer(F.FRAMEBUFFER,_e);try{let ye=C.texture,Ne=ye.format,ze=ye.type;if(!Je.textureFormatReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Je.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=C.width-W&&G>=0&&G<=C.height-z&&F.readPixels(B,G,W,z,Ve.convert(Ne),Ve.convert(ze),ne)}finally{let ye=T!==null?Ae.get(T).__webglFramebuffer:null;Te.bindFramebuffer(F.FRAMEBUFFER,ye)}}},this.readRenderTargetPixelsAsync=async function(C,B,G,W,z,ne,ue){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Ae.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ue!==void 0&&(_e=_e[ue]),_e){let ye=C.texture,Ne=ye.format,ze=ye.type;if(!Je.textureFormatReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Je.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=C.width-W&&G>=0&&G<=C.height-z){Te.bindFramebuffer(F.FRAMEBUFFER,_e);let Me=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Me),F.bufferData(F.PIXEL_PACK_BUFFER,ne.byteLength,F.STREAM_READ),F.readPixels(B,G,W,z,Ve.convert(Ne),Ve.convert(ze),0);let et=T!==null?Ae.get(T).__webglFramebuffer:null;Te.bindFramebuffer(F.FRAMEBUFFER,et);let ft=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await VC(F,ft,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Me),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ne),F.deleteBuffer(Me),F.deleteSync(ft),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,B=null,G=0){C.isTexture!==!0&&(Rs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,C=arguments[1]);let W=Math.pow(2,-G),z=Math.floor(C.image.width*W),ne=Math.floor(C.image.height*W),ue=B!==null?B.x:0,_e=B!==null?B.y:0;I.setTexture2D(C,0),F.copyTexSubImage2D(F.TEXTURE_2D,G,0,0,ue,_e,z,ne),Te.unbindTexture()},this.copyTextureToTexture=function(C,B,G=null,W=null,z=0){C.isTexture!==!0&&(Rs("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,C=arguments[1],B=arguments[2],z=arguments[3]||0,G=null);let ne,ue,_e,ye,Ne,ze,Me,et,ft,mt=C.isCompressedTexture?C.mipmaps[z]:C.image;G!==null?(ne=G.max.x-G.min.x,ue=G.max.y-G.min.y,_e=G.isBox3?G.max.z-G.min.z:1,ye=G.min.x,Ne=G.min.y,ze=G.isBox3?G.min.z:0):(ne=mt.width,ue=mt.height,_e=mt.depth||1,ye=0,Ne=0,ze=0),W!==null?(Me=W.x,et=W.y,ft=W.z):(Me=0,et=0,ft=0);let $t=Ve.convert(B.format),nt=Ve.convert(B.type),we;B.isData3DTexture?(I.setTexture3D(B,0),we=F.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(I.setTexture2DArray(B,0),we=F.TEXTURE_2D_ARRAY):(I.setTexture2D(B,0),we=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,B.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,B.unpackAlignment);let Gn=F.getParameter(F.UNPACK_ROW_LENGTH),it=F.getParameter(F.UNPACK_IMAGE_HEIGHT),yn=F.getParameter(F.UNPACK_SKIP_PIXELS),dr=F.getParameter(F.UNPACK_SKIP_ROWS),tn=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,mt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,mt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ye),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ne),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ze);let ws=C.isDataArrayTexture||C.isData3DTexture,gt=B.isDataArrayTexture||B.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let Dn=Ae.get(C),bs=Ae.get(B),pn=Ae.get(Dn.__renderTarget),ui=Ae.get(bs.__renderTarget);Te.bindFramebuffer(F.READ_FRAMEBUFFER,pn.__webglFramebuffer),Te.bindFramebuffer(F.DRAW_FRAMEBUFFER,ui.__webglFramebuffer);for(let fi=0;fi<_e;fi++)ws&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ae.get(C).__webglTexture,z,ze+fi),C.isDepthTexture?(gt&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ae.get(B).__webglTexture,z,ft+fi),F.blitFramebuffer(ye,Ne,ne,ue,Me,et,ne,ue,F.DEPTH_BUFFER_BIT,F.NEAREST)):gt?F.copyTexSubImage3D(we,z,Me,et,ft+fi,ye,Ne,ne,ue):F.copyTexSubImage2D(we,z,Me,et,ft+fi,ye,Ne,ne,ue);Te.bindFramebuffer(F.READ_FRAMEBUFFER,null),Te.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else gt?C.isDataTexture||C.isData3DTexture?F.texSubImage3D(we,z,Me,et,ft,ne,ue,_e,$t,nt,mt.data):B.isCompressedArrayTexture?F.compressedTexSubImage3D(we,z,Me,et,ft,ne,ue,_e,$t,mt.data):F.texSubImage3D(we,z,Me,et,ft,ne,ue,_e,$t,nt,mt):C.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,z,Me,et,ne,ue,$t,nt,mt.data):C.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,z,Me,et,mt.width,mt.height,$t,mt.data):F.texSubImage2D(F.TEXTURE_2D,z,Me,et,ne,ue,$t,nt,mt);F.pixelStorei(F.UNPACK_ROW_LENGTH,Gn),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,it),F.pixelStorei(F.UNPACK_SKIP_PIXELS,yn),F.pixelStorei(F.UNPACK_SKIP_ROWS,dr),F.pixelStorei(F.UNPACK_SKIP_IMAGES,tn),z===0&&B.generateMipmaps&&F.generateMipmap(we),Te.unbindTexture()},this.copyTextureToTexture3D=function(C,B,G=null,W=null,z=0){return C.isTexture!==!0&&(Rs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,C=arguments[2],B=arguments[3],z=arguments[4]||0),Rs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,B,G,W,z)},this.initRenderTarget=function(C){Ae.get(C).__webglFramebuffer===void 0&&I.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?I.setTextureCube(C,0):C.isData3DTexture?I.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?I.setTexture2DArray(C,0):I.setTexture2D(C,0),Te.unbindTexture()},this.resetState=function(){E=0,b=0,T=null,Te.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};var ya=class extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ma=class extends wi{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Sa=new q,wa=new q,sm=new St,Ps=new kr,Jo=new qr,wl=new q,om=new q,Th=class extends kt{constructor(e=new Cn,t=new Ma){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Sa.fromBufferAttribute(t,r-1),wa.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Sa.distanceTo(wa);e.setAttribute("lineDistance",new Xt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jo.copy(i.boundingSphere),Jo.applyMatrix4(r),Jo.radius+=s,e.ray.intersectsSphere(Jo)===!1)return;sm.copy(r).invert(),Ps.copy(e.ray).applyMatrix4(sm);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=h.getX(x),w=h.getX(x+1),M=Ko(this,e,Ps,c,p,w);M&&t.push(M)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(d),p=Ko(this,e,Ps,c,x,m);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=Ko(this,e,Ps,c,x,x+1);p&&t.push(p)}if(this.isLineLoop){let x=Ko(this,e,Ps,c,g-1,d);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ko(n,e,t,i,r,s){let o=n.geometry.attributes.position;if(Sa.fromBufferAttribute(o,r),wa.fromBufferAttribute(o,s),t.distanceSqToSegment(Sa,wa,wl,om)>i)return;wl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(wl);if(!(c<e.near||c>e.far))return{distance:c,point:om.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var am=new q,cm=new q,Ch=class extends Th{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)am.fromBufferAttribute(t,r),cm.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+am.distanceTo(cm);e.setAttribute("lineDistance",new Xt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ba=class extends wi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bm,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function jo(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function BD(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Hr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ph=class extends Hr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cp,endingEnd:cp}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case lp:s=e,a=2*t-i;break;case hp:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case lp:o=e,c=2*i-t;break;case hp:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(r-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,w=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,M=(-1-d)*m+(1.5+d)*x+.5*g,v=d*m-d*x;for(let P=0;P!==a;++P)s[P]=p*o[h+P]+w*o[l+P]+M*o[c+P]+v*o[u+P];return s}},Rh=class extends Hr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(r-t),u=1-h;for(let f=0;f!==a;++f)s[f]=o[l+f]*u+o[c+f]*h;return s}},Ih=class extends Hr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Pn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=jo(t,this.TimeBufferType),this.values=jo(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:jo(e.times,Array),values:jo(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ih(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Rh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ph(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ra:t=this.InterpolantFactoryMethodDiscrete;break;case hh:t=this.InterpolantFactoryMethodLinear;break;case Jc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ra;case this.InterpolantFactoryMethodLinear:return hh;case this.InterpolantFactoryMethodSmooth:return Jc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&BD(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Jc,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(r)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=hh;var Ji=class extends Pn{constructor(e,t,i){super(e,t,i)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=ra;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Dh=class extends Pn{};Dh.prototype.ValueTypeName="color";var Lh=class extends Pn{};Lh.prototype.ValueTypeName="number";var Nh=class extends Hr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let h=l+a;l!==h;l+=4)Tn.slerpFlat(s,0,o,l-a,o,l,c);return s}},Ea=class extends Pn{InterpolantFactoryMethodLinear(e){return new Nh(this.times,this.values,this.getValueSize(),e)}};Ea.prototype.ValueTypeName="quaternion";Ea.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends Pn{constructor(e,t,i){super(e,t,i)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=ra;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Uh=class extends Pn{};Uh.prototype.ValueTypeName="vector";var Oh=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},zD=new Oh,Fh=class{constructor(e){this.manager=e!==void 0?e:zD,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Fh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Aa=class extends kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ta=class extends Aa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},bl=new St,lm=new q,hm=new q,Bh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bs,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;lm.setFromMatrixPosition(e.matrixWorld),t.position.copy(lm),hm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hm),t.updateMatrixWorld(),bl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(bl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var zh=class extends Bh{constructor(){super(new ga(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zs=class extends Aa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new zh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var $h="\\[\\]\\.:\\/",qD=new RegExp("["+$h+"]","g"),Jh="[^"+$h+"]",kD="[^"+$h.replace("\\.","")+"]",VD=/((?:WC+[\/:])*)/.source.replace("WC",Jh),HD=/(WCOD+)?/.source.replace("WCOD",kD),GD=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jh),WD=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jh),XD=new RegExp("^"+VD+HD+GD+WD+"$"),YD=["material","materials","bones","map"],qh=class{constructor(e,t,i){let r=i||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},vt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qD,"")}static parseTrackName(e){let t=XD.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);YD.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=qh;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var G9=new Float32Array(1);var qs=class{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(qt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ca=class extends Ch{constructor(e=10,t=10,i=4473924,r=8947848){i=new Ge(i),r=new Ge(r);let s=t/2,o=e/t,a=e/2,c=[],l=[];for(let f=0,d=0,g=-a;f<=t;f++,g+=o){c.push(-a,0,g,a,0,g),c.push(g,0,-a,g,0,a);let x=f===s?i:r;x.toArray(l,d),d+=3,x.toArray(l,d),d+=3,x.toArray(l,d),d+=3,x.toArray(l,d),d+=3}let h=new Cn;h.setAttribute("position",new Xt(c,3)),h.setAttribute("color",new Xt(l,3));let u=new Ma({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var Pa=class extends ni{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Um={type:"change"},jh={type:"start"},Fm={type:"end"},La=new kr,Om=new bn,$D=Math.cos(70*Am.DEG2RAD),Rt=new q,Kt=2*Math.PI,ct={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Kh=1e-6,Na=class extends Pa{constructor(e,t=null){super(e,t),this.state=ct.NONE,this.enabled=!0,this.target=new q,this.cursor=new q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ji.ROTATE,MIDDLE:ji.DOLLY,RIGHT:ji.PAN},this.touches={ONE:Qi.ROTATE,TWO:Qi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new q,this._lastQuaternion=new Tn,this._lastTargetPosition=new q,this._quat=new Tn().setFromUnitVectors(e.up,new q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new qs,this._sphericalDelta=new qs,this._scale=1,this._panOffset=new q,this._rotateStart=new Oe,this._rotateEnd=new Oe,this._rotateDelta=new Oe,this._panStart=new Oe,this._panEnd=new Oe,this._panDelta=new Oe,this._dollyStart=new Oe,this._dollyEnd=new Oe,this._dollyDelta=new Oe,this._dollyDirection=new q,this._mouse=new Oe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=KD.bind(this),this._onPointerDown=JD.bind(this),this._onPointerUp=jD.bind(this),this._onContextMenu=sL.bind(this),this._onMouseWheel=tL.bind(this),this._onKeyDown=nL.bind(this),this._onTouchStart=iL.bind(this),this._onTouchMove=rL.bind(this),this._onMouseDown=QD.bind(this),this._onMouseMove=eL.bind(this),this._interceptControlDown=oL.bind(this),this._interceptControlUp=aL.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Um),this.update(),this.state=ct.NONE}update(e=null){let t=this.object.position;Rt.copy(t).sub(this.target),Rt.applyQuaternion(this._quat),this._spherical.setFromVector3(Rt),this.autoRotate&&this.state===ct.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=Kt:i>Math.PI&&(i-=Kt),r<-Math.PI?r+=Kt:r>Math.PI&&(r-=Kt),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(Rt.setFromSpherical(this._spherical),Rt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Rt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Rt.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!!c}else if(this.object.isOrthographicCamera){let a=new q(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=c!==this.object.zoom;let l=new q(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Rt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(La.origin.copy(this.object.position),La.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(La.direction))<$D?this.object.lookAt(this.target):(Om.setFromNormalAndCoplanarPoint(this.object.up,this.target),La.intersectPlane(Om,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Kh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Kh||this._lastTargetPosition.distanceToSquared(this.target)>Kh?(this.dispatchEvent(Um),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Kt/60*this.autoRotateSpeed*e:Kt/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Rt.setFromMatrixColumn(t,0),Rt.multiplyScalar(-e),this._panOffset.add(Rt)}_panUp(e,t){this.screenSpacePanning===!0?Rt.setFromMatrixColumn(t,1):(Rt.setFromMatrixColumn(t,0),Rt.crossVectors(this.object.up,Rt)),Rt.multiplyScalar(e),this._panOffset.add(Rt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Rt.copy(r).sub(this.target);let s=Rt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=e-i.left,s=t-i.top,o=i.width,a=i.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Kt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Kt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Kt*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Kt*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Kt*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Kt*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Kt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Kt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Oe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function JD(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function KD(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function jD(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Fm),this.state=ct.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function QD(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ji.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ct.DOLLY;break;case ji.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ct.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ct.ROTATE}break;case ji.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ct.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ct.PAN}break;default:this.state=ct.NONE}this.state!==ct.NONE&&this.dispatchEvent(jh)}function eL(n){switch(this.state){case ct.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ct.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ct.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function tL(n){this.enabled===!1||this.enableZoom===!1||this.state!==ct.NONE||(n.preventDefault(),this.dispatchEvent(jh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Fm))}function nL(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function iL(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Qi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ct.TOUCH_ROTATE;break;case Qi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ct.TOUCH_PAN;break;default:this.state=ct.NONE}break;case 2:switch(this.touches.TWO){case Qi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ct.TOUCH_DOLLY_PAN;break;case Qi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ct.TOUCH_DOLLY_ROTATE;break;default:this.state=ct.NONE}break;default:this.state=ct.NONE}this.state!==ct.NONE&&this.dispatchEvent(jh)}function rL(n){switch(this._trackPointer(n),this.state){case ct.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ct.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ct.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ct.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ct.NONE}}function sL(n){this.enabled!==!1&&n.preventDefault()}function oL(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function aL(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ua=class{parse(e,t={}){t=Object.assign({binary:!1},t);let i=t.binary,r=[],s=0;e.traverse(function(p){if(p.isMesh){let w=p.geometry,M=w.index,v=w.getAttribute("position");s+=M!==null?M.count/3:v.count/3,r.push({object3d:p,geometry:w})}});let o,a=80;if(i===!0){let p=s*2+s*3*4*4+80+4,w=new ArrayBuffer(p);o=new DataView(w),o.setUint32(a,s,!0),a+=4}else o="",o+=`solid exported
`;let c=new q,l=new q,h=new q,u=new q,f=new q,d=new q;for(let p=0,w=r.length;p<w;p++){let M=r[p].object3d,v=r[p].geometry,P=v.index,E=v.getAttribute("position");if(P!==null)for(let b=0;b<P.count;b+=3){let T=P.getX(b+0),_=P.getX(b+1),y=P.getX(b+2);g(T,_,y,E,M)}else for(let b=0;b<E.count;b+=3){let T=b+0,_=b+1,y=b+2;g(T,_,y,E,M)}}return i===!1&&(o+=`endsolid exported
`),o;function g(p,w,M,v,P){c.fromBufferAttribute(v,p),l.fromBufferAttribute(v,w),h.fromBufferAttribute(v,M),P.isSkinnedMesh===!0&&(P.applyBoneTransform(p,c),P.applyBoneTransform(w,l),P.applyBoneTransform(M,h)),c.applyMatrix4(P.matrixWorld),l.applyMatrix4(P.matrixWorld),h.applyMatrix4(P.matrixWorld),x(c,l,h),m(c),m(l),m(h),i===!0?(o.setUint16(a,0,!0),a+=2):(o+=`		endloop
`,o+=`	endfacet
`)}function x(p,w,M){u.subVectors(M,w),f.subVectors(p,w),u.cross(f).normalize(),d.copy(u).normalize(),i===!0?(o.setFloat32(a,d.x,!0),a+=4,o.setFloat32(a,d.y,!0),a+=4,o.setFloat32(a,d.z,!0),a+=4):(o+="	facet normal "+d.x+" "+d.y+" "+d.z+`
`,o+=`		outer loop
`)}function m(p){i===!0?(o.setFloat32(a,p.x,!0),a+=4,o.setFloat32(a,p.y,!0),a+=4,o.setFloat32(a,p.z,!0),a+=4):o+="			vertex "+p.x+" "+p.y+" "+p.z+`
`}}};var ys=F3(o3());var Ot=Uint8Array,ln=Uint16Array,Fd=Int32Array,Bd=new Ot([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),zd=new Ot([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),a3=new Ot([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),d3=function(n,e){for(var t=new ln(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new Fd(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},p3=d3(Bd,2),C9=p3.b,Ld=p3.r;C9[28]=258,Ld[258]=28;var m3=d3(zd,0),MQ=m3.b,c3=m3.r,Nd=new ln(32768);for(tt=0;tt<32768;++tt)li=(tt&43690)>>1|(tt&21845)<<1,li=(li&52428)>>2|(li&13107)<<2,li=(li&61680)>>4|(li&3855)<<4,Nd[tt]=((li&65280)>>8|(li&255)<<8)>>1;var li,tt,wo=(function(n,e,t){for(var i=n.length,r=0,s=new ln(e);r<i;++r)n[r]&&++s[n[r]-1];var o=new ln(e);for(r=1;r<e;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(t){a=new ln(1<<e);var c=15-e;for(r=0;r<i;++r)if(n[r])for(var l=r<<4|n[r],h=e-n[r],u=o[n[r]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)a[Nd[u]>>c]=l}else for(a=new ln(i),r=0;r<i;++r)n[r]&&(a[r]=Nd[o[n[r]-1]++]>>15-n[r]);return a}),hr=new Ot(288);for(tt=0;tt<144;++tt)hr[tt]=8;var tt;for(tt=144;tt<256;++tt)hr[tt]=9;var tt;for(tt=256;tt<280;++tt)hr[tt]=7;var tt;for(tt=280;tt<288;++tt)hr[tt]=8;var tt,kc=new Ot(32);for(tt=0;tt<32;++tt)kc[tt]=5;var tt,P9=wo(hr,9,0);var R9=wo(kc,5,0);var g3=function(n){return(n+7)/8|0},x3=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Ot(n.subarray(e,t))};var I9=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Vc=function(n,e,t){var i=new Error(e||I9[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Vc),!t)throw i;return i};var hi=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8},Mo=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8,n[i+2]|=t>>16},Dd=function(n,e){for(var t=[],i=0;i<n.length;++i)n[i]&&t.push({s:i,f:n[i]});var r=t.length,s=t.slice();if(!r)return{t:_3,l:0};if(r==1){var o=new Ot(t[0].s+1);return o[t[0].s]=1,{t:o,l:1}}t.sort(function(P,E){return P.f-E.f}),t.push({s:-1,f:25001});var a=t[0],c=t[1],l=0,h=1,u=2;for(t[0]={s:-1,f:a.f+c.f,l:a,r:c};h!=r-1;)a=t[t[l].f<t[u].f?l++:u++],c=t[l!=h&&t[l].f<t[u].f?l++:u++],t[h++]={s:-1,f:a.f+c.f,l:a,r:c};for(var f=s[0].s,i=1;i<r;++i)s[i].s>f&&(f=s[i].s);var d=new ln(f+1),g=Ud(t[h-1],d,0);if(g>e){var i=0,x=0,m=g-e,p=1<<m;for(s.sort(function(E,b){return d[b.s]-d[E.s]||E.f-b.f});i<r;++i){var w=s[i].s;if(d[w]>e)x+=p-(1<<g-d[w]),d[w]=e;else break}for(x>>=m;x>0;){var M=s[i].s;d[M]<e?x-=1<<e-d[M]++-1:++i}for(;i>=0&&x;--i){var v=s[i].s;d[v]==e&&(--d[v],++x)}g=e}return{t:new Ot(d),l:g}},Ud=function(n,e,t){return n.s==-1?Math.max(Ud(n.l,e,t+1),Ud(n.r,e,t+1)):e[n.s]=t},l3=function(n){for(var e=n.length;e&&!n[--e];);for(var t=new ln(++e),i=0,r=n[0],s=1,o=function(c){t[i++]=c},a=1;a<=e;++a)if(n[a]==r&&a!=e)++s;else{if(!r&&s>2){for(;s>138;s-=138)o(32754);s>2&&(o(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(o(r),--s;s>6;s-=6)o(8304);s>2&&(o(s-3<<5|8208),s=0)}for(;s--;)o(r);s=1,r=n[a]}return{c:t.subarray(0,i),n:e}},So=function(n,e){for(var t=0,i=0;i<e.length;++i)t+=n[i]*e[i];return t},v3=function(n,e,t){var i=t.length,r=g3(e+2);n[r]=i&255,n[r+1]=i>>8,n[r+2]=n[r]^255,n[r+3]=n[r+1]^255;for(var s=0;s<i;++s)n[r+s+4]=t[s];return(r+4+i)*8},h3=function(n,e,t,i,r,s,o,a,c,l,h){hi(e,h++,t),++r[256];for(var u=Dd(r,15),f=u.t,d=u.l,g=Dd(s,15),x=g.t,m=g.l,p=l3(f),w=p.c,M=p.n,v=l3(x),P=v.c,E=v.n,b=new ln(19),T=0;T<w.length;++T)++b[w[T]&31];for(var T=0;T<P.length;++T)++b[P[T]&31];for(var _=Dd(b,7),y=_.t,R=_.l,D=19;D>4&&!y[a3[D-1]];--D);var N=l+5<<3,U=So(r,hr)+So(s,kc)+o,V=So(r,f)+So(s,x)+o+14+3*D+So(b,y)+2*b[16]+3*b[17]+7*b[18];if(c>=0&&N<=U&&N<=V)return v3(e,h,n.subarray(c,c+l));var L,Z,k,ee;if(hi(e,h,1+(V<U)),h+=2,V<U){L=wo(f,d,0),Z=f,k=wo(x,m,0),ee=x;var re=wo(y,R,0);hi(e,h,M-257),hi(e,h+5,E-1),hi(e,h+10,D-4),h+=14;for(var T=0;T<D;++T)hi(e,h+3*T,y[a3[T]]);h+=3*D;for(var ae=[w,P],be=0;be<2;++be)for(var Ye=ae[be],T=0;T<Ye.length;++T){var X=Ye[T]&31;hi(e,h,re[X]),h+=y[X],X>15&&(hi(e,h,Ye[T]>>5&127),h+=Ye[T]>>12)}}else L=P9,Z=hr,k=R9,ee=kc;for(var T=0;T<a;++T){var j=i[T];if(j>255){var X=j>>18&31;Mo(e,h,L[X+257]),h+=Z[X+257],X>7&&(hi(e,h,j>>23&31),h+=Bd[X]);var de=j&31;Mo(e,h,k[de]),h+=ee[de],de>3&&(Mo(e,h,j>>5&8191),h+=zd[de])}else Mo(e,h,L[j]),h+=Z[j]}return Mo(e,h,L[256]),h+Z[256]},D9=new Fd([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),_3=new Ot(0),L9=function(n,e,t,i,r,s){var o=s.z||n.length,a=new Ot(i+o+5*(1+Math.ceil(o/7e3))+r),c=a.subarray(i,a.length-r),l=s.l,h=(s.r||0)&7;if(e){h&&(c[0]=s.r>>3);for(var u=D9[e-1],f=u>>13,d=u&8191,g=(1<<t)-1,x=s.p||new ln(32768),m=s.h||new ln(g+1),p=Math.ceil(t/3),w=2*p,M=function(F){return(n[F]^n[F+1]<<p^n[F+2]<<w)&g},v=new Fd(25e3),P=new ln(288),E=new ln(32),b=0,T=0,_=s.i||0,y=0,R=s.w||0,D=0;_+2<o;++_){var N=M(_),U=_&32767,V=m[N];if(x[U]=V,m[N]=U,R<=_){var L=o-_;if((b>7e3||y>24576)&&(L>423||!l)){h=h3(n,c,0,v,P,E,T,y,D,_-D,h),y=b=T=0,D=_;for(var Z=0;Z<286;++Z)P[Z]=0;for(var Z=0;Z<30;++Z)E[Z]=0}var k=2,ee=0,re=d,ae=U-V&32767;if(L>2&&N==M(_-ae))for(var be=Math.min(f,L)-1,Ye=Math.min(32767,_),X=Math.min(258,L);ae<=Ye&&--re&&U!=V;){if(n[_+k]==n[_+k-ae]){for(var j=0;j<X&&n[_+j]==n[_+j-ae];++j);if(j>k){if(k=j,ee=ae,j>be)break;for(var de=Math.min(ae,j-2),oe=0,Z=0;Z<de;++Z){var Ee=_-ae+Z&32767,Le=x[Ee],ke=Ee-Le&32767;ke>oe&&(oe=ke,V=Ee)}}}U=V,V=x[U],ae+=U-V&32767}if(ee){v[y++]=268435456|Ld[k]<<18|c3[ee];var ht=Ld[k]&31,Ze=c3[ee]&31;T+=Bd[ht]+zd[Ze],++P[257+ht],++E[Ze],R=_+k,++b}else v[y++]=n[_],++P[n[_]]}}for(_=Math.max(_,R);_<o;++_)v[y++]=n[_],++P[n[_]];h=h3(n,c,l,v,P,E,T,y,D,_-D,h),l||(s.r=h&7|c[h/8|0]<<3,h-=7,s.h=m,s.p=x,s.i=_,s.w=R)}else{for(var _=s.w||0;_<o+l;_+=65535){var dt=_+65535;dt>=o&&(c[h/8|0]=l,dt=o),h=v3(c,h+1,n.subarray(_,dt))}s.i=o}return x3(a,0,i+g3(h)+r)},N9=(function(){for(var n=new Int32Array(256),e=0;e<256;++e){for(var t=e,i=9;--i;)t=(t&1&&-306674912)^t>>>1;n[e]=t}return n})(),U9=function(){var n=-1;return{p:function(e){for(var t=n,i=0;i<e.length;++i)t=N9[t&255^e[i]]^t>>>8;n=t},d:function(){return~n}}};var O9=function(n,e,t,i,r){if(!r&&(r={l:1},e.dictionary)){var s=e.dictionary.subarray(-32768),o=new Ot(s.length+n.length);o.set(s),o.set(n,s.length),n=o,r.w=s.length}return L9(n,e.level==null?6:e.level,e.mem==null?r.l?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):20:12+e.mem,t,i,r)},y3=function(n,e){var t={};for(var i in n)t[i]=n[i];for(var i in e)t[i]=e[i];return t};var Ut=function(n,e,t){for(;t;++e)n[e]=t,t>>>=8};function F9(n,e){return O9(n,e||{},0,0)}var M3=function(n,e,t,i){for(var r in n){var s=n[r],o=e+r,a=i;Array.isArray(s)&&(a=y3(i,s[1]),s=s[0]),s instanceof Ot?t[o]=[s,a]:(t[o+="/"]=[new Ot(0),a],M3(s,o,t,i))}},u3=typeof TextEncoder<"u"&&new TextEncoder,B9=typeof TextDecoder<"u"&&new TextDecoder,z9=0;try{B9.decode(_3,{stream:!0}),z9=1}catch{}function _s(n,e){if(e){for(var t=new Ot(n.length),i=0;i<n.length;++i)t[i]=n.charCodeAt(i);return t}if(u3)return u3.encode(n);for(var r=n.length,s=new Ot(n.length+(n.length>>1)),o=0,a=function(h){s[o++]=h},i=0;i<r;++i){if(o+5>s.length){var c=new Ot(o+8+(r-i<<1));c.set(s),s=c}var l=n.charCodeAt(i);l<128||e?a(l):l<2048?(a(192|l>>6),a(128|l&63)):l>55295&&l<57344?(l=65536+(l&1047552)|n.charCodeAt(++i)&1023,a(240|l>>18),a(128|l>>12&63),a(128|l>>6&63),a(128|l&63)):(a(224|l>>12),a(128|l>>6&63),a(128|l&63))}return x3(s,0,o)}var Od=function(n){var e=0;if(n)for(var t in n){var i=n[t].length;i>65535&&Vc(9),e+=i+4}return e},f3=function(n,e,t,i,r,s,o,a){var c=i.length,l=t.extra,h=a&&a.length,u=Od(l);Ut(n,e,o!=null?33639248:67324752),e+=4,o!=null&&(n[e++]=20,n[e++]=t.os),n[e]=20,e+=2,n[e++]=t.flag<<1|(s<0&&8),n[e++]=r&&8,n[e++]=t.compression&255,n[e++]=t.compression>>8;var f=new Date(t.mtime==null?Date.now():t.mtime),d=f.getFullYear()-1980;if((d<0||d>119)&&Vc(10),Ut(n,e,d<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),e+=4,s!=-1&&(Ut(n,e,t.crc),Ut(n,e+4,s<0?-s-2:s),Ut(n,e+8,t.size)),Ut(n,e+12,c),Ut(n,e+14,u),e+=16,o!=null&&(Ut(n,e,h),Ut(n,e+6,t.attrs),Ut(n,e+10,o),e+=14),n.set(i,e),e+=c,u)for(var g in l){var x=l[g],m=x.length;Ut(n,e,+g),Ut(n,e+2,m),n.set(x,e+4),e+=4+m}return h&&(n.set(a,e),e+=h),e},q9=function(n,e,t,i,r){Ut(n,e,101010256),Ut(n,e+8,t),Ut(n,e+10,t),Ut(n,e+12,i),Ut(n,e+16,r)};function S3(n,e){e||(e={});var t={},i=[];M3(n,"",t,e);var r=0,s=0;for(var o in t){var a=t[o],c=a[0],l=a[1],h=l.level==0?0:8,u=_s(o),f=u.length,d=l.comment,g=d&&_s(d),x=g&&g.length,m=Od(l.extra);f>65535&&Vc(11);var p=h?F9(c,l):c,w=p.length,M=U9();M.p(c),i.push(y3(l,{size:c.length,crc:M.d(),c:p,f:u,m:g,u:f!=o.length||g&&d.length!=x,o:r,compression:h})),r+=30+f+m+w,s+=76+2*(f+m)+(x||0)+w}for(var v=new Ot(s+22),P=r,E=s-r,b=0;b<i.length;++b){var u=i[b];f3(v,u.o,u,u.f,u.u,u.c.length);var T=30+u.f.length+Od(u.extra);v.set(u.c,u.o+T),f3(v,r,u,u.f,u.u,u.c.length,u.o,u.m),r+=16+T+(u.m?u.m.length:0)}return q9(v,r,i.length,E,P),v}function w3(n,e,t){if(n==="scad"){let b="";for(let T of t){let _=T.type==="box"?"cube(["+[T.w,T.d,T.h]+"],center=true)":T.type==="sphere"?"sphere(r="+T.r+",$fn=32)":"cylinder(r="+T.r+",h="+T.h+",center=true)",y="translate(["+[T.x,T.y,T.z]+"]) rotate(["+[T.rx,T.ry,T.rz]+"]) "+_+";";b=b?{union:"union",subtract:"difference",intersect:"intersection"}[T.op]+`(){
`+b+`
`+y+`
}`:y}return`$fn=64;
`+b}let i=[],r=new Map,s=e.map(b=>b.map(T=>{let _=T.join();return r.has(_)||(r.set(_,i.length),i.push(T)),r.get(_)}));if(n==="3mf")return S3({"[Content_Types].xml":_s('<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>'),"_rels/.rels":_s('<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>'),"3D/3dmodel.model":_s('<model unit="millimeter" xml:lang="pt-BR" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02"><resources><object id="1" type="model"><mesh><vertices>'+i.map(([b,T,_])=>'<vertex x="'+b+'" y="'+T+'" z="'+_+'"/>').join("")+"</vertices><triangles>"+s.map(([b,T,_])=>'<triangle v1="'+b+'" v2="'+T+'" v3="'+_+'"/>').join("")+'</triangles></mesh></object></resources><build><item objectid="1"/></build></model>')});let o=[],a=b=>"#"+o.push(b),c=new Map,l=s.map(()=>[]);if(s.forEach((b,T)=>b.forEach((_,y)=>{let R=b[(y+1)%3],D=[_,R].join(),N=[R,_].join();if(c.has(D))throw Error("Aresta duplicada");if(c.set(D,T),c.has(N)){let U=c.get(N);l[T].push(U),l[U].push(T)}})),l.some(b=>b.length!==3))throw Error("STEP requer malha fechada");let h=i.map(b=>a("CARTESIAN_POINT('',("+b.map(T=>T.toFixed(9))+"))")),u=s.map(b=>a("FACE('',("+a("FACE_OUTER_BOUND('',"+a("POLY_LOOP('',("+b.map(T=>h[T])+"))")+",.T.)")+"))")),f=[],d=new Set;s.forEach((b,T)=>{if(d.has(T))return;let _=[T],y=[],R=0;for(;_.length;){let D=_.pop();if(d.has(D))continue;d.add(D),_.push(...l[D]),y.push(u[D]);let[[N,U,V],[L,Z,k],[ee,re,ae]]=s[D].map(be=>i[be]);R+=N*(Z*ae-k*re)-U*(L*ae-k*ee)+V*(L*re-Z*ee)}if(R<=0)throw Error("Cavidade interna sem suporte em STEP");f.push(a("FACETED_BREP('',"+a("CLOSED_SHELL('',("+y+"))")+")"))});let g=a("(GEOMETRIC_REPRESENTATION_CONTEXT(3) GLOBAL_UNIT_ASSIGNED_CONTEXT((#"+(o.length+2)+",#"+(o.length+3)+",#"+(o.length+4)+")) REPRESENTATION_CONTEXT('','3D'))");a("(LENGTH_UNIT() NAMED_UNIT(*) SI_UNIT(.MILLI.,.METRE.))"),a("(NAMED_UNIT(*) PLANE_ANGLE_UNIT() SI_UNIT($,.RADIAN.))"),a("(NAMED_UNIT(*) SI_UNIT($,.STERADIAN.) SOLID_ANGLE_UNIT())");let x=a("FACETED_BREP_SHAPE_REPRESENTATION('',("+f+"),"+g+")"),m=a("APPLICATION_CONTEXT('automotive design')"),p=a("PRODUCT_CONTEXT('',"+m+",'mechanical')"),w=a("PRODUCT('CW3D','CW3D','',("+p+"))"),M=a("PRODUCT_DEFINITION_FORMATION('1','',"+w+")"),v=a("PRODUCT_DEFINITION_CONTEXT('part definition',"+m+",'design')"),P=a("PRODUCT_DEFINITION('design','',"+M+","+v+")"),E=a("PRODUCT_DEFINITION_SHAPE('','',"+P+")");return a("SHAPE_DEFINITION_REPRESENTATION("+E+","+x+")"),`ISO-10303-21;
HEADER;
FILE_DESCRIPTION(('CW3D'),'2;1');
FILE_NAME('model.step','`+new Date().toISOString().slice(0,19)+`',('CW3D'),('CW3D'),'CW3D','CW3D','');
FILE_SCHEMA(('AUTOMOTIVE_DESIGN'));
ENDSEC;
DATA;
`+o.map((b,T)=>"#"+(T+1)+"="+b+";").join(`
`)+`
ENDSEC;
END-ISO-10303-21;`}var Fe=n=>document.getElementById(n),Hc=Fe("view"),Ao=new ya,fr=new Wt(36,1,.01,5e4),Ss=new _a({antialias:!0,preserveDrawingBuffer:!0});Ss.setPixelRatio(Math.min(devicePixelRatio,2));Hc.append(Ss.domElement);Ao.background=new Ge(15594232);fr.up.set(0,0,1);var Gc=new Na(fr,Ss.domElement),Gd=new zs(16775930),b3=new zs(13495039,2);Gd.position.set(-3,-4,7);b3.position.set(3,5,2);var Wd=new Ca(1e3,100,10729424,13950956);Wd.rotation.x=Math.PI/2;Ao.add(Wd,Gd,b3,new Ta(16777215,13228016,1.6));var Yc=()=>Ss.render(Ao,fr);Gc.addEventListener("change",Yc);new ResizeObserver(()=>{let n=Hc.clientWidth,e=Hc.clientHeight;n*e&&(Ss.setSize(n,e),fr.aspect=n/e,fr.updateProjectionMatrix(),Yd())}).observe(Hc);var fn,un,bo,E3=[],hn=0,qd=[1,-1.4,1.1],Ms=[],Xc=[],Xd={color:"#2375df",mat:"Acetinado",light:3,parts:[]},ur=(n,e="union",t=15,i=20,r=i/2,s=0,o=0)=>({type:n,op:e,x:s,y:o,z:r,r:t,h:i,w:30,d:25,rx:0,ry:0,rz:0}),kd={...Xd,parts:[ur("cylinder","union",43,8),ur("cylinder","union",25,21,17),ur("cylinder","union",21,6,30),ur("cylinder","subtract",14,50),...Array.from({length:6},(n,e)=>ur("cylinder","subtract",4,16,4,34*Math.cos(e*Math.PI/3),34*Math.sin(e*Math.PI/3)))]},Vd={box:"Bloco",sphere:"Esfera",cylinder:"Cilindro"},Wc={union:"Uni\xE3o",subtract:"Subtra\xE7\xE3o",intersect:"Interse\xE7\xE3o"},Hd={w:"Largura",d:"Fundo",h:"Altura",r:"Raio",x:"X",y:"Y",z:"Z",rx:"X\xB0",ry:"Y\xB0",rz:"Z\xB0"};function Yd(){let n=un?new Un().setFromObject(un):new Un(new q(-25,-25,0),new q(25,25,30));n.getCenter(Gc.target),fr.position.copy(Gc.target).add(new q(...qd).normalize().multiplyScalar(n.getSize(new q).length()*1.58/Math.min(1,fr.aspect))),Gc.update(),Yc()}function Ui(n,e=!0,t=!1){if(!Array.isArray(n.parts)||n.parts.length>60||!/^#[a-f0-9]{6}$/i.test(n.color)||!["Metal","Fosco","Acetinado"].includes(n.mat)||!Number.isFinite(n.light)||n.light<0||n.light>6)throw Error("Cena inv\xE1lida");let i,{primitives:r,transforms:s,booleans:o,measurements:a}=ys.default;n.parts.forEach((u,f)=>{if(!Object.hasOwn(Vd,u.type)||!Object.hasOwn(Wc,u.op)||!f&&u.op!="union")throw Error("Confira o tipo e a opera\xE7\xE3o inicial");for(let g in Hd)if(!Number.isFinite(u[g])||Math.abs(u[g])>2e3||"wdhr".includes(g)&&u[g]<.01)throw Error("Dimens\xE3o ou posi\xE7\xE3o inv\xE1lida em "+g);let d=u.type==="box"?r.cuboid({size:[u.w,u.d,u.h]}):u.type==="sphere"?r.sphere({radius:u.r,segments:32}):r.cylinder({radius:u.r,height:u.h,segments:64});if(d=s.translate([u.x,u.y,u.z],s.rotate([u.rx,u.ry,u.rz].map(g=>g*Math.PI/180),d)),i=f?o[u.op](i,d):d,!i.polygons.length)throw Error("Resultado vazio na etapa "+(f+1))});let c=[],l=null,h;if(i){if(i=ys.default.geometries.geom3.create(ys.default.geometries.geom3.toPolygons(i).map(g=>ys.default.geometries.poly3.create(g.vertices.map(x=>x.map(m=>+m.toFixed(8)))))),i=ys.default.modifiers.generalize({triangulate:!0},i),c=i.polygons.map(g=>g.vertices),!c.length||c.some(g=>g.length!==3))throw Error("Falha de triangula\xE7\xE3o");let u=new Set;for(let g of c)g.forEach((x,m)=>{let p=g[(m+1)%3],w=x+"|"+p;if(u.has(w)||String(x)===String(p))throw Error("Aresta inv\xE1lida. Ajuste as medidas.");u.add(w)});for(let g of u)if(!u.has(g.split("|").reverse().join("|")))throw Error("Malha aberta. Ajuste as medidas.");let[f,d]=a.measureBoundingBox(i);if(l={mm:d.map((g,x)=>+(g-f[x]).toFixed(3)),volume_mm3:+a.measureVolume(i).toFixed(3),triangles:c.length},!(l.volume_mm3>0))throw Error("Volume inv\xE1lido");h=new Cn,h.setAttribute("position",new Xt(c.flat(2),3)),h.computeVertexNormals(),Wd.position.z=f[2]-.05}e&&fn&&(Ms.push(fn),Ms.length>50&&Ms.shift(),Xc=[]),fn=n,E3=c,bo=l,un&&(Ao.remove(un),un.geometry.dispose(),un.material.dispose(),un=null),h&&(un=new sn(h,new ba({color:n.color,roughness:n.mat==="Metal"?.23:n.mat==="Fosco"?.95:.48,metalness:n.mat==="Metal"?.65:.05,wireframe:Fe("wire").classList.contains("active")})),Ao.add(un)),Gd.intensity=n.light,Fe("stats").textContent=bo?bo.mm.join(" \xD7 ")+" mm   \xB7   "+(bo.volume_mm3/1e3).toFixed(2)+" cm\xB3":"Adicione uma forma",hn=Math.max(0,Math.min(hn,n.parts.length-1)),Zd(),t?Yd():Yc();try{localStorage.setItem("cw3d.v1",JSON.stringify(fn))}catch{Fe("status").textContent="Sem salvamento local"}}function k9(n){try{n()}catch(e){Zd(),Fe("status").textContent=e.message}}function Eo(n,e=!1){k9(()=>{let t=structuredClone(fn);n(t),Ui(t,!0,e)})}function Zd(){Fe("list").replaceChildren(),fn.parts.forEach((t,i)=>{let r=document.createElement("button");r.textContent=i+1+"   "+Vd[t.type]+" \xB7 "+Wc[t.op],r.className=i===hn?"active":"",r.onclick=()=>{hn=i,Zd()},Fe("list").append(r)});for(let t of["color","mat","light"])Fe(t).value=fn[t];Fe("edit").replaceChildren();let n=fn.parts[hn];if(!n)return;let e=t=>"<div class=row>"+t.map(i=>"<label>"+Hd[i]+"<input type=number step=any id=f"+i+' value="'+n[i]+'"></label>').join("")+"</div>";Fe("edit").innerHTML="<h4>"+Vd[n.type]+" "+(hn+1)+' \xB7 mm</h4><div class=row><select aria-label="Opera\xE7\xE3o" id=op '+(hn?"":"disabled")+">"+Object.keys(Wc).map(t=>"<option value="+t+">"+Wc[t]+"</option>").join("")+"</select><button id=del>Remover</button></div>"+e(n.type==="box"?["w","d","h"]:n.type==="sphere"?["r"]:["r","h"])+e(["x","y","z"])+e(["rx","ry","rz"]),Fe("op").value=n.op,Fe("op").onchange=t=>Eo(i=>i.parts[hn].op=t.target.value),Fe("del").onclick=()=>Eo(t=>{t.parts.splice(hn,1),t.parts.length&&(t.parts[0].op="union")},!0);for(let t in Hd)Fe("f"+t)&&(Fe("f"+t).onchange=i=>Eo(r=>r.parts[hn][t]=i.target.valueAsNumber))}for(let n of["color","mat","light"])Fe(n).onchange=e=>Eo(t=>t[n]=n==="light"?+e.target.value:e.target.value);Fe("add").onclick=()=>Eo(n=>{hn=n.parts.length,n.parts.push(ur(Fe("shape").value,"union",15,20,hn?20:10,hn?12:0))},!0);Fe("reset").onclick=()=>Ui(Xd,!0,!0);Fe("demo").onclick=()=>Ui(kd,!0,!0);Fe("undo").onclick=()=>{Ms.length&&(Xc.push(fn),Ui(Ms.pop(),!1,!0))};Fe("redo").onclick=()=>{Xc.length&&(Ms.push(fn),Ui(Xc.pop(),!1,!0))};for(let[n,e]of Object.entries({iso:qd,topo:[0,-1e-5,1],front:[0,-1,0]}))Fe(n).onclick=()=>{qd=e,Yd()};Fe("wire").onclick=()=>{let n=Fe("wire").classList.toggle("active");un&&(un.material.wireframe=n),Yc()};function A3(n){Fe("body").innerHTML=n,Fe("result").textContent="",Fe("dlg").showModal()}Fe("close").onclick=()=>Fe("dlg").close();Fe("out").onclick=()=>{A3("<h3>Exportar modelo</h3><p>Unidade em mm. 3MF cont\xE9m geometria. STEP facetado \xE9 experimental.</p>");for(let n of["json","stl","3mf","scad","step","png"]){let e=document.createElement("button");e.textContent=n.toUpperCase(),e.disabled=!un&&n!="json",e.onclick=()=>{try{let t=n==="json"?JSON.stringify(fn):n==="stl"?new Ua().parse(un,{binary:!0}):n==="png"?null:w3(n,E3,fn.parts),i=document.createElement("a");i.download="cw3d_modelo_exportacao_v01."+n,i.href=t?URL.createObjectURL(new Blob([t])):Ss.domElement.toDataURL(),i.click(),t&&setTimeout(()=>URL.revokeObjectURL(i.href),3e4)}catch(t){Fe("result").textContent=t.message}},Fe("body").append(e)}};function T3({action:n,model:e}){if(n==="replace")Ui({...Xd,...e,parts:e.parts.map(t=>({...ur(t.type),...t}))},!0,!0);else if(n!=="inspect")throw Error("Use inspect ou replace");return{model:fn,metrics:bo}}Fe("bot").onclick=()=>{A3('<h3>Codex \xB7 JSON</h3><p>Inspecione a cena ou edite o JSON e aplique. Desfazer restaura a vers\xE3o anterior.</p><textarea aria-label="Modelo JSON" id=json></textarea><button id=read>Inspecionar</button><button id=go class=blue>Aplicar modelo</button>');function n(e){try{let t=T3({action:e,model:e==="replace"?JSON.parse(Fe("json").value):null});Fe("json").value=JSON.stringify(t.model,null,2),Fe("result").textContent=JSON.stringify(t.metrics)}catch(t){Fe("result").textContent=t.message}}Fe("read").onclick=()=>n("inspect"),Fe("go").onclick=()=>n("replace"),n("inspect")};try{Ui(JSON.parse(localStorage.getItem("cw3d.v1"))||kd,!1,!0)}catch{Ui(kd,!1,!0)}async function V9(){let n=document.modelContext||navigator.modelContext;if(!n)throw Error();await n.registerTool({name:"cw3d_model",description:"Inspect scene or replace entire parametric model in mm. parts ordered: type box (w,d,h), cylinder (r,h), sphere (r); center x,y,z; rotations rx,ry,rz degrees; op union, subtract, intersect. Inspect first.",inputSchema:{type:"object",properties:{action:{type:"string",enum:["inspect","replace"]},model:{type:"object",properties:{parts:{type:"array",items:{type:"object"}}}}},required:["action"]},execute:async e=>({content:[{type:"text",text:JSON.stringify(T3(e))}]})}),Fe("status").textContent="WebMCP registrado \xB7 JSON dispon\xEDvel"}V9().catch(()=>Fe("status").textContent="Codex via JSON \xB7 WebMCP indispon\xEDvel");})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
