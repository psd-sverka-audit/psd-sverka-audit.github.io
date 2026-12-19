(()=>{
const root=document.getElementById('sverka-proekt'),find=s=>root.querySelector(s),page=find('.sk-page'),art=find('.sk-art'),pen=find('.sk-pen'),tick=find('.sk-tick'),circle=find('.sk-circle'),rays=find('.sk-rays'),stars=[...root.querySelectorAll('.sk-spark use')],home=find('.sk-home'),panel=find('.sk-panel');
const options={blue:'#086ce0',green:'#00873b',yellow:'#ffc51b',speed:1};
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=x=>Math.min(Math.max(0,x),1),ease=x=>{x=clamp(x);return x*x*(3-2*x)};
const T=tick.getTotalLength(),C=circle.getTotalLength();
let frame=0,played=false;
function position(s,x,y,a){return {x:s.x+(x-s.x)*a,y:s.y+(y-s.y)*a}}
function animate(t){
const f=ease((t-.72)/.56),g=ease((t-2.12)/1.66);
tick.style.strokeDasharray=T+' '+T;tick.style.strokeDashoffset=T*(1-f);
circle.style.strokeDasharray=C+' '+C;circle.style.strokeDashoffset=C*(1-g);
const first=tick.getPointAtLength(0),left=tick.getPointAtLength(T),right=circle.getPointAtLength(0),last=circle.getPointAtLength(C);
let point,angle;
if(t<.72){
const a=ease(t/.72);point=position({x:193,y:83},first.x,first.y,a);point.x-=26*Math.sin(a*Math.PI);angle=30-13*a
}else if(t<1.28){point=tick.getPointAtLength(T*f);angle=17+8*f}
else if(t<2.12){const a=ease((t-1.28)/.84);point=position(left,right.x,right.y,a);point.y-=Math.sin(a*Math.PI)*42;angle=25+13*a}
else if(t<3.78){point=circle.getPointAtLength(C*g);angle=38+Math.sin(Math.PI*2*g)*9}
else{const a=ease((t-3.78)/.64);point=position(last,316,145,a);point.y-=22*Math.sin(a*Math.PI);angle=38-6*a}
pen.setAttribute('transform','translate('+point.x+' '+point.y+') rotate('+angle+')');
rays.style.opacity=String(ease((t-3.87)/.25));
stars.forEach((el,i)=>{const z=clamp((t-3.97-.08*i)/.49);el.style.opacity=String(.94-.55*Math.sin(z*Math.PI));el.style.transformBox='fill-box';el.style.transformOrigin='center';el.setAttribute('opacity',String(1-.5*Math.sin(z*Math.PI)))});
}
function play(){
cancelAnimationFrame(frame);played=true;
if(reduce){animate(5);return}
let start;
function step(now){if(start===undefined)start=now;const t=(now-start)*options.speed*.001;animate(t);if(t<4.9)frame=requestAnimationFrame(step)}
frame=requestAnimationFrame(step)
}
let modelUi=null;
function route(){
 const demo=location.hash==='#primer';
 home.hidden=demo;
 panel.hidden=!demo;
 if(demo){
   cancelAnimationFrame(frame);
   if(!modelUi)modelUi=makeModel(find('.sk-model'));
   modelUi.resize();
   modelUi.play();
   root.scrollIntoView({block:'start',behavior:'instant'});
   find('.sk-top a').focus({preventScroll:true});
 }else{
   if(modelUi)modelUi.stop();
   if(location.hash==='#top'){play();find('.sk-home a[href="#primer"]').focus({preventScroll:true})}
   if(location.hash==='#sverka'){
     const offer=document.querySelector('input[name="stup"][value="сверка"]');
     if(offer&&(!document.getElementById('nextPaid').hidden||document.getElementById('resNext').hidden)){
       offer.checked=true;offer.dispatchEvent(new Event('change'));
     }
     document.getElementById('nomerZak').focus({preventScroll:true});
   }
 }
}
root.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)location.hash='top'});
window.addEventListener('hashchange',route);
animate(5);
if('IntersectionObserver' in window){
 const ob=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)&&!played){ob.disconnect();play()}},{threshold:.45});
 ob.observe(art);
}else play();
route();
function makeModel(rt){
const $=s=>rt.querySelector(s),$$=s=>[...rt.querySelectorAll(s)];

const cv=$('canvas'),ctx=cv.getContext('2d'),flag=$('.srflag'),slider=$('input'),scene=$('.srscene');
const PI=Math.PI,TAU=2*PI,{sin,cos,abs,min,max,sqrt,round,floor,ceil,pow}=Math,clamp=(a,l,h)=>min(h,max(l,a));
const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul=(v,s)=>[v[0]*s,v[1]*s,v[2]*s],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(sqrt(dot(a,a))||1));
let angle=-.36,tilt=.47,ratio=1,W=0,H=0,focus=[0,2,0],scale=1,ex,ey,ez,grp=0;
const faces=[],wires=[],vertices=[],Y=[0,1,0],light=unit([-.52,1,.38]);
const steel=0xa4bccb,deep=0x3c5264,shine=0xd7e7ef,rail=0xffb752,pipe=0x4a829b,ink=0x192f3e;
function point(p){vertices.push(p);return vertices.length-1}
function face(ids,col,n,metal=0){faces.push([ids,col,n,metal,grp])}
function box(x,y,z,w,h,d,c,m=0){
const v=vertices.length;
for(let k=0;k<8;k++)point([x+(k&1?w:-w)/2,y+(k&2?h:-h)/2,z+(k&4?d:-d)/2]);
for(const [i,j,k,l,n] of [[0,1,3,2,[0,0,-1]],[4,5,7,6,[0,0,1]],[0,2,6,4,[-1,0,0]],[1,3,7,5,[1,0,0]],[2,3,7,6,Y],[0,1,5,4,[0,-1,0]]])face([v+i,v+j,v+k,v+l],c,n,m)
}
function cyl(a,b,r,col,N=8,m=.25,rr=r){
const ab=sub(b,a),ax=unit(ab),u=unit(cross(ax,abs(ax[1])>.95?[0,0,1]:Y)),v=cross(ax,u),base=vertices.length,sl=(r-rr)/(Math.hypot(...ab)||1),top=[],low=[];
function dir(t){return add(mul(u,cos(t)),mul(v,sin(t)))}
for(let i=0;i<N;i++){const d=dir(TAU*i/N);low.push(point(add(a,mul(d,r))));top.push(point(add(b,mul(d,rr))))}
for(let i=0;i<N;i++){const j=(i+1)%N;face([low[i],low[j],top[j],top[i]],col,unit(add(dir(TAU*(i+.5)/N),mul(ax,sl))),m)}
face(top,col,ax,m);face(low,col,mul(ax,-1),m)
}
function post(x,z,y,end,r,col,n=10,m=.3,r2=r){cyl([x,y,z],[x,end,z],r,col,n,m,r2)}
function orbit(x,y,z,r,t){return [x+r*cos(t),y,z+r*sin(t)]}
function ring(x,y,z,r,tube,c,n=42){for(let i=0;i<n;i++)cyl(orbit(x,y,z,r,TAU*i/n),orbit(x,y,z,r,TAU*(i+1)/n),tube,c,5)}
function path(ps,r,c,n=8){for(let i=1;i<ps.length;i++)cyl(ps[i-1],ps[i],r,c,n,.4)}
function wire(ps,w=1,a=1){wires.push([ps,w,a])}
function loop(x,y,z,r,w=1,a=1){wire(Array.from({length:81},(_,i)=>orbit(x,y,z,r,TAU*i/80)),w,a)}
box(0,-.37,0,21,.66,12.6,0x344b5b);box(0,-.05,0,20.94,.16,12.55,0x657b89);
box(0,-.78,0,20.55,.2,12.12,0x172832);
for(let j=-4;j<=4;j++)box(j*2.3,.036,0,.024,.014,12.52,0x3e5663);
for(let j=-2;j<=2;j++)box(0,.04,j*2.3,20.9,.014,.026,0x415762);
for(let z of [-6.08,6.08])box(0,.08,z,20.7,.14,.15,steel);
for(let x of [-10.25,10.25])box(x,.08,0,.15,.14,12.12,steel);
for(let i=0;i<15;i++)box(-9.6+1.36*i,.053,5.72,.83,.02,.072,rail);
for(let i=0;i<8;i++)box(9.72,.058,-5.3+1.41*i,.076,.022,.8,rail);
for(let j=0;j<2;j++){
let x=j?4.48:-4.48,z=-.72,R=3.46;
post(x,z,.045,.23,3.82,0x394d58,72);post(x,z,.23,.43,3.73,0x98a8ad,72);
grp=j+1;
post(x,z,.43,.58,3.59,deep,80);
for(let i=0;i<6;i++){
let y=.58+i*.88;
post(x,z,y,y+.87,R,i%2?0xaabfca:0xb4c8d3,96,.89);
post(x,z,y+.858,y+.894,R+.025,0x7894a5,96,.6);
}
post(x,z,5.86,5.99,R+.08,deep,96);
post(x,z,5.99,6.72,R+.04,0x94acbb,96,.22,.48);
for(let i=0;i<24;i++){
const t=TAU*i/24;
cyl(orbit(x,6.008,z,3.48,t),orbit(x,6.744,z,.48,t),.026,steel,5);
let pos=orbit(x,6,z,3.43,t);
post(pos[0],pos[2],5.94,6.67,.031,rail,6);
if(i%2===0)cyl(orbit(x,.6,z,R,t),orbit(x,5.85,z,R,t),.018,0x809cac,5);
}
for(let y of [6.32,6.68])ring(x,y,z,3.43,.03,rail,48);
post(x,z,6.69,6.85,.51,deep,32);post(x,z,6.85,7.17,.285,steel,24);post(x,z,7.17,7.27,.42,shine,24,.3,.30);
post(x+1.3,z+.5,6.43,6.68,.35,deep,24);post(x+1.3,z+.5,6.68,6.75,.4,shine,24);
const lt=1.84;
function ladder(s,h,r=3.68){let pp=orbit(x,h,z,r,lt);return [pp[0]-s*sin(lt),h,pp[2]+s*cos(lt)]}
for(let s of [-.27,.27])path([ladder(s,.4),ladder(s,6.8),ladder(s,6.8,3.34)],.045,rail);
for(let y=.6;y<6.36;y+=.32)cyl(ladder(-.27,y),ladder(.27,y),.028,shine,5);
for(let y=2.1;y<6.6;y+=.78)path(Array.from({length:10},(_,i)=>ladder(.39*cos(i*PI/9),y,3.57+.66*sin(i*PI/9))),.022,rail,5);
for(let s of [-.25,0,.25])cyl(ladder(s,2.1,4.23-abs(s)*.55),ladder(s,6.08,4.23-abs(s)*.55),.021,rail,5);
for(let t of [.72,2.77]){const a=orbit(x,1.3,z,R-.09,t),b=orbit(x,1.3,z,R+.18,t);cyl(a,b,.47,deep,26);cyl(b,orbit(x,1.3,z,R+.27,t),.41,steel,26)}
if(j){
for(let y of [.51,1.46,2.34,3.22,4.1,4.98,5.91])loop(x,y,z,R,y===.51||y===5.91?1.65:.8,y===.51||y===5.91?.99:.57);
for(let i=0;i<24;i++){let t=i*TAU/24;wire([orbit(x,.5,z,R,t),orbit(x,5.93,z,R,t),orbit(x,6.73,z,.48,t)],i%3===0?1.1:.66,i%3===0?.89:.52);wire([orbit(x,6,z,R,t),orbit(x,6.7,z,R,t)],.66,.71)}
loop(x,6.69,z,3.44,1,.89);loop(x,6.33,z,3.44,.7,.7);loop(x,6.77,z,.5);loop(x,7.2,z,.39);
for(let s of [-.27,.27])wire([ladder(s,.4),ladder(s,6.8)],1,.96);
for(let y=.6;y<6.36;y+=.32)wire([ladder(-.27,y),ladder(.27,y)],.7,.84);
for(let y=2.1;y<6.6;y+=.78)wire(Array.from({length:10},(_,i)=>ladder(.39*cos(i*PI/9),y,3.57+.66*sin(i*PI/9))),.72,.76)
}
grp=0;
const xx=x+1.07;
cyl([xx,1.26,2.4],[xx,1.26,3.34],.23,pipe,16);
cyl([xx,1.26,2.64],[xx,1.26,2.79],.36,deep,18);
path(Array.from({length:9},(_,i)=>[xx,.88+.38*cos(i*PI/16),3.34+.38*sin(i*PI/16)]),.23,pipe,10);
cyl([xx,.88,3.72],[xx,.88,4.65],.23,pipe,14);
for(let off of [0,.48]){let X=xx+off;box(X,.32,4.64,.26,.54,.76,deep)}
}
for(let k=0;k<2;k++){
let z=4.65+k*.66,y=.88-k*.33;
cyl([-9.5,y,z],[9.22,y,z],.205-k*.04,k?steel:pipe,16,.54);
for(let n=-4;n<=4;n++){
let x=n*2.1;box(x,.22,z,.2,.36,.41,0x293c45);
cyl([x-.046,y,z],[x+.046,y,z],.25-k*.04,deep,12);
}
}
for(let x of [-6.9,-1.4,3.35,7.55]){
cyl([x-.38,.88,4.65],[x+.38,.88,4.65],.315,deep,16);
for(let i of [-.32,.32])cyl([x+i-.04,.88,4.65],[x+i+.04,.88,4.65],.38,steel,16);
post(x,4.65,1.07,1.6,.09,steel);ring(x,1.6,4.65,.31,.052,0xff6037,14);
for(let t of [0,PI/2])cyl(orbit(x,1.6,4.65,.31,t),orbit(x,1.6,4.65,.31,t+PI),.035,0xeb5633,5)
}
for(let x of [-9.22,9.18]){
path([[x,.89,4.65],[x,.89,-4.94],[x+(x<0?3:-3),.89,-4.94]],.16,pipe,12);
for(let z of [-4,-2,0,2,4])box(x,.39,z,.43,.72,.16,deep);
}
for(let x of [-8.9,-.36,8.75]){
box(x,1.07,-5.18,1.16,2.02,1.15,0x879da7);box(x,2.14,-5.18,1.32,.12,1.28,deep);
for(let i=0;i<5;i++)box(x,1.52+i*.082,-4.59,.76,.037,.04,ink);
box(x,.88,-4.59,.65,.5,.04,0x2d444d);box(x,.88,-4.56,.48,.17,.04,rail)
}

