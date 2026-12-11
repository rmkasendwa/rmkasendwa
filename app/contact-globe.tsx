'use client';
import {useEffect,useRef} from 'react';
const continents=[
[[-168,66],[-140,70],[-125,55],[-124,42],[-110,25],[-97,18],[-82,25],[-80,32],[-65,48],[-58,55],[-85,73],[-120,75]],
[[-82,12],[-65,10],[-48,0],[-35,-8],[-48,-28],[-65,-55],[-75,-40],[-80,-12]],
[[-52,60],[-25,72],[-30,83],[-60,80]],
[[-10,36],[-9,58],[20,71],[45,66],[60,55],[90,76],[145,70],[175,60],[150,42],[125,30],[105,10],[78,8],[68,25],[48,30],[35,38],[20,36]],
[[-17,35],[10,37],[33,30],[50,12],[40,-12],[27,-35],[15,-34],[0,-10],[-17,15]],
[[112,-12],[145,-10],[154,-27],[145,-40],[116,-34]],[[47,-13],[50,-25],[44,-26]]
];
function inside(x:number,y:number,p:number[][]){let hit=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[c,d]=p[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)hit=!hit;}return hit;}
export default function ContactGlobe(){
 const ref=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{const canvas=ref.current;if(!canvas)return;const ctx=canvas.getContext('2d');if(!ctx)return;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;let frame=0;const dots:number[][]=[];for(let lat=-75;lat<=80;lat+=.85)for(let lon=-180;lon<180;lon+=1.05/Math.max(.35,Math.cos(lat*Math.PI/180)))if(continents.some(p=>inside(lon,lat,p)))dots.push([lon*Math.PI/180,lat*Math.PI/180]);const start=performance.now();
 function draw(now:number){if(!ctx||!canvas)return;const size=canvas.clientWidth||360,dpr=Math.min(devicePixelRatio,2);if(canvas.width!==Math.round(size*dpr)){canvas.width=Math.round(size*dpr);canvas.height=canvas.width;}ctx.setTransform(dpr,0,0,dpr,size/2*dpr,size/2*dpr);ctx.clearRect(-size/2,-size/2,size,size);const R=size*.35,t=reduced?0:(now-start)*.00032;
 const project=(lon:number,lat:number,r=R)=>{const x=Math.cos(lat)*Math.sin(lon),y=Math.sin(lat),z=Math.cos(lat)*Math.cos(lon);return [r*(x*.97+y*.24),r*(x*.24-y*.97),z];};
 const ribbon=(front:boolean)=>{for(let i=0;i<8;i++){const lat=-1.03+i*.29;ctx.beginPath();let active=false;for(let j=0;j<=160;j++){const a=j/160*Math.PI*2;const p=project(a+t*.55,lat+.12*Math.sin(a*3+i+t*.8),R*1.19);if((p[2]>=0)===front){if(active)ctx.lineTo(p[0],p[1]);else ctx.moveTo(p[0],p[1]);active=true;}else active=false;}const g=ctx.createLinearGradient(-R,-R,R,R);g.addColorStop(0,'#e4bad7');g.addColorStop(.48,'#9b9fdf');g.addColorStop(1,'#385d9d');ctx.strokeStyle=g;ctx.lineWidth=size*(.038+.012*Math.cos(i*.7));ctx.lineCap='round';ctx.stroke();ctx.save();ctx.translate(0,-size*.008);ctx.lineWidth=size*.009;ctx.strokeStyle=front?'#e8c9e055':'#6379ac44';ctx.stroke();ctx.restore();}};
 ribbon(false);const ocean=ctx.createRadialGradient(-R*.35,-R*.45,0,0,0,R);ocean.addColorStop(0,'#25516b');ocean.addColorStop(.42,'#102c3c');ocean.addColorStop(.75,'#030b17');ocean.addColorStop(1,'#010207');ctx.fillStyle=ocean;ctx.beginPath();ctx.arc(0,0,R,0,Math.PI*2);ctx.fill();for(const [lon,lat] of dots){const [x,y,z]=project(lon+t,lat);if(z<=0)continue;const noise=Math.sin(lon*173+lat*91)*Math.cos(lat*213-lon*83);ctx.fillStyle=noise>.18?'rgba(255,231,183,'+(.18+.82*z)+')':'rgba(47,105,85,'+(.12+.48*z)+')';ctx.beginPath();ctx.arc(x,y,Math.max(.28,size*.00125),0,Math.PI*2);ctx.fill();}const rim=ctx.createRadialGradient(0,0,R*.88,0,0,R);rim.addColorStop(0,'transparent');rim.addColorStop(.85,'#6ca3ed33');rim.addColorStop(1,'#83a9f477');ctx.fillStyle=rim;ctx.beginPath();ctx.arc(0,0,R,0,Math.PI*2);ctx.fill();ribbon(true);if(!reduced)frame=requestAnimationFrame(draw);}
 draw(start);return()=>cancelAnimationFrame(frame);},[]);
 return <canvas ref={ref} className="world-canvas" aria-hidden="true"/>;
}
