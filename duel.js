// Two people, one screen. Blue: W A S D and F. Red: arrow keys and Enter. On a touch screen each player holds a finger on their own half.
const cv=document.getElementById('c'),g=cv.getContext('2d'),W=900,H=540;cv.width=W;cv.height=H;const msg=document.getElementById('msg'),go=document.getElementById('go');
const D={k:{},on:false,wins:[0,0],touch:[null,null],goal:5,cols:['#4d94ff','#ff5a5f'],names:['Blue','Red']};
D.dir=p=>{const k=D.k,m=p?['arrowright','arrowleft','arrowdown','arrowup']:['d','a','s','w'];let x=(k[m[0]]?1:0)-(k[m[1]]?1:0),y=(k[m[2]]?1:0)-(k[m[3]]?1:0);const t=D.touch[p];if(!x&&!y&&t){x=t.x-t.sx;y=t.y-t.sy;const l=Math.hypot(x,y);if(l<12)return[0,0];return[x/l,y/l]}const l=Math.hypot(x,y)||1;return[x/l,y/l]};
D.fire=p=>D.k[p?'enter':'f']||!!D.touch[p];
D.point=p=>{D.wins[p]++;D.show(D.names[p]+' scores!');if(D.wins[p]>=D.goal){D.on=false;D.show(D.names[p]+' wins the match!');go.textContent='Play again';go.hidden=false}else round()};
D.show=t=>msg.textContent=t+'   Blue '+D.wins[0]+' : '+D.wins[1]+' Red';
const at=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(D.on&&(k.startsWith('arrow')||k==='enter'||k===' '))e.preventDefault();if(!e.repeat&&D.on&&window.tap)tap(k);D.k[k]=true});addEventListener('keyup',e=>D.k[e.key.toLowerCase()]=false);addEventListener('blur',()=>D.k={});
cv.addEventListener('pointerdown',e=>{const [x,y]=at(e),p=x<W/2?0:1;D.touch[p]={id:e.pointerId,x,y,sx:x,sy:y};if(D.on&&window.poke)poke(x,y,p)});
addEventListener('pointermove',e=>{for(const t of D.touch)if(t&&t.id===e.pointerId)[t.x,t.y]=at(e)});for(const n of ['pointerup','pointercancel'])addEventListener(n,e=>D.touch.forEach((t,i)=>{if(t&&t.id===e.pointerId)D.touch[i]=null}));
D.start=()=>{D.wins=[0,0];D.k={};D.touch=[null,null];go.hidden=true;D.on=true;round();D.show('First to '+D.goal+'!');go.blur();msg.scrollIntoView()};go.onclick=D.start;
D.run=()=>{round();let l=performance.now();const f=n=>{const d=Math.min(.033,(n-l)/1000);l=n;if(D.on)step(d);paint();requestAnimationFrame(f)};requestAnimationFrame(f)};
