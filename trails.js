const Z=10,GX=90,GY=54;let R,F,tm;const V=[[1,0],[0,1],[-1,0],[0,-1]];
function round(){F=new Uint8Array(GX*GY);R=[{x:15,y:27,d:0,q:[]},{x:74,y:27,d:2,q:[]}];R.forEach((r,p)=>F[r.y*GX+r.x]=p+1);tm=-.8}
function turn(p,n){const r=R[p],l=r.q.length?r.q[r.q.length-1]:r.d;if((n-l+4)%2&&r.q.length<2)r.q.push(n)}
function tap(k){const a={d:[0,0],s:[0,1],a:[0,2],w:[0,3],arrowright:[1,0],arrowdown:[1,1],arrowleft:[1,2],arrowup:[1,3]}[k];if(a)turn(...a)}
function poke(x,y,p){const r=R[p],l=r.q.length?r.q[r.q.length-1]:r.d,left=x<(p?675:225);turn(p,(l+(left?3:1))%4)}
function step(d){tm+=d;if(tm<.045)return;tm=0;const out=R.map((r,p)=>{if(r.q.length)r.d=r.q.shift();r.x+=V[r.d][0];r.y+=V[r.d][1];return r.x<0||r.y<0||r.x>=GX||r.y>=GY||F[r.y*GX+r.x]>0});if(R[0].x===R[1].x&&R[0].y===R[1].y)out[0]=out[1]=true;
if(out[0]&&out[1]){D.show('Both crashed!');round();return}if(out[0]||out[1]){D.point(out[0]?1:0);return}R.forEach((r,p)=>F[r.y*GX+r.x]=p+1)}
function paint(){g.fillStyle='#0b0e1a';g.fillRect(0,0,W,H);g.strokeStyle='#1b2140';g.lineWidth=1;g.beginPath();for(let i=0;i<=W;i+=50){g.moveTo(i,0);g.lineTo(i,H)}for(let i=0;i<=H;i+=50){g.moveTo(0,i);g.lineTo(W,i)}g.stroke();for(let i=0;i<F.length;i++)if(F[i]){g.fillStyle=D.cols[F[i]-1];g.fillRect(i%GX*Z,Math.floor(i/GX)*Z,Z,Z)}g.fillStyle='#fff';for(const r of R)g.fillRect(r.x*Z,r.y*Z,Z,Z)}
D.run();
