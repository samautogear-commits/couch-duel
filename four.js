let G,who=0,first=1,drop,hov=3,win,pause;D.goal=3;
function round(){G=Array(42).fill(0);who=first;first=1-first;drop=null;win=null;pause=0}
function row4(p){for(let y=0;y<6;y++)for(let x=0;x<7;x++)for(const [a,b] of [[1,0],[0,1],[1,1],[1,-1]]){const c=[0,1,2,3].map(i=>[x+a*i,y+b*i]);if(c.every(([u,v])=>u<7&&v<6&&v>=0&&G[v*7+u]===p+1))return c}return null}
function put(c){if(drop||win||pause>0||c<0||c>6)return;let y=5;while(y>=0&&G[y*7+c])y--;if(y>=0)drop={c,y,py:-40,v:0,p:who}}
function tap(k){const m=who?{arrowleft:-1,arrowright:1,arrowdown:0,enter:0}:{a:-1,d:1,s:0,f:0};if(!(k in m))return;if(m[k])hov=Math.max(0,Math.min(6,hov+m[k]));else put(hov)}
function poke(x){hov=Math.max(0,Math.min(6,Math.floor((x-170)/80)));put(hov)}
function step(d){if(pause>0){if((pause-=d)<=0){if(win){const p=win.p;D.point(p)}else round()}return}if(!drop)return;drop.v+=2600*d;drop.py+=drop.v*d;const ty=70+drop.y*78;if(drop.py>=ty){G[drop.y*7+drop.c]=drop.p+1;const w=row4(drop.p);if(w){win={c:w,p:drop.p};pause=1.4}else if(G.every(Boolean)){pause=1.4;D.show('No one wins this one.')}who=1-who;drop=null}}
function paint(){g.fillStyle='#fff3d6';g.fillRect(0,0,W,H);const X=c=>210+c*80,Y=r=>70+r*78,b=(x,y,p)=>{g.fillStyle=D.cols[p];g.beginPath();g.arc(x,y,32,0,7);g.fill()};if(drop)b(X(drop.c),drop.py,drop.p);g.fillStyle='#26324d';g.beginPath();g.rect(165,28,570,478);for(let r=0;r<6;r++)for(let c=0;c<7;c++){g.moveTo(X(c)+32,Y(r));g.arc(X(c),Y(r),32,0,6.2832,true)}g.fill();G.forEach((v,i)=>{if(v)b(X(i%7),Y(Math.floor(i/7)),v-1)});if(win){g.strokeStyle='#ffd400';g.lineWidth=7;for(const [x,y] of win.c){g.beginPath();g.arc(X(x),Y(y),29,0,7);g.stroke()}}
if(!drop&&!win){g.fillStyle=D.cols[who];g.beginPath();g.moveTo(X(hov)-16,4);g.lineTo(X(hov)+16,4);g.lineTo(X(hov),24);g.fill()}g.font='700 22px Verdana';g.textAlign='center';g.fillStyle=D.cols[who];g.fillText(D.names[who],who?820:82,260);g.fillText('plays',who?820:82,290)}
D.run();