const L=640,lx=unit(cross(Y,light)),ly=cross(light,lx),ls=23,shadow=new Float32Array(L*L).fill(-100);
function tr(points,i,j,k){
const a=points[i],b=points[j],c=points[k],bx=b[0]-a[0],by=b[1]-a[1],cx=c[0]-a[0],cy=c[1]-a[1],D=bx*cy-cx*by;
if(abs(D)<.001)return;
const startX=max(0,ceil(min(a[0],b[0],c[0]))),endX=min(bufW-1,floor(max(a[0],b[0],c[0]))),startY=max(0,ceil(min(a[1],b[1],c[1]))),endY=min(bufH-1,floor(max(a[1],b[1],c[1])));
const ux=cy/D,uy=-cx/D,vx=-by/D,vy=bx/D,dz1=b[2]-a[2],dz2=c[2]-a[2];
for(let y=startY;y<=endY;y++){
let u=(startX-a[0])*ux+(y-a[1])*uy,v=(startX-a[0])*vx+(y-a[1])*vy;
for(let x=startX,q=y*bufW+x;x<=endX;x++,q++,u+=ux,v+=vx){
if(u<-.0001||v<-.0001||u+v>1.0001)continue;
let z=a[2]+dz1*u+dz2*v;
if(z>bufZ[q]){bufZ[q]=z;if(bufId)bufId[q]=curr}
}
}
}
let bufW=L,bufH=L,bufZ=shadow,bufId=null,curr=0;
function raster(points,view,skip=-1){
for(let idx=0;idx<faces.length;idx++){
const f=faces[idx];if(f[4]===skip||dot(f[2],view)<.00001)continue;
const ids=f[0];curr=idx;
for(let k=1;k<ids.length-1;k++)tr(points,ids[0],ids[k],ids[k+1])
}
}
raster(vertices.map(v=>[320+dot(v,lx)*ls,320+dot(v,ly)*ls,dot(v,light)]),light);
const off=()=>document.createElement('canvas'),solid=off(),scan=off(),grid=off();
function proj(p){const q=sub(p,focus);return [W*.5+dot(q,ex)*scale,H*.5-dot(q,ey)*scale,dot(q,ez)]}
let tagX=0,tagY=0,pinX=0,pinY=0,centerX=0,move=0;
function model(quick=false){
const bw=scene.clientWidth,bh=scene.clientHeight;if(!bw||!bh)return;
ratio=quick?1:min(2.35,1550/bw);W=round(bw*ratio);H=round(bh*ratio);
for(let c of [solid,scan,grid,cv]){if(c.width!==W)c.width=W;if(c.height!==H)c.height=H}
ex=[cos(angle),0,-sin(angle)];ez=[sin(angle)*cos(tilt),sin(tilt),cos(angle)*cos(tilt)];ey=cross(ez,ex);
let left=100,right=-100,top=-100,btm=100;
for(let v of vertices){const x=dot(v,ex),y=dot(v,ey);left=min(left,x);right=max(right,x);top=max(top,y);btm=min(btm,y)}
const sw=(right-left),sh=(top-btm);scale=min(W*.958/sw,H*.841/sh);
focus=add(mul(ex,(left+right)*.5),mul(ey,(top+btm)*.5+.045*H/scale));
const pv=vertices.map(proj);
bufW=W;bufH=H;bufZ=new Float32Array(W*H).fill(-100);bufId=new Int32Array(W*H).fill(-1);
raster(pv,ez);
const c=solid.getContext('2d'),d=scan.getContext('2d'),img=c.createImageData(W,H),ximg=d.createImageData(W,H);
const rgb=img.data,xrgb=ximg.data;
const spec=unit(add(light,ez)),sky=unit([.8,.3,-.5]),ux=mul(ex,1/scale),uy=mul(ey,-1/scale);
const shade=faces.map(f=>{
const n=f[2],m=f[3],l=dot(light,n),fr=1-max(0,dot(n,ez)),mx=max(0,dot(n,spec));
const rim=pow(fr,3)*(.08+m*.27),stripe=m*(pow(max(0,dot(n,unit(add(ez,[-.86,0,.28])))),26)*.54+pow(mx,30)*.61);
const ambient=.41+.18*n[1]+.14*max(0,dot(sky,n)),key=.64*max(l,0);
return [(f[1]>>16)&255,(f[1]>>8)&255,f[1]&255,ambient,key,stripe+rim,f[4],l]
});
for(let y=0,q=0;y<H;y++)for(let x=0;x<W;x++,q++){
const I=bufId[q];if(I<0)continue;
const zz=bufZ[q],X=x-W*.5,V=y-H*.5;
const wx=focus[0]+X*ux[0]+V*uy[0]+ez[0]*zz,wy=focus[1]+V*uy[1]+ez[1]*zz,wz=focus[2]+X*ux[2]+V*uy[2]+ez[2]*zz;
const k=shade[I],sx=round(320+ls*(wx*lx[0]+wz*lx[2])),sy=round(320+ls*(wx*ly[0]+wy*ly[1]+wz*ly[2])),sz=wx*light[0]+wy*light[1]+wz*light[2]+min(.76,.075/max(.06,k[7]));
const idx=sy*L+sx;
let lit=k[7]>0?((shadow[idx]>sz?0:1)+(shadow[idx+1]>sz?0:1)+(shadow[idx+L]>sz?0:1)+(shadow[idx+L+1]>sz?0:1))*.25:0;
let ao=1;
if(wy<1.6){const dist=sqrt((abs(wx)-4.48)**2+(wz+.72)**2);ao=.69+.31*clamp((wy-.35)*1.1+max(0,dist-3.7)*.9,0,1)}
const val=(k[3]+k[4]*lit)*ao,hi=k[5]*195*(.28+.72*lit),o=q*4;
rgb[o]=k[0]*val+hi;rgb[o+1]=k[1]*val+hi;rgb[o+2]=k[2]*(val+.035)+hi;rgb[o+3]=255;
if(k[6]===2){xrgb[o]=255;xrgb[o+1]=round(191+rgb[o+1]*.22);xrgb[o+2]=round(188+rgb[o+2]*.22);xrgb[o+3]=228}
else {const gray=(rgb[o]+2*rgb[o+1]+rgb[o+2])*.25;xrgb[o]=rgb[o]*.44+gray*.32;xrgb[o+1]=rgb[o+1]*.54+gray*.45;xrgb[o+2]=rgb[o+2]*.56+gray*.57;xrgb[o+3]=255}
}
c.putImageData(img,0,0);d.putImageData(ximg,0,0);
const g=grid.getContext('2d');g.clearRect(0,0,W,H);g.lineJoin='round';
for(let [ps,w,a] of wires){
g.beginPath();for(let i=0;i<ps.length;i++){let p=proj(ps[i]);if(i===0)g.moveTo(p[0],p[1]);else g.lineTo(p[0],p[1])}
g.strokeStyle='rgba(207,38,48,'+a+')';g.lineWidth=w*ratio*(bw<390?.77:1);g.stroke()
}
d.save();d.shadowColor='#ff6168';d.shadowBlur=0;d.drawImage(grid,0,0);d.restore();
let p=proj([4.48,6.79,-.72]);pinX=p[0];pinY=p[1];centerX=proj([4.48,3,-.72])[0];
const tagWidth=flag.offsetWidth||115,tagHeight=flag.offsetHeight||30;
tagX=clamp(pinX/ratio+(pinX>W*.52?bw*.095:-bw*.13),tagWidth/2+4,bw-tagWidth/2-4)*ratio;tagY=(tagHeight+2)*ratio;
flag.style.left=(tagX/ratio-tagWidth*.5)+'px';flag.style.top='2px';
paint();
}
function paint(){
const progress=+slider.value*.01,seam=W*progress;
slider.style.setProperty('--amount',slider.value+'%');
const scanned=seam>centerX;
const tx=scanned?'Нет в смете':'По проекту';
if(flag.textContent!==tx)flag.textContent=tx;
flag.classList.toggle('srplan',!scanned);
ctx.clearRect(0,0,W,H);
ctx.save();ctx.shadowColor='#0003';ctx.shadowBlur=18*ratio;ctx.shadowOffsetY=6*ratio;
ctx.beginPath();[[-10,-.7,-6],[10,-.7,-6],[10,-.7,6],[-10,-.7,6]].forEach((a,i)=>{let p=proj(a);if(i)ctx.lineTo(p[0],p[1]);else ctx.moveTo(p[0],p[1])});ctx.closePath();ctx.fillStyle='#aeb3be';ctx.fill();ctx.restore();
ctx.save();ctx.beginPath();ctx.rect(seam,0,W-seam,H);ctx.clip();ctx.drawImage(solid,0,0);ctx.restore();
ctx.save();ctx.beginPath();ctx.rect(0,0,seam,H);ctx.clip();ctx.drawImage(scan,0,0);ctx.restore();
if(progress>0&&progress<1){
const g=ctx.createLinearGradient(seam-48*ratio,0,seam+7*ratio,0);g.addColorStop(0,'#74e7ff00');g.addColorStop(.86,'#74e7ff44');g.addColorStop(.87,'#e0ffffdd');g.addColorStop(.91,'#7effff60');g.addColorStop(1,'#7abeff00');ctx.fillStyle=g;ctx.fillRect(seam-48*ratio,0,55*ratio,H);
ctx.fillStyle='#b2f8ff';ctx.fillRect(seam-ratio*.65,0,ratio*1.3,H)
}
ctx.beginPath();ctx.moveTo(tagX,tagY);ctx.lineTo(pinX,pinY);ctx.strokeStyle=scanned?'#cc2733':'#0962d4';ctx.lineWidth=ratio*1.1;ctx.stroke();ctx.beginPath();ctx.arc(pinX,pinY,3*ratio,0,TAU);ctx.fillStyle=ctx.strokeStyle;ctx.fill()
}

let anim=0,drag=null,pending=0,lastBtn=null;

function stop(){cancelAnimationFrame(anim);anim=0;$('.srplay path').setAttribute('d','M5 2 18 10 5 18Z');$('.srplay').setAttribute('aria-label','Показать просвечивание')}
function show(start=0){
stop();slider.value=start;paint();
if(matchMedia('(prefers-reduced-motion: reduce)').matches){slider.value=100;paint();return}
$('.srplay path').setAttribute('d','M4 3H8V17H4ZM12 3H16V17H12Z');$('.srplay').setAttribute('aria-label','Пауза');
let t0=performance.now();
function frame(t){let s=clamp((t-t0-300)/3400,0,1);slider.value=round(start+(100-start)*s);paint();if(s<1)anim=requestAnimationFrame(frame);else{stop()}}
anim=requestAnimationFrame(frame)
}
$('.srplay').onclick=()=>{if(anim){stop()}else show(+slider.value===100?0:+slider.value)};
$('.srleft').onclick=()=>{stop();slider.value=0;paint()};
$('.srright').onclick=()=>show();
slider.oninput=()=>{stop();paint()};
function rotate(d){angle+=d;model()}
$$('[data-turn]').forEach(b=>b.onclick=()=>rotate(+b.dataset.turn*.35));
cv.onpointerdown=e=>{if(e.button!==0)return;drag={x:e.clientX,a:angle};cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(!drag)return;angle=drag.a-(e.clientX-drag.x)*.008;if(!pending)pending=requestAnimationFrame(()=>{pending=0;model(true)})};
function finish(){if(drag){drag=null;cancelAnimationFrame(pending);pending=0;model()}}
cv.onpointerup=finish;cv.onpointercancel=finish;cv.onlostpointercapture=finish;

new ResizeObserver(()=>{if(scene.clientWidth&&Math.abs(scene.clientWidth-W/ratio)>1)model()}).observe(scene);
return {resize:()=>model(),play:()=>show(),stop}
}
})();
