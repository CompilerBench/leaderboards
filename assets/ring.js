(function(){var f=()=>typeof WebGL2RenderingContext<`u`&&`requestPaint`in HTMLCanvasElement.prototype&&`texElementSubImage2D`in WebGL2RenderingContext.prototype,p=Math.PI*2,m=(e,t)=>e+Math.random()*(t-e),h=e=>e[Math.floor(Math.random()*e.length)],i=(e,t)=>{for(let n=0;n<e;n++)t(n,e>1?n/(e-1):0)},a=(e,t,n,r)=>i(t,(t,i)=>e.after(i*n,()=>r(t,i))),o=(e,t,n,r,i,a)=>e.add(`prop`,n,r,{text:e.outline(t),size:i,lit:!1,...a}),s=e=>e.split(/\s+/).filter(Boolean),c=(e,t)=>({x:e.from.x+70*t*e.way,y:e.from.y-10*t,z:40}),l=(e,t,n,r=0)=>({vx:(t.x-e.x)/n*1e3,vy:(t.y-e.y)/n*1e3-r*n/2e3,g:r,life:n}),u=({x:e,y:t},n,r=0)=>Array.from({length:21},(i,a)=>{let o=a/20*p,s=n/(Math.abs(Math.cos(o))**5+Math.abs(Math.sin(o))**5)**.2;return{x:e+Math.cos(o+r)*s,y:t+Math.sin(o+r)*s,z:-20}}),d=(e,t,n,r,i)=>a(e,n,r,(n,r)=>i(e.body?.()??t.from,n,r)),e=(e,t,n,r={})=>({role:`windup`,at:`me`,ms:e,n:t,draw:n,...r}),t=(e,t,n,r={})=>({role:`travel`,at:`them`,ms:e,n:t,draw:n,...r}),n=(e,t,n,r={})=>({role:`payoff`,at:`them`,ms:e,n:t,draw:n,...r}),r=(e,t,n,r={})=>({role:`mood`,at:`mid`,ms:e,n:t,draw:n,...r});e(500,46,(e,t,{p:n,k:r,ms:i,n:o,color:s})=>a(e,o,i*.75,t=>{let i=m(0,p),a=m(90,190)*r;e.add(`dot`,{x:n.x+Math.cos(i)*a,y:n.y+Math.sin(i)*a,z:m(-80,80)},s(t),{vx:-Math.cos(i)*a*2.8,vy:-Math.sin(i)*a*2.8,life:340,size:m(3,7)*r})})),e(700,70,(e,t,{p:n,k:r,ms:i,n:o,color:s})=>a(e,o,i,t=>{let i=m(-1,1);e.add(`spark`,{x:n.x+i*78*r,y:n.y+m(20,95)*r,z:m(-40,50)},s(t),{vy:-m(320,620)*r,vx:-i*60,life:m(260,460),size:m(3,8)*r}),t%9==0&&e.add(`glow`,n,s(1),{size:90*r,grow:60*r,life:380})})),e(700,12,(e,t,{p:n,k:r,ms:o,n:c,color:l,text:u})=>{let[d,f]=[s(u),m(0,p)];e.ring({x:n.x,y:t.floor},l(1),150*r,o,.22),a(e,14,o,t=>i(c,i=>{let a=f+i/c*p+t*.16;e.add(`glyph`,{x:n.x+Math.cos(a)*118*r,y:n.y+40*r-t*5*r,z:Math.sin(a)*118*r},l(i),{text:d[i%d.length],life:150,size:24*r})}))},{text:`{ } ; < >`}),e(650,6,(e,t,{p:n,k:r,ms:s,n:c,color:l,shape:u})=>a(e,26,s,t=>i(c,i=>{let a=i/c*p+t*.34,s={x:n.x+Math.cos(a)*112*r,y:n.y+Math.sin(a*.7)*26*r,z:Math.sin(a)*112*r};u?o(e,u,s,l(i),34*r,{life:122,age:90,turn:a}):e.add(`dot`,s,l(i),{life:130,size:13*r})}))),e(600,3,(e,t,{p:n,k:r,ms:a,n:s,color:c,shape:l})=>{i(s,t=>e.after(t*a*.2,()=>e.ring(n,t%2?`#fff`:c(t),(70+t*30)*r,a*.8))),l&&o(e,l,{...n,z:95},c(1),170*r,{life:a,grow:26*r}),e.add(`glow`,n,c(0),{size:130*r,life:a})}),e(600,16,(e,t,{p:n,k:r,ms:i,n:o,color:s})=>a(e,o,i,t=>{let i=m(0,p),a={x:n.x+Math.cos(i)*m(80,130)*r,y:n.y+Math.sin(i)*m(70,110)*r,z:40},o=[0,.3,.55,.8,1].map(e=>({x:n.x+(a.x-n.x)*(.45+e*.55)+m(-13,13)*r,y:n.y+(a.y-n.y)*(.45+e*.55)+m(-13,13)*r,z:40}));e.add(`path`,n,s(t),{points:o,size:3*r,life:120})}),{color:`sky`}),e(720,3,(e,t,{p:n,k:r,ms:a,n:o,color:c,text:l})=>{let u=s(l);i(o,t=>e.after(t*a/o,()=>e.add(`glyph`,{x:n.x,y:n.y-120*r,z:60},c(t),{text:u[t%u.length],life:a/o+60,size:96*r,grow:-46*r})))},{text:`3 2 1`}),e(650,22,(e,t,{p:n,k:r,ms:i,n:o,color:c,text:l})=>{let u=s(l);a(e,o,i,t=>e.add(`glyph`,{x:n.x+(t%3-1)*74*r,y:n.y+90*r,z:-50},c(t),{text:u[t%u.length],vy:-330*r,life:640,size:21*r}))},{text:`let if for => ; {}`}),e(520,26,(e,t,{p:n,k:r,ms:i,n:o,color:s})=>a(e,o,i,t=>{let i=t%2?1:-1;e.add(`smoke`,{x:n.x+i*62*r,y:n.y-40*r,z:20},s(t),{vx:i*m(240,380)*r,vy:m(-140,-40),drag:.9,life:620,size:12*r,grow:46*r,lit:!1})}),{color:`white`}),e(800,9,(e,t,{p:n,k:r,ms:a,n:o,color:s})=>{i(o,i=>e.add(`line`,n,s(i),{points:[{x:n.x+(i/o-.5)*24*r,y:-20,z:-10},{x:n.x+(i/(o-1)-.5)*170*r,y:t.floor,z:-10}],size:5*r,life:a})),e.ring({x:n.x,y:t.floor},s(0),110*r,a,.22)},{color:`white`}),e(760,4,(e,t,{p:n,k:r,ms:a,n:o,color:s})=>i(o,t=>e.after(t*a/o+t%2*-60,()=>{e.ring(n,s(t),(t%2?190:120)*r,420),e.add(`glow`,n,s(1),{size:110*r,grow:50*r,life:260})}))),e(560,5,(e,t,{p:n,k:r,ms:a,n:s,color:c})=>i(s,i=>e.after(i*a/s,()=>{let a=n.x+(i-(s-1)/2)*92*r;o(e,`logo`,{x:a,y:n.y,z:-70},c(i),92*r,{life:420,vx:(t.from.x-a)*1.4}),e.add(`smoke`,{x:a,y:t.floor},`#cfc4e6`,{life:420,size:20*r,grow:40*r,lit:!1})}))),e(460,30,(e,t,{p:n,k:r,ms:i,n:o,color:s})=>a(e,o,i,t=>{let i=n.y+m(-90,90)*r,a=m(30,120)*r,o=n.x+m(-60,60)*r;e.add(`line`,n,s(t),{points:[{x:o-a/2,y:i,z:50},{x:o+a/2,y:i,z:50}],size:m(3,10)*r,life:70})}),{color:`rainbow`}),e(560,30,(e,t,{k:n,ms:r,n:i,color:a})=>d(e,t,i,r,(r,i,o)=>{let s={x:r.x-62*n*t.way,y:r.y+26*n,z:90},c=(10+30*o*o)*n;i%3==0&&e.add(`glow`,s,a(2),{z:88,size:c*2.1,grow:c,life:130}),e.add(`dot`,s,a(1),{size:c*(.9+.2*Math.sin(i*2.1)),life:45});for(let t=0;t<2;t++){let r=m(0,p),o=m(90,170)*n;e.add(`spark`,{x:s.x+Math.cos(r)*o,y:s.y+Math.sin(r)*o,z:90},a(i+t),{vx:-Math.cos(r)*o*4.4,vy:-Math.sin(r)*o*4.4,life:210,size:m(2,4)*n})}i%5==0&&e.add(`ring`,s,a(1),{size:(70+50*o)*n,grow:-(60+40*o)*n,life:240})}),{color:`sky`}),e(640,34,(e,t,{k:n,ms:r,n:i,color:a})=>d(e,t,i,r,(t,r,i)=>{let o={x:t.x,y:t.y-(118+46*i)*n,z:60},s=(16+62*i)*n;r%3==0&&e.add(`glow`,o,a(2),{z:50,size:s*2,grow:s*.4,life:150}),e.add(`dot`,o,a(0),{size:s*1.1,life:45}),e.add(`ring`,o,a(1),{size:s*1.15,grow:10*n,life:120,turn:.62+.3*Math.sin(r*.8)});let c=m(0,p);e.add(`dot`,{x:o.x+Math.cos(c)*260*n,y:o.y+Math.sin(c)*200*n,z:m(-60,120)},a(r),{vx:-Math.cos(c)*780*n,vy:-Math.sin(c)*600*n,life:310,size:m(4,8)*n})}),{color:`gold`}),e(480,44,(e,t,{k:n,ms:r,n:i,color:a})=>{let o=e.body?.()??t.from;e.ring({x:o.x,y:t.floor},a(0),230*n,520,.22),e.dust({x:o.x,y:t.floor},7,1.6),d(e,t,i,r,(r,i)=>{let o=m(-1,1);i%3==0&&e.add(`shard`,{x:r.x+o*150*n,y:t.floor,z:m(-60,100)},`#8d86a6`,{vy:-m(60,130)*n,g:-m(160,420),life:m(420,760),size:m(5,14)*n,spin:m(-4,4),flip:m(-4,4),lit:!1}),e.add(`spark`,{x:r.x+o*92*n,y:t.floor-m(0,50)*n,z:m(-40,60)},a(i),{vy:-m(520,980)*n,life:m(200,380),size:m(3,9)*n})})}),e(510,26,(e,t,{k:n,ms:r,n:i,color:a})=>d(e,t,i,r,(r,i,o)=>{for(let i of[0,Math.PI]){let s=o*p*1.15+i,c=Array.from({length:7},(e,i)=>({x:r.x+Math.cos(s-i*.13)*106*n*t.way,y:r.y+Math.sin(s-i*.13)*96*n,z:70}));e.add(`path`,r,a(+!!i),{points:c,size:5*n,life:190})}}),{color:`gold`}),e(360,7,(e,t,{k:n,ms:r,n:i,color:a})=>d(e,t,i,r,(r,i)=>{e.add(`path`,r,a(i),{points:u(r,76*n),size:4*n,life:380});for(let i of[-50,-14,30])e.ray({x:r.x-130*n*t.way,y:r.y+(i+m(-10,10))*n,z:-10},{x:r.x+20*n*t.way,y:r.y+i*n,z:-10},a(1),1.6*n,200)})),e(520,34,(e,t,{k:n,ms:r,n:i,color:a})=>d(e,t,i,r,(t,r,i)=>{for(let o of[0,p/3,p*2/3]){let s=r*.62+o,c=(64+46*i)*n;e.add(`dot`,{x:t.x+Math.cos(s)*c,y:t.y+74*n,z:Math.sin(s)*c},a(r>>2),{vy:-90*n,life:420,size:(17-6*i)*n,grow:-11*n})}r%4==0&&e.add(`ring`,{x:t.x,y:t.y+60*n,z:10},a(1),{size:60*n,grow:70*n,life:340,turn:.24}),e.add(`spark`,{x:t.x+m(-50,50)*n,y:t.y+60*n,z:40},a(0),{vy:-m(300,700)*n,life:240,size:5*n})}),{color:`fire`}),e(620,40,(e,t,{k:n,ms:r,n:i,color:a})=>d(e,t,i,r,(r,i)=>{let o=i%5/4;e.add(`ring`,{x:r.x,y:r.y+(70-130*o)*n,z:1},a(i),{size:(76+40*o)*n,grow:46*n,life:210,turn:.2});let s=i*.9;e.add(`spark`,{x:r.x+Math.cos(s)*130*n,y:r.y+(40-100*o)*n,z:Math.sin(s)*120},`#ffffff`,{vx:-Math.sin(s)*900*n,vy:-60,life:170,size:4*n}),i%6==0&&e.dust({x:r.x,y:t.floor},2,1.5)})),e(760,46,(e,t,{k:n,ms:r,n:i,color:a})=>d(e,t,i,r*.9,(r,i)=>{let o={x:r.x+m(104,168)*n*t.way,y:r.y+m(-64,52)*n,z:m(50,120)};e.ray({x:r.x+40*n*t.way,y:r.y+m(-34,34)*n,z:80},o,a(i%4?0:1),m(4,8)*n,80),e.add(`ring`,o,i%4?a(0):a(1),{size:8*n,grow:m(34,62)*n,life:190}),i%3==0&&e.burst(o,a(0),3,420*n,t.way)})),e(450,20,(e,t,{k:n,ms:r,n:i,color:a})=>d(e,t,i,r*.7,(r,i,o)=>{let s=(e,i)=>Array.from({length:12},(a,s)=>{let c=-.4+o*4.6-i-s*.1;return{x:r.x+Math.cos(c)*e*n*t.way,y:r.y-Math.sin(c)*e*n,z:90}});e.add(`path`,r,a(0),{points:s(150,0),size:15*n,life:190}),e.add(`path`,r,a(1),{points:s(128,.06),size:7*n,life:260});let c=s(160,0)[0];e.add(`spark`,c,a(i),{vx:m(-160,160)*n,vy:m(-260,60)*n,life:380,size:4*n})}),{color:`sky`}),e(620,44,(e,t,{k:n,ms:r,n:a,color:o})=>{d(e,t,a,r,(t,r)=>{let i=r*.8;for(let a of[0,Math.PI])e.add(`dot`,{x:t.x+Math.cos(i+a)*96*n,y:t.y+m(-50,50)*n,z:Math.sin(i+a)*96*n},o(r>>2),{life:260,size:11*n,grow:-8*n});r%3==0&&e.add(`ring`,{...t,z:1},o(1),{size:110*n,grow:24*n,life:200,turn:.22})}),e.after(r,()=>{let r={x:(e.body?.()??t.from).x,y:t.floor};i(18,()=>e.add(`shard`,{x:r.x+m(-70,70)*n,y:r.y,z:m(-60,110)},`#a79fc0`,{vx:m(-420,420)*n,vy:-m(300,900)*n,g:1900,life:m(600,1e3),size:m(9,24)*n,spin:m(-9,9),flip:m(-9,9),floor:t.floor-4,bounce:.35,lit:!1})),i(3,t=>e.ring(r,t?o(t):`#ffffff`,(230+t*120)*n,520,.2)),e.dust(r,16,2.2),e.shake(.9)})}),e(520,16,(e,t,{k:n,ms:r,n:a,color:o})=>{let s=e.body?.()??t.from;e.add(`veil`,{x:0,y:0},`#02010a`,{size:.86,life:r+260,lit:!1}),i(a,t=>{let i=t/a*p+.1;e.ray({x:s.x+Math.cos(i)*100*n,y:s.y+Math.sin(i)*100*n,z:-30},{x:s.x+Math.cos(i)*m(420,760)*n,y:s.y+Math.sin(i)*m(420,760)*n,z:-30},t%3?o(0):`#ffffff`,m(2,7)*n,r)});for(let i of[[190,0],[0,130]])e.ray({x:s.x+34*n*t.way-i[0]*n,y:s.y-30*n-i[1]*n,z:130},{x:s.x+34*n*t.way+i[0]*n,y:s.y-30*n+i[1]*n,z:130},`#ffffff`,5*n,r*.7);e.add(`path`,s,`#ffffff`,{points:u(s,80*n),size:6*n,life:r}),e.slow(r*.5,.45)}),t(330,34,(e,t,{p:n,k:r,ms:o,n:s,color:u})=>{let d=c(t,r),f=l(d,{...n,x:n.x-30*r*t.way},o);e.add(`glow`,d,u(2),{...f,z:60,size:130*r}),e.add(`dot`,d,u(1),{...f,z:90,size:74*r}),e.add(`dot`,d,u(0),{...f,z:96,size:34*r}),e.burst(d,u(0),16,640*r,t.way),a(e,s,o,(i,a)=>{let o={x:d.x+(n.x-d.x)*a,y:d.y+(n.y-d.y)*a,z:70};i%5==0&&e.add(`ring`,o,u(2),{size:40*r,grow:44*r,life:260,turn:1.9}),e.add(`dot`,{...o,y:o.y+m(-26,26)*r},u(i%3?2:1),{vx:-240*t.way*r,life:m(220,420),size:m(6,15)*r,grow:-8});let s=Math.sin(i*1.1)*44*r;e.add(`spark`,{x:o.x,y:o.y+s,z:Math.cos(i*1.1)*60},u(1),{vx:500*t.way*r,life:190,size:5*r})}),e.after(o,()=>{e.ripple?.(n,.7),i(3,t=>e.ring(n,t%2?`#fff`:u(1),(200+t*110)*r,420))})},{color:`sky`}),t(170,3,(e,t,{p:n,k:r,ms:a,n:o,color:s})=>{let l=c(t,r);e.add(`glow`,l,s(1),{size:70*r,life:a+420}),i(o,i=>e.after(a*.35+i*40,()=>{e.ray(l,{x:n.x+70*r*t.way,y:n.y,z:30},s(i),(26-i*7)*r,460),e.burst(n,s(i),14,620*r,t.way)}))}),t(420,1,(e,t,{p:n,k:r,ms:i,color:o})=>{let s=c(t,r),u=l(s,n,i);e.add(`dot`,s,o(0),{...u,size:34*r}),e.add(`glow`,s,o(2),{...u,size:100*r}),a(e,40,i,(i,a)=>e.add(`dot`,{x:s.x+(n.x-s.x)*a+m(-12,12)*r,y:s.y+(n.y-s.y)*a+m(-14,14)*r,z:30},o(i),{vy:-90,vx:-60*t.way,life:m(240,420),size:m(8,22)*r,grow:-6}))},{color:`fire`}),t(420,6,(e,t,{p:n,k:r,ms:i,n:s,color:c,shape:u})=>a(e,s,i*.45,(a,s)=>{let d={x:t.from.x+40*r*t.way,y:t.from.y-80*r+s*100*r,z:m(-30,80)},f=l(d,{x:n.x,y:n.y+(s-.5)*90*r},i*.55);u?o(e,u,d,c(a),38*r,{...f,turn:t.way<0?Math.PI:0}):e.add(`spark`,d,c(a),{...f,size:9*r})})),t(440,6,(e,t,{p:n,k:r,ms:i,n:o,color:s})=>a(e,o,i*.5,a=>{let o=c(t,r);e.add(`ring`,o,s(a),{...l(o,n,i*.5),size:16*r,grow:100*r,life:i*.5+60,turn:1.7})})),t(560,50,(e,t,{p:n,k:r,ms:i,n:o,color:s})=>a(e,o,i*.5,a=>{let o={x:t.from.x-m(0,90)*r*t.way,y:t.from.y+m(-110,60)*r,z:m(-60,110)};e.add(`dot`,o,s(a),{...l(o,{x:n.x+m(-40,40)*r,y:n.y+m(-50,50)*r},i*.5),size:m(4,9)*r})})),t(520,1,(e,t,{p:n,k:r,ms:i,color:s,shape:u})=>{let d=c(t,r);o(e,u,d,s(1),74*r,{...l(d,n,i,700),spin:24*t.way}),e.after(i,()=>o(e,u,n,s(1),74*r,{...l(n,d,i*.9,1100),spin:-24*t.way})),a(e,12,i,(t,i)=>e.ring({x:d.x+(n.x-d.x)*i,y:d.y+(n.y-d.y)*i-Math.sin(i*Math.PI)*90*r},s(t),34*r,220))},{shape:`star`}),t(480,1,(e,t,{p:n,k:r,ms:i,color:a,shape:s})=>{let c={x:t.from.x,y:t.from.y-90*r,z:30};o(e,s,c,a(1),84*r,{...l(c,n,i,2400),spin:9*t.way,flip:6}),e.after(i,()=>o(e,s,n,a(1),84*r,{vx:240*t.way,vy:-420,g:1900,spin:7*t.way,flip:5,floor:t.floor-30*r,bounce:.4,life:1300}))},{shape:`crate`}),t(460,1,(e,t,{p:n,k:r,ms:i,color:a,shape:s})=>{e.ring({x:n.x,y:t.floor},a(0),90*r,i,.22),o(e,s,{x:n.x,y:-130*r,z:20},a(1),104*r,{...l({x:n.x,y:-130*r},{x:n.x,y:n.y-70*r},i,2600),flip:.6}),e.after(i,()=>{o(e,s,{x:n.x,y:n.y-70*r,z:90},a(1),104*r,{vx:90*t.way,vy:-260,g:1900,spin:2.4*t.way,floor:t.floor-46*r,bounce:.3,life:1500,age:90}),e.dust({x:n.x,y:t.floor},16,1.8)})},{shape:`anvil`}),t(620,14,(e,t,{p:n,k:r,ms:i,n:s,color:c,shape:l})=>a(e,s,i*.75,i=>{o(e,l,{x:n.x+m(-130,130)*r,y:-40,z:m(-60,130)},c(i),m(30,52)*r,{vy:700,g:1700,spin:m(-8,8),flip:m(-6,6),floor:t.floor-14*r,bounce:.45,life:1500})}),{shape:`coin`}),t(560,1,(e,t,{p:n,k:r,ms:i,color:s,shape:c})=>{let l=t.floor-46*r;o(e,c,{x:t.from.x+60*r*t.way,y:l,z:60},s(1),92*r,{vx:(n.x-t.from.x)/i*1e3,spin:13*t.way,life:i+260}),a(e,9,i,(r,i)=>e.dust({x:t.from.x+(n.x-t.from.x)*i,y:t.floor},2))},{shape:`gear`}),t(560,60,(e,t,{p:n,k:r,ms:i,n:o,color:s})=>a(e,o,i,(i,a)=>{let o=c(t,r);e.add(`dot`,{x:o.x+(n.x-o.x)*a,y:t.floor-40*r+(n.y-t.floor+40*r)*a*a+Math.sin(i/3.2)*34*r,z:Math.cos(i/3.2)*50},s(i>>2),{life:420,size:(19-7*Math.abs(a-.6))*r,grow:-8})})),t(420,12,(e,t,{p:n,k:r,ms:i,n:o,color:s})=>a(e,o,i,(a,o)=>{let c=t.from,[l,u]=[c.x+(n.x-c.x)*o,c.y+(n.y-c.y)*o+Math.sin(o*Math.PI)*26*r];e.add(`ring`,{x:l,y:u,z:60},s(a),{size:21*r,life:i*(1-o)+460,turn:a%2?.5:1})}),{color:`steel`}),t(300,3,(e,t,{p:n,k:r,ms:a,n:o,color:s})=>i(o,i=>e.after(a*(.4+i*.2),()=>{let a=c(t,r),l=(o-1-i)*90*r,u=Array.from({length:13},(e,t)=>({x:a.x+(n.x-a.x)*t/12,y:a.y+(n.y-a.y)*t/12-Math.sin(t/12*Math.PI)*l,z:60}));e.add(`path`,a,s(i),{points:u,size:7*r,life:150})}))),t(460,12,(e,t,{p:n,k:r,ms:o,n:s,color:c})=>a(e,s,o,(a,o)=>{let s=t.from.x+60*r*t.way+(n.x-t.from.x-60*r*t.way)*o;i(3,()=>e.add(`shard`,{x:s+m(-16,16)*r,y:t.floor,z:m(-40,90)},c(a),{vy:m(-560,-240)*r,vx:m(-60,60),g:1700,life:700,size:m(10,26)*r,spin:m(-9,9),lit:!1})),e.add(`line`,{x:s,y:t.floor},`#ffb35c`,{points:[{x:s-24*r,y:t.floor,z:50},{x:s+24*r,y:t.floor+m(-6,6),z:50}],size:5*r,life:620})}),{color:`steel`}),t(520,30,(e,t,{p:n,k:r,ms:i,n:o,color:u,text:d})=>{let f=s(d);a(e,o,i*.55,a=>{let o={...c(t,r),y:t.from.y+m(-34,26)*r,z:m(0,90)};e.add(`glyph`,o,u(a),{...l(o,{x:n.x,y:n.y+m(-46,46)*r},i*.45),text:f[a%f.length],size:m(18,32)*r})})},{text:`0 1`}),t(760,90,(e,t,{p:n,k:r,ms:i,n:o,color:s})=>a(e,o,i,(i,a)=>{let o=Math.random();e.add(`ring`,{x:t.from.x+(n.x-t.from.x)*Math.min(1,a*1.1)+Math.sin(i/3)*12*r,y:t.floor-o*230*r},s(i),{size:(10+o*66)*r,grow:26*r,life:260,turn:.22})})),t(620,4,(e,t,{p:n,k:r,ms:a,n:o,color:s})=>{let c=a/o;i(o,i=>e.after(i*c,()=>{let[a,u]=[i,i+1].map(e=>t.from.x+(n.x-t.from.x)*e/o),d={x:a,y:t.floor-16*r,z:60};e.add(`dot`,d,s(i),{...l(d,{x:u,y:t.floor-16*r},c,5200*r),size:27*r}),e.ring({x:a,y:t.floor},s(i),70*r,300,.22)}))}),t(260,3,(e,t,{p:n,k:r,ms:a,n:o,color:s})=>{let[l,u]=[c(t,r),{x:(t.from.x+n.x)/2,y:t.from.y,z:40}];e.after(a*.2,()=>e.ray(l,u,s(0),13*r,420)),i(o,(i,o)=>e.after(a*.55+i*34,()=>{let a={x:n.x+30*r*t.way,y:n.y+(o-.5)*210*r,z:40};e.ray(u,a,s(i),9*r,400),e.burst(a,s(i),7,420)}))}),n(520,40,(e,t,{p:n,k:r,n:a,color:o})=>{e.add(`glow`,n,o(0),{size:90*r,grow:190*r,life:420}),i(16,t=>e.add(`smoke`,{x:n.x,y:n.y,z:m(-60,90)},o(2+t),{vx:m(-430,430)*r,vy:m(-380,180)*r,drag:.88,life:m(420,900),size:26*r,grow:74*r,lit:t%3==0})),e.burst(n,o(1),a,1100*r,t.way*.4),e.shake(.8)},{color:`fire`}),n(640,4,(e,t,{p:n,k:r,n:a,color:o})=>i(a,i=>e.after(i*80,()=>e.ring({x:n.x,y:t.floor},i%2?`#fff`:o(i),(300+i*130)*r,660,.2)))),n(360,2,(e,t,{p:n,k:r,n:a,color:o})=>i(a,t=>e.after(t*62,()=>{let i=a===2?t?.7:-.7:m(-1.2,1.2),s=150*r;e.ray({x:n.x-Math.cos(i)*s,y:n.y-Math.sin(i)*s,z:120},{x:n.x+Math.cos(i)*s,y:n.y+Math.sin(i)*s,z:120},o(t),9*r,230)}))),n(700,34,(e,t,{p:n,k:r,n:a,color:o})=>i(a,i=>e.add(`shard`,{x:n.x+m(-46,46)*r,y:n.y+m(-60,50)*r,z:m(0,120)},o(i),{vx:m(-520,520)*r,vy:m(-620,40)*r,g:1500,life:m(700,1300),size:m(8,24)*r,spin:m(-12,12),flip:m(-9,9),floor:t.floor-4,bounce:.4})),{color:`ice`}),n(760,7,(e,t,{p:n,k:r,ms:o,n:s,color:c})=>{i(s,(i,a)=>e.add(`line`,n,c(i),{points:[{x:n.x+(a-.5)*110*r,y:t.floor,z:20},{x:n.x+(a-.5)*110*r,y:-40,z:20}],size:(i===3?26:11)*r,life:o-Math.abs(a-.5)*300})),a(e,26,o*.7,i=>e.add(`spark`,{x:n.x+m(-60,60)*r,y:t.floor,z:40},c(i),{vy:-m(500,1100)*r,life:420,size:5*r}))},{at:`floor`}),n(560,7,(e,t,{p:n,k:r,n:a,color:s,shape:c})=>i(a,i=>e.after(i*38,()=>{let l=n.x+(i-(a-1)/2)*42*r;o(e,c,{x:l,y:t.floor-30*r,z:i%3*40-20},s(i),78*r,{vy:-70*r,drag:.85,life:780,flip:1}),e.dust({x:l,y:t.floor},2)})),{shape:`cone`,color:`steel`}),n(620,60,(e,t,{p:n,k:r,ms:o,n:s,color:c})=>{e.add(`glow`,n,`#05030c`,{size:50*r,grow:80*r,life:o+120,lit:!1}),i(4,t=>e.after(t*90,()=>e.add(`ring`,n,c(t),{size:210*r,grow:-200*r,life:380,turn:.6}))),a(e,s,o*.6,t=>{let i=m(0,p),a=230*r;e.add(`spark`,{x:n.x+Math.cos(i)*a,y:n.y+Math.sin(i)*a},c(t),{vx:-Math.cos(i)*a*3.2,vy:-Math.sin(i)*a*3.2,life:300,size:4*r})}),e.after(o,()=>{e.ring(n,`#fff`,380*r,420),e.shake(.5)})},{color:`void`}),n(900,9,(e,t,{p:n,k:r,ms:a,n:s,color:c})=>{i(s,t=>e.after(t*26,()=>{let i=t/s*p;o(e,`gem`,{x:n.x+Math.cos(i)*66*r,y:n.y+Math.sin(i)*62*r,z:70+t%3*20},c(t),m(44,76)*r,{life:a+t*30,turn:i+Math.PI/2})})),e.add(`glow`,n,c(1),{size:130*r,life:a})},{color:`ice`}),n(1100,70,(e,t,{p:n,k:r,ms:i,n:o,color:s})=>a(e,o,i,(t,i)=>e.add(`dot`,{x:n.x+m(-64,64)*r,y:n.y+m(-20,80)*r,z:m(20,80)},s(t),{vy:-m(120,330)*r,vx:m(-30,30),life:m(260,560),size:m(9,24)*r*(1-i*.6),grow:-8})),{color:`fire`}),n(420,2,(e,t,{p:n,k:r,n:a,color:o})=>i(a,i=>e.after(i*110,()=>{e.lightning({x:n.x+m(-60,60)*r,y:-10},{x:n.x,y:t.floor},o(i)),e.ring({x:n.x,y:t.floor},o(1),240*r,500,.22),e.burst({x:n.x,y:t.floor},o(1),20,720*r)})),{color:`gold`}),n(900,1,(e,t,{p:n,k:r,ms:i,color:a,text:o})=>{let s=Math.min(92,520/Math.max(4,o.length))*r;e.add(`glyph`,{x:n.x,y:n.y,z:130},a(1),{text:o.replaceAll(`_`,` `),size:s*2.6,grow:-s*1.6*8,life:118,turn:-.12}),e.after(110,()=>{e.add(`glyph`,{x:n.x,y:n.y,z:130},a(1),{text:o.replaceAll(`_`,` `),size:s,grow:s*.12,life:i,turn:-.12,lit:!1}),e.ring(n,a(0),150*r,300)})},{text:`OK`,color:`white`}),n(900,4,(e,t,{p:n,k:r,ms:o,n:s,color:c})=>a(e,s,o*.7,a=>{let o={x:n.x+(a-(s-1)/2)*90*r,y:n.y-m(120,210)*r,z:m(-80,60)};e.ray({x:o.x,y:t.floor},o,c(a),3*r,220),e.after(140,()=>i(30,t=>{let n=t/30*p;e.add(`spark`,o,c(a),{vx:Math.cos(n)*330*r,vy:Math.sin(n)*330*r,g:260,drag:.94,life:760,size:4*r})}))})),n(620,36,(e,t,{p:n,k:r,n:a,color:o})=>i(a,i=>e.add(`dot`,{x:n.x,y:n.y,z:m(0,90)},o(i),{vx:m(-420,420)*r,vy:m(-640,-120)*r,g:1800,life:m(500,900),size:m(6,17)*r,floor:t.floor,bounce:0,lit:!1})),{color:`sky`}),n(700,14,(e,t,{p:n,k:r,ms:i,n:s,color:c,shape:l})=>a(e,s,i*.5,i=>o(e,l,{x:n.x,y:n.y-20*r,z:40},c(i),m(28,44)*r,{vx:m(-330,330)*r,vy:m(-920,-560)*r,vz:m(-60,160),g:1900,spin:m(-9,9),flip:m(4,12),floor:t.floor-12*r,bounce:.45,life:1500})),{shape:`star`,color:`gold`}),n(1200,5,(e,t,{p:n,k:r,ms:s,n:c,color:l,shape:u})=>a(e,40,s,t=>i(c,i=>{let a=i/c*p+t*.3;o(e,u,{x:n.x+Math.cos(a)*78*r,y:n.y-108*r,z:Math.sin(a)*78*r},l(i),26*r,{life:126,age:90,turn:a})})),{shape:`star`,color:`gold`}),n(1e3,7,(e,t,{p:n,k:r,ms:a,n:o,color:s})=>i(o,(i,c)=>e.after(i*34,()=>{let l=n.x+(c-.5)*176*r;e.add(`line`,n,s(i),{points:[{x:l,y:n.y-100*r,z:110},{x:l,y:t.floor,z:110}],size:9*r,life:a,lit:!1}),i&&i!==o-1||e.add(`line`,n,s(i),{points:[{x:n.x-92*r,y:i?t.floor:n.y-100*r,z:112},{x:n.x+92*r,y:i?t.floor:n.y-100*r,z:112}],size:12*r,life:a,lit:!1})})),{color:`steel`}),n(520,1,(e,t,{p:n,k:r,ms:a,n:s,color:c,shape:l})=>i(s,t=>e.after(t*230,()=>{for(let t of[-1,1])o(e,l,{x:n.x+t*240*r,y:n.y,z:30},c(1),130*r,{vx:-t*1500*r,drag:.855,life:a});e.after(110,()=>{e.burst(n,`#ffe9b0`,14,520*r),e.shake(.4)})})),{shape:`box`,color:`steel`}),n(520,60,(e,t,{p:n,k:r,ms:i,n:o,color:s})=>a(e,o,i,i=>{let a=i*.42;e.add(`dot`,{x:n.x-t.way*60*r+Math.cos(a)*(30+i*2.4)*r,y:t.floor-i*2.6*r,z:Math.sin(a)*80},s(i),{vx:-Math.sin(a)*260*r,vy:-40,drag:.95,life:520,size:5*r})})),n(1e3,18,(e,t,{p:n,k:r,ms:i,n:o,color:s})=>a(e,o,i*.6,t=>{let[i,a]=[n.x+m(-60,60)*r,m(9,26)*r];e.add(`ring`,{x:i,y:n.y+40*r,z:m(20,90)},s(t),{vy:-m(120,240)*r,vx:m(-30,30),size:a,life:780}),e.after(760,()=>e.ring({x:i,y:n.y-100*r},`#fff`,a,150))}),{color:`sky`}),n(700,2,(e,t,{p:n,k:r,n:a,color:o})=>{e.ripple?.(n,Math.min(1,.75*r)),i(a,t=>e.after(t*90,()=>e.add(`ring`,n,o(t),{size:20*r,grow:520*r,life:640})))},{color:`white`}),n(800,26,(e,t,{p:n,k:r,n:a,color:o})=>{i(9,i=>{let a=i/9*p+m(-.2,.2),s=[{x:n.x,y:t.floor-2,z:0}];for(let e=1;e<5;e++)s.push({x:n.x+(Math.cos(a)*e*46+m(-14,14))*r,y:t.floor-2,z:(Math.sin(a)*e*46+m(-14,14))*r});e.add(`path`,n,o(2),{points:s,size:7*r,life:900})}),i(a,i=>e.add(`shard`,{x:n.x+m(-60,60)*r,y:t.floor,z:m(-60,120)},i%3?`#6f6784`:o(1),{vx:m(-460,460)*r,vy:-m(420,1150)*r,g:2100,life:m(700,1200),size:m(10,30)*r,spin:m(-9,9),flip:m(-9,9),floor:t.floor-4,bounce:.35,lit:!1})),e.dust({x:n.x,y:t.floor},18,2.4),e.shake(1)},{at:`floor`,color:`fire`}),r(1100,1,(e,t,{ms:n})=>e.add(`veil`,{x:0,y:0},`#05030f`,{size:.72,life:n,lit:!1})),r(900,1,(e,t,{ms:n,color:r})=>e.add(`veil`,{x:0,y:0},r(1),{size:.42,life:n,lit:!1})),r(1300,44,(e,t,{k:n,ms:r,n:i,color:o})=>a(e,i,r*.7,t=>e.add(`dot`,{x:m(0,e.wide),y:e.tall,z:m(-160,180)},o(t),{vy:-m(140,340),vx:m(-60,60),life:m(900,1700),size:m(3,7)*n})),{color:`fire`}),r(1300,60,(e,t,{k:n,ms:r,n:i,color:o})=>a(e,i,r*.6,t=>e.add(`dot`,{x:m(0,e.wide),y:-8,z:m(-160,200)},o(t),{vy:m(180,420),vx:m(-110,20),life:1700,size:m(4,11)*n,lit:t%2==0})),{color:`ice`}),r(1e3,60,(e,t,{k:n,ms:r,n:i,color:o,text:c})=>{let l=s(c);a(e,i,r*.7,t=>e.add(`glyph`,{x:t*.618%1*e.wide,y:m(-20,e.tall*.3),z:-190},o(t),{text:h(l),vy:m(300,520),life:900,size:m(16,28)*n}))},{text:`0 1 { } ; = +`,color:`toxic`}),r(900,9,(e,t,{k:n,ms:r,n:a,color:o})=>{i(a,i=>e.after(i*26,()=>e.add(`line`,{x:0,y:t.floor},o(i),{points:[{x:0,y:t.floor-2,z:(i-a/2)*60},{x:e.wide,y:t.floor-2,z:(i-a/2)*60}],size:2.4*n,life:r}))),i(14,(i,a)=>e.after(i*22,()=>e.add(`line`,{x:0,y:t.floor},o(i),{points:[{x:a*e.wide,y:t.floor-2,z:-300},{x:a*e.wide,y:t.floor-2,z:260}],size:2.4*n,life:r})))},{color:`sky`}),r(620,1,(e,t,{p:n,k:r,ms:a})=>{e.shake(1,a),i(5,()=>e.dust({x:n.x+m(-1,1)*e.wide*.4,y:t.floor},4*r))}),r(520,1,(e,t,{p:n,k:r,ms:i,color:a})=>{e.slow(i,.3),e.ring(n,a(0),420*r,380)}),r(560,40,(e,t,{k:n,ms:r,n:i,color:o})=>a(e,i,r,r=>e.add(`spark`,{x:t.way>0?-20:e.wide+20,y:m(.15,.95)*e.tall,z:m(-180,200)},o(r),{vx:t.way*m(2600,4200),life:420,size:m(2,6)*n}))),r(1100,170,(e,t,{p:n,k:r,ms:i,n:o,color:s})=>a(e,o,i*.8,t=>{let i=m(0,p),[a,o,c]=[e.wide/2,e.tall*.45,m(30,190)*r];e.add(`spark`,{x:a+Math.cos(i)*c,y:o+Math.sin(i)*c,z:-220+(n.z??0)},s(t),{vx:Math.cos(i)*m(500,1300),vy:Math.sin(i)*m(400,900),vz:260,drag:1.02,life:760,size:m(3,9)*r})}),{color:`sky`}),r(1500,2,(e,t,{k:n,ms:r,n:o,color:s})=>a(e,18,r,t=>i(o,a=>i(5,i=>{let o=Array.from({length:15},(r,o)=>({x:(o/14*1.16-.08)*e.wide,y:e.tall*(.34-.1*a)+Math.sin(o*.75+a*2.4+t*.13)*30*n-i*i*4.2*n,z:-235-a*15-i}));e.add(`path`,{x:0,y:0},s(a+(i>>1)),{points:o,size:(4+i*5)*n,life:r/18+150,age:40})}))),{color:`aurora`}),r(1500,26,(e,t,{k:n,ms:r,n:a,color:o})=>i(a,i=>{let a=i%2==0;e.add(`dot`,{x:m(-.1,1)*e.wide,y:a?t.floor-2:m(.1,.6)*e.tall,z:a?m(-120,200):-210},o(i),{vx:(i%4<2?1:-1)*m(70,190),life:r*m(.8,1.1),size:m(14,30)*n})}),{color:`rainbow`}),r(1500,46,(e,t,{k:n,ms:r,n:i,color:o})=>a(e,i,r*.6,r=>e.add(`paper`,{x:m(-.1,1)*e.wide,y:-12,z:m(-160,220)},o(r),{vx:t.way*m(40,200),vy:m(110,260),g:30,drag:.995,life:m(1500,2300),size:m(7,14)*n,spin:m(-3,3),turn:m(0,6),lit:!1})),{color:`pink`}),r(1500,44,(e,t,{k:n,ms:r,n:i,color:o})=>a(e,i,r*.5,r=>e.add(`smoke`,{x:m(-.05,1.05)*e.wide,y:t.floor-m(0,26)*n,z:m(-180,200)},o(r),{vx:t.way*m(20,110),vy:-m(4,26),life:m(1300,2100),size:m(30,60)*n,grow:70*n,lit:!1})),{color:`steel`});var g=[`crack`,`bolt`,`cut`,`fire`,`frost`,`wave`,`void`,`shards`,`pixel`,`peel`,`melt`,`dent`],_=`
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { float v = 0., a = .5; for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * mat2(1.6, 1.2, -1.2, 1.6) + 7.; a *= .5; } return v; }
mat2 turn(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
`,v=`
uniform sampler2D paper;  // the page itself, in browsers that can draw it
uniform float held;       // 1 when there is such a picture
uniform vec2 slid;        // how far somebody scrolled since it was taken
uniform sampler2D live;   // the 3D stage
uniform float lived;
uniform vec4 view;        // where its canvas is: left, top, width, height
bool inside(vec2 q) { return all(greaterThan(q, ring.xy)) && all(lessThan(q, ring.zw)); }
bool known(vec2 q) { return inside(q) ? lived > .5 : held > .5; }
vec3 see(vec2 q) { return inside(q) ? textureLod(live, (q - view.xy) / view.zw, 0.).rgb : textureLod(paper, (q + slid) / size, 0.).rgb; }
`,y=`#version 300 es
precision highp float;
precision highp int; // or the two halves of a program disagree about the kind, and it does not link
#define ICE 1.15 // seconds from the blow until the ice breaks
uniform vec2 size;   // of the window, in pixels of the page
uniform vec2 at;     // where the blow landed
uniform vec4 ring;   // the stage: left, top, right, bottom
uniform float reach; // how far from the blow anything happens at all
uniform float omen;  // 0 to 1 before the blow
uniform float t;     // seconds since the blow, below 0 before it
uniform float now;
uniform vec3 mine;     // the colour of the move
uniform float way;     // 1: the blow goes to the right, -1: to the left
uniform int kind;
`,b=`${y}${_}${v}
uniform float dpr;
uniform vec4 kept[4];
uniform vec2 moved;       // and since the blow
uniform vec4 box[14];   // panels next to the blow: left, top, width, height
uniform vec4 shove[14]; // where each goes: x, y, turn, and when the blow gets there
uniform int boxes;
out vec4 o;
float h(float n) { return fract(sin(n * 91.3458 + 1.7) * 47453.5453); }
float line(float d, float w) { return exp(-abs(d) / w); }
/** Where a flying piece hits the page. Both programs have to agree. */
vec2 hits(float i) { float a = (h(i + 9.) - .5) * 3.; return at + vec2(way * cos(a), sin(a)) * reach * (.42 + .55 * h(i + 19.)); }
/** The nearest of many scattered points: its place, its number, and how near the border to the next one is. */
void cells(vec2 p, float S, out vec2 best, out vec2 id, out float rim) {
  vec2 g = floor(p / S); float n1 = 1e9, n2 = 1e9;
  for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 k = g + vec2(x, y); vec2 m = (k + .2 + .6 * vec2(hash(k), hash(k + 31.))) * S; float l = length(p - m); if (l < n1) { n2 = n1; n1 = l; best = m; id = k; } else n2 = min(n2, l); }
  rim = n2 - n1;
}
void main() {
  // Nothing leaves the ring before the blow lands, and until then the stage keeps what lies on it, such as the name of the move.
  if (t < 0.) { o = vec4(0); return; }
  vec2 p = vec2(gl_FragCoord.x / dpr, size.y - gl_FragCoord.y / dpr);
  vec2 d = p - at; float r = length(d);
  vec3 c = vec3(0);
  // The ring keeps its light. Around the blow the page goes a little darker. Everywhere else it stays as it is.
  bool on_ = inside(p); float away = on_ ? .35 : 1.;
  float fade = t < 0. ? omen : 1. - smoothstep(1.6, 2.6, t), live = t < 0. ? 0. : fade;
  float ahead = .5 + .5 * way * d.x / max(r, 1.);      // 1 where the blow goes, 0 behind it
  float near_ = r * (1.2 - .35 * ahead);               // so everything gets further in that direction
  float local = 1. - smoothstep(.72, 1.08, near_ / reach);
  float dark = .34 * live * away * local, hole = 0.;
  float burst = t < 0. ? 0. : exp(-t * 3.2);
  // The blow itself runs over the page, whatever the move was.
  float wave = t < 0. ? 0. : line(near_ - t * reach * .95, 16. + t * 20.) * exp(-t * 1.7);
  c += mine * exp(-r / (reach * .26)) * burst * .7;
  // Where the letters in this place come from. They only give way a little and stay readable: a page that spins or shakes makes people dizzy.
  vec2 from = p; float shade = 1., split = 0., cold = 0.; vec3 glow = mix(mine, vec3(1, .9, .7), .3);

  float K = reach / 450., chunky = 0.; vec4 lay = vec4(0); // blocky colours, and something that lies over the picture
  if (kind == 0) {
    // The page is a floor of heavy slabs. The ones near the blow sink and tilt, and it glows between them.
    vec2 best, id; float rim; cells(p, 118. * K, best, id, rim);
    float l = length(best - at), late = t - l / (reach * 2.2), amp = late < 0. ? 0. : (1. - exp(-late * 9.)) * (1. - smoothstep(1.2, 1.9, t)) * smoothstep(reach * .85, reach * .2, l);
    vec2 tip = vec2(hash(id + 3.), hash(id + 5.)) - .5, k = p - best - vec2(tip.x * 10., 9. + 12. * hash(id + 9.)) * K * amp;
    k = turn((hash(id + 7.) - .5) * .42 * amp) * k * (1. + .18 * amp) * (1. + dot(tip, p - best) / (60. * K) * .35 * amp);
    from = best + k; vec2 b2, i2; float r2; cells(from, 118. * K, b2, i2, r2);
    hole = (distance(i2, id) > .1 ? 1. : smoothstep(7. * K, 3. * K, r2)) * smoothstep(.02, .12, amp);
    shade = 1. + (dot(tip, p - best) / (60. * K) * 1.5 - .3) * amp;
    c += (glow * (.25 + 1.3 * pow(fbm(p / 24. + now * .2), 2.)) * exp(-l / (reach * .45)) * hole + vec3(1) * smoothstep(11. * K, 7. * K, r2) * (1. - hole) * .22 * amp);
  } else if (kind == 1) {
    // A short circuit. Rows of the page slip sideways, the colours come apart, and the light goes out and comes back.
    float flick = exp(-t * 4.) + .6 * exp(-pow((t - .4) * 8., 2.)), tick = floor(t * 5.), broke = (1. - smoothstep(.9, 1.7, t)) * smoothstep(0., .06, t);
    c += mix(mine, vec3(.7, .85, 1), .55) * flick * .4 * exp(-near_ / (reach * .42));
    float row = floor(p.y / (13. * K)), some = step(.5, hash(vec2(row, tick))), big = hash(vec2(floor(row / 4.), tick + 3.)) - .5;
    from.x += (big * 64. + (hash(vec2(row, tick + 9.)) - .5) * 26.) * K * some * broke; split = 7. * K * broke * (.3 + some);
    float power = 1. - smoothstep(.0, .1, t) * (1. - smoothstep(.34, .4, t)) * .75 - smoothstep(.62, .7, t) * (1. - smoothstep(1., 1.5, t)) * .55;
    dark = (1. - power) * local * away; shade = 1. - .22 * broke * step(.5, fract(p.y / 3.));
    c += mix(mine, vec3(.6, .85, 1), .5) * some * step(.95, hash(vec2(floor(p.x / (26. * K)), row + tick * 7.))) * .35 * broke;
  } else if (kind == 2) {
    // Sliced. What is above a cut slides one way along it, what is below slides the other way.
    for (float i = 0.; i < 3.; i++) {
      float u = t - i * .14, a = way * (-.34 + i * .62 - step(1.5, i) * 1.5); if (u < 0.) continue;
      vec2 along = vec2(cos(a), sin(a)), side = vec2(-along.y, along.x); float l = dot(d, along), s = dot(d, side), on = step(abs(l), u * reach * 3.);
      float close = 1. - smoothstep(1.15, 1.75, u), thin = smoothstep(reach * .95, reach * .3, abs(l)), open_ = on * thin * smoothstep(.04, .3, u) * close, wide = 11. * K * open_;
      float near2 = open_ * smoothstep(reach * .8, reach * .1, abs(s)); from -= (along * 26. + side * 11.) * K * sign(s) * near2;
      hole = max(hole, step(abs(s), wide)); c += (mix(mine, vec3(1), .6) * line(abs(s) - wide, 1.5 + 7. * exp(-u * 7.)) * (1.5 * exp(-u * 2.) + .7 * close) + mine * line(s, 30. * K) * .6 * exp(-u * 3.)) * on * thin;
    }
  } else if (kind == 3) {
    // The page is paper. Holes burn into it with a glowing edge, and then it grows back.
    float n = fbm(p / (52. * K)) * .75 + noise(p / (11. * K)) * .2, grow = (1. - exp(-t * 2.6)) * (1. - smoothstep(1.35, 2.15, t));
    float e = (grow * 1.02 - near_ / (reach * .82) + (n - .45) * .85) * reach * .5; if (grow < .01) e = -999.;
    hole = smoothstep(-1., 3. * K, e); float brown = smoothstep(-44. * K, -2., e) * (1. - hole);
    vec3 hot = mix(vec3(1, .3, .05), vec3(1, .9, .55), line(e, 4. * K));
    c += hot * (line(e, 4. * K) * 1.5 + line(e, 20. * K) * .45) + hole * (vec3(1, .28, .05) * pow(fbm(p / 17. + vec2(0, now * .5)), 4.) * 2.2 + mine * .1 * exp(-r / (reach * .3)));
    float lick = fbm(vec2(p.x / (17. * K), p.y / (34. * K) + now * 2.4)); c += mix(vec3(1, .4, .08), mine, .25) * smoothstep(-52. * K, 0., e) * (1. - hole) * pow(lick, 2.) * 2.1;
    dark = brown * .8; from += vec2(noise(p * .04 + now) - .5, noise(p * .04 + 9. - now) - .2) * 16. * K * brown;
  } else if (kind == 4) {
    // It freezes over, one crystal after the other. Each bends what is under it. Then the ice breaks off: see SHARD.
    vec2 best, id; float rim; cells(p, 62. * K, best, id, rim);
    float e = reach * .95 * (1. - exp(-t * 3.4)) - length(best - at) * (1.2 - .35 * ahead) + (hash(id) - .5) * 90. * K, in_ = smoothstep(0., 24., e) * (1. - step(ICE + r / (reach * 5.), t));
    float frost = fbm(p / (13. * K)), vein = smoothstep(4. * K, 0., rim); vec2 tip = vec2(hash(id + 5.), hash(id + 9.)) - .5;
    c += (mix(vec3(.62, .86, 1), mine, .2) * (.16 + .2 * hash(id + 3.) + .55 * pow(frost, 2.)) + vec3(.9, .97, 1) * (vein * .6 + .5 * pow(max(0., dot(tip, p - best) / (30. * K)), 2.) + exp(-e / 40.) * .7)) * in_;
    from = mix(from, best + (p - best) * .8 + tip * 24. * K, in_); split = 2.5 * in_; cold = in_;
  } else if (kind == 5) {
    // Water. The letters swim on it, and every ring that passes lifts them.
    vec2 slope = vec2(0);
    for (float i = 0.; i < 4.; i++) {
      float u = t - i * .24; if (u < 0.) continue;
      float g = (near_ - u * reach * .62) / (34. * K); slope += d / max(r, 1.) * g * exp(-g * g) * exp(-u * .9) * 1.5;
      c += mix(mine, vec3(1), .6) * line(g + .6, .1) * .5 * exp(-u * 1.5);
    }
    float wet = smoothstep(0., .25, t) * (1. - smoothstep(1.4, 2.3, t)) * smoothstep(t * reach * .8 + 40., t * reach * .8 - 60., near_);
    vec2 w = p / (44. * K); slope += (vec2(noise(w + vec2(0, now * 1.3)), noise(w.yx + vec2(now * 1.1, 5.))) - .5) * 1.1 * wet;
    from -= slope * 24. * K; split = 3. * length(slope) * K;
    float shine = dot(slope, normalize(vec2(-.5, -.85))); c += (vec3(.8, .95, 1) * pow(max(0., shine), 2.) * .9 + mix(mine, vec3(.1, .45, .8), .6) * .13 * wet); shade = 1. - max(0., -shine) * .5;
  } else if (kind == 6) {
    // A hole where the light goes, with what is left of it going round.
    float grow = t < 1.3 ? smoothstep(0., .5, t) : max(0., 1. - smoothstep(1.3, 1.52, t)), H = reach * .17 * grow + .001, l = r / H, a = atan(d.y, d.x);
    dark = .6 * local * smoothstep(0., .3, t) * (1. - smoothstep(1.35, 2.1, t));
    vec2 e = turn(.32) * d; e.y *= 3.4; float el = length(e) / H;
    float swirl = fbm(vec2(atan(e.y, e.x) * 2.2 + 7. / max(el, .3) + now * .6, el * 1.6 - now * .4));
    float disk = smoothstep(1.2, 1.7, el) * exp(-max(el - 1.7, 0.) * .62) * (.35 + 1.5 * swirl * swirl), on = step(.02, grow);
    vec3 hot = mix(mix(vec3(1, .5, .16), mine, .55), vec3(1, .95, .85), smoothstep(3., 1.3, el));
    float arm = fbm(vec2(a * 1.5 + log(max(r, 1.)) * 3.2 - now * .7, log(max(r, 1.)) * 2.));
    c += hot * disk * 1.5 * on + mix(mine, vec3(.6, .5, 1), .5) * pow(arm, 3.) * 1.5 * exp(-r / (reach * .3)) * grow;
    hole = smoothstep(1.03, .97, l) * on; if (!(e.y > 0. && el > 1.2)) c *= 1. - hole;
    c += vec3(1, .9, .75) * line(l - 1.05, .035) * on * 1.3;
    float g = t < 1.34 ? smoothstep(0., .9, t) : exp(-(t - 1.34) * 4.), w = exp(-r / (reach * .3)) * g; // everything near it gets long and thin on its way in
    from = at + turn(w * .8 * way) * d * (1. + w * 1.5); split = 9. * w; shade = 1. - .5 * w;
    float u = t - 1.34; wave = u > 0. ? line(r - u * reach, 24.) * exp(-u * 2.) : 0.;
  } else if (kind == 8) {
    // Fewer and bigger pixels, bevelled like the blocks of an old game. Some of them are missing for a while.
    float grow = (1. - exp(-t * 5.)) * (1. - smoothstep(1.15, 2., t)), B = 48. * K; vec2 q = (floor(p / B) + .5) * B; float far = length(q - at) / reach + (hash(floor(p / B)) - .5) * .22;
    float step_ = floor(clamp(grow * (1.1 - far) * 5.2, 0., 3.)), S = 6. * K * pow(2., step_); vec2 id = floor(p / S), f = fract(p / S);
    chunky = step(.5, step_); from = mix(p, (id + .5) * S, chunky);
    float w = 1.6 / S, lit_ = max(step(f.x, w), step(f.y, w)), low = max(step(1. - w, f.x), step(1. - w, f.y)); shade = 1. + chunky * (.3 * lit_ - .35 * low * (1. - lit_));
    float gone = hash(id + 71.), when = hash(id + 13.) * .7; hole = chunky * step(.86, gone) * step(when, t) * step(t, when + .75);
    c += mix(mine, vec3(1), .25) * chunky * step(.965, hash(id + 29.)) * (1. - low) * .75 * grow;
  } else if (kind == 9) {
    // Wallpaper. Every strip comes off at the top and folds down over itself, and there are bricks behind it.
    vec2 q = turn(.1 * way) * d; float W_ = 62. * K, ragged = (noise(vec2(q.y / (9. * K), floor(q.x / W_))) - .5) * 9. * K, i = floor((q.x + ragged) / W_), x0 = (i + .5) * W_;
    float prof = sqrt(max(0., 1. - pow(x0 / (reach * .74), 2.))), u = t - .05 - abs(x0) / (reach * 2.4), e = u < 0. ? 0. : (1. - exp(-u * 3.4)) * (1. - smoothstep(1.3, 1.95, u));
    float top = -reach * (.36 + .3 * h(i + 40.)) * prof + (noise(vec2(q.x / (7. * K), i)) - .5) * 12. * K, s = reach * (.42 + .34 * h(i + 60.)) * prof * e * (1. + .03 * sin(now * 3. + i * 2.)), fold = top + s, y = q.y - fold;
    float bare_ = step(top, q.y) * step(q.y, fold) * step(1., s), flap = step(0., y) * step(y, s * .84) * step(1., s), R = min(15. * K, s * .5);
    if (flap > .5) { from = at + turn(-.1 * way) * vec2(q.x, fold - y / .84); float roll = clamp(y / R, 0., 1.); float edge = abs(q.x + ragged - x0) / W_ * 2.; lay = vec4(mix(vec3(.93, .89, .8), mine, .1) * (.5 + .5 * sin(roll * 1.9 + .25)) * (.93 + .07 * noise(q / 2.5)) * (.8 + .2 * h(i + 80.)) * (1. - .5 * smoothstep(.86, 1., edge)) * (1. - .22 * y / s), .92); }
    else if (y > 0.) shade = 1. - .55 * exp(-max(0., y - s * .84) / (10. * K)) * step(1., s) * min(1., s / (40. * K));
    vec2 b = q / (vec2(34., 14.) * K); b.x += .5 * mod(floor(b.y), 2.); vec2 m = fract(b); float mortar = max(smoothstep(.08, .03, m.x), smoothstep(.16, .07, m.y));
    hole = bare_; c += bare_ * (mix(vec3(.36, .15, .12) * (.6 + .6 * hash(floor(b) + 3.)), vec3(.3, .28, .29), mortar) * (.65 + .5 * noise(q / 5.)) * (1. - .6 * exp(-(q.y - top) / (12. * K))) + mine * .25 * exp(-r / (reach * .25)));
  } else if (kind == 10) {
    // It gets soft. What was near the blow runs down in long wet drops, and later back up.
    float grow = (1. - exp(-t * 1.7)) * (1. - smoothstep(1.45, 2.25, t)), prof = smoothstep(reach * .8, reach * .15, abs(d.x)), top = -reach * .4 * prof, span = reach * .34 * prof + 1.;
    vec2 n = vec2(0); for (float j = 0.; j < 2.; j++) { float x = (p.x + j * 3.) / K; n[int(j)] = noise(vec2(x / 30., 3.)) * .7 + noise(vec2(x / 11., 8.)) * .3; }
    vec2 run = reach * .95 * grow * prof * n * n; float y = d.y - top, full = span + run.x, in_ = step(0., y) * step(y, full) * step(.5, run.x), slope = (run.y - run.x) / 3., down = clamp(y / full, 0., 1.);
    if (in_ > .5) {
      from = vec2(p.x + slope * 5. * K * down, at.y + top + y * span / full); float tip = full - y; shade = 1. + clamp(-slope * .55, -.45, .5) * down - .25 * exp(-tip / (5. * K));
      c += (vec3(1) * pow(clamp(-slope * .8, 0., 1.), 2.) * .55 * down + mix(mine, vec3(1, .55, .2), .4) * (.34 * exp(-tip / (26. * K)) + .1 * down) + vec3(1) * line(tip - 9. * K, 2.2 * K) * .4 * smoothstep(.3, .0, abs(slope))) * min(1., grow * 1.6);
    } else if (y > 0.) shade = 1. - .5 * exp(-(y - full) / (9. * K)) * step(.5, run.x) * min(1., grow * 2.);
  } else if (kind == 11) {
    // A sheet of metal with a dent in it: a deep one in the middle, and creases around it that catch the light. Then it pops back.
    float back = smoothstep(1.3, 1.42, t), amp = (1. - exp(-t * 16.)) * (1. - back) + .22 * sin(t * 26.) * exp(-t * 5.) - .25 * step(1.42, t) * exp(-(t - 1.42) * 7.) * cos((t - 1.42) * 24.);
    vec2 best, id; float rim; cells(p + (vec2(noise(p / 40.), noise(p.yx / 40. + 9.)) - .5) * 30. * K, 74. * K, best, id, rim);
    float q = near_ / (reach * .8), bowl = exp(-q * q * 5.), wall = q * bowl * 5.5, lump = smoothstep(1.05, .25, q); vec2 tip = (vec2(hash(id + 5.), hash(id + 9.)) - .5) * lump;
    vec2 tilt = -d / max(r, 1.) * wall * .5 + tip * 1.1; from = at + d * (1. + .55 * bowl * amp) + tip * 20. * K * amp;
    float shine = dot(tilt, normalize(vec2(-.55, -.85))) * amp; shade = 1. + clamp(shine * 1.1, -.62, .32) - .25 * bowl * amp;
    c += (vec3(.9, .95, 1) * min(.16, pow(max(0., shine), 2.) * .5) + mix(mine, vec3(1), .6) * smoothstep(5. * K, 0., rim) * lump * .2 * abs(amp));
  } else {
    // Every piece that hits the page makes a small ring. The pieces themselves are in DUST.
    for (float i = 0.; i < 24.; i++) {
      vec2 hit = hits(i); float u = t - (.3 + h(i) * .7);
      if (u > 0. && u < .9) { vec2 e = p - hit; float l = length(e), g = (l - u * 120.) / 16.; from -= e / max(l, 1.) * g * exp(-g * g) * 5. * (1. - u); c += mine * exp(-g * g) * .22 * (1. - u); }
    }
  }
  c += mix(mine, vec3(1), .45) * wave * .9;
  from -= d / max(r, 1.) * wave * 5.;
  // Not one letter moves and nothing changes its colour further away than this.
  c *= local; hole *= local * (on_ && kind == 3 ? .85 : 1.); split *= local; if (on_) c *= .7; shade = mix(1., shade, local); from = mix(p, from, local);
  // What has to stay readable lies on top, and only the light reaches it.
  for (int i = 0; i < 4; i++) if (all(greaterThan(p, kept[i].xy)) && all(lessThan(p, kept[i].zw))) { o = vec4(c * .3, 0); o.a = max(o.r, max(o.g, o.b)); return; }
  // Panels that were hit lie a little further on, and askew. Where they were it is dark.
  float bare = 0.; vec2 f = from - moved;
  if (!on_) for (int i = 0; i < boxes; i++) {
    vec2 half_ = box[i].zw * .5, m = box[i].xy + half_; float u = t - shove[i].w, e = smoothstep(0., .15, u) * (1. - smoothstep(.84, 1.5, u)); if (e <= 0.) continue;
    vec2 k = turn(-shove[i].z * e) * (f - m - shove[i].xy * e);
    if (all(lessThan(abs(k), half_))) { from = m + k + moved; bare = 0.; break; }
    if (all(lessThan(abs(f - m), half_))) bare = e;
  }
  // Where nothing happens the real page and the real stage stay in sight.
  if (known(from) && (local > .002 || distance(from, p) > .01)) {
    vec2 k = (kind == 1 ? vec2(1, 0) : d / max(r, 1.)) * (wave * 1.5 + split);
    vec3 seen = vec3(see(from + k).r, see(from).g, see(from - k).b) * shade;
    seen = mix(seen, vec3(.02, .015, .04) + mine * .1, min(1., bare * 6.));
    seen = mix(mix(seen, floor(seen * 6. + .5) / 6., chunky), lay.rgb, lay.a);
    seen = mix(seen, vec3(dot(seen, vec3(.3, .5, .2))) * vec3(.62, .86, 1.1), cold * .7);
    seen = seen * (1. - dark * .85) * (1. - hole) + vec3(.016, .011, .03) * hole;
    o = vec4(min(vec3(1), seen + c), 1); return;
  }
  dark = max(dark, max(hole, lay.a * local)); c += lay.rgb * lay.a * local;
  c = c / (1. + max(0., max(c.r, max(c.g, c.b)) - 1.) * .7); c = min(c, 1.);
  o = vec4(c, max(dark, max(c.r, max(c.g, c.b))));
  o.a = max(o.a, max(o.r, max(o.g, o.b)));
}`,x=`${y}
in vec2 corner;
out vec2 uv; out vec4 tint; flat out float rock;
float h(float n) { return fract(sin(n * 91.3458 + 1.7) * 47453.5453); }
/** Where a flying piece hits the page. Both programs have to agree. */
vec2 hits(float i) { float a = (h(i + 9.) - .5) * 3.; return at + vec2(way * cos(a), sin(a)) * reach * (.42 + .55 * h(i + 19.)); }
void main() {
  float n = float(gl_InstanceID), a = h(n), b = h(n + 1e3), c = h(n + 2e3), e = h(n + 3e3);
  vec2 p = vec2(-99), v = vec2(0, -1); float w = 2. + e * 3., long_ = 1., glow = 0.; rock = 0.;
  vec3 k = mix(mine, vec3(1, .9, .7), c * .7);
  float turn_ = h(n + 7.) * 6.28318; vec2 any = at + vec2(cos(turn_), sin(turn_)) * reach * sqrt(h(n + 17.)); // somewhere around the blow
  float there = length(any - at) * (1.2 - .35 * (.5 + .5 * way * (any.x - at.x) / max(length(any - at), 1.))) / reach;
  if (t < 0.) {
    // Nothing leaves the ring before the blow lands.
  } else if (n < 260. && kind != 6) {
    // What the blow throws out of the ring, the way it went.
    float u = t - a * .05, s = (b - .5) * 2.5, f = reach * (.16 + .8 * c * c); vec2 go = vec2(way * cos(s), sin(s)), fall = vec2(0, kind == 0 || kind == 5 ? 300. : 90.);
    p = at + go * f * (1. - exp(-u * 2.6)) + fall * u * u; v = go * f * 2.6 * exp(-u * 2.6) + 2. * fall * u; long_ = 2. + 5. * exp(-u * 3.); glow = max(0., 1. - u / (.6 + .9 * e)) * 1.2;
    if (kind == 0 && n < 120.) { rock = 1. + e; w = 3. + 8. * e * e; long_ = 1.; k = mix(vec3(.16, .13, .22), vec3(.5, .44, .58), c); glow = smoothstep(1.9, 1.4, u); }
    if (kind == 4 && n < 120.) { rock = 1. + e; w = 3. + 8. * e * e; long_ = 1.; k = mix(vec3(.62, .84, 1), vec3(1), c); glow = smoothstep(1.7, 1.2, u); }
  } else if (kind == 2) {
    // Sparks along the cuts.
    float i = mod(n, 3.), l = (b * 2. - 1.) * reach * .8, u = t - i * .14 - abs(l) / (reach * 3.), s = way * (-.34 + i * .62 - step(1.5, i) * 1.5); vec2 along = vec2(cos(s), sin(s)), side = vec2(-along.y, along.x) * (c < .5 ? -1. : 1.);
    float f = 15. + 90. * e * e; p = at + along * l + side * f * (1. - exp(-u * 3.)) + vec2(0, 150. * u * u); v = side * f * 3. * exp(-u * 3.) + along * 60. + vec2(0, 300. * u); long_ = 3.; glow = u > 0. ? max(0., 1. - u / (.3 + .6 * a)) * 1.3 : 0.;
  } else if (kind == 3) {
    // Embers, from wherever the fire has just been.
    float u = t + log(max(.02, 1. - there / .95)) / 2.; p = any + vec2(sin(u * 4. + n) * 12., -(40. + 80. * c) * u); k = mix(vec3(1, .45, .1), vec3(1, .85, .4), c); glow = u > 0. ? max(0., 1. - u / (.5 + .8 * a)) * 1.2 : 0.;
  } else if (kind == 4) {
    // Glitter on the ice.
    float u = t + log(max(.02, 1. - there / .95)) / 2.1; p = any + vec2(sin(u * 2. + n) * 8., 26. * u); k = vec3(.85, .95, 1); glow = u > 0. ? (.5 + .5 * sin(u * 7. + n)) * (1. - smoothstep(1.4, 2.4, t)) : 0.;
  } else if (kind == 7 && n < 308.) {
    // Pieces fly out of the ring and hit the page, one here and one there.
    float i = mod(n - 260., 24.), born = h(i) * .7, u = (t - born) / .3; vec2 to = hits(i), go = to - at;
    if (n < 284.) { float x = clamp(u, 0., 1.), rest = max(0., t - born - .3); p = at + go * x - vec2(0, 110. * x * (1. - x)) + vec2(way * 30. * rest, 620. * rest * rest); rock = 1. + e; w = 6. + 8. * e; k = mix(mine, vec3(1), .25 + .4 * c); glow = u > 0. ? smoothstep(1.3, .7, rest) : 0.; }
    else { float x = t - born - .3; p = to; rock = -2.; w = x > 0. ? 8. + 44. * (1. - exp(-x * 4.)) : 1.; glow = x > 0. ? max(0., 1. - x / .5) * 1.4 : 0.; }
  } else if (kind == 7) {
    float i = floor(h(n + 5.) * 24.), u = t - h(i) * .7 - .3, s = a * 6.28318, f = 30. + 120. * b * b; vec2 to = hits(i);
    v = vec2(cos(s), sin(s) - .5) * f + vec2(0, 620. * u); p = to + vec2(cos(s), sin(s) - .5) * f * u + vec2(0, 310. * u * u); long_ = 2.4; glow = u > 0. ? max(0., 1. - u / (.35 + .5 * c)) * 1.2 : 0.;
  } else if (kind == 8 && n < 350.) {
    // Loose pixels, and they know which way is down.
    float u = t - .1 - h(n + 5.) * .9; p = floor((any + vec2((a - .5) * 60. * u, -70. * u * (1. - b) + 380. * u * u)) / 6.) * 6.; rock = .5; w = 2. + 2. * floor(e * 3.); k = mix(mine, vec3(1), floor(c * 3.) / 4.) * (.45 + .25 * floor(a * 3.)); glow = u > 0. ? step(u, .9) : 0.;
  } else if (kind == 9 && n < 330.) {
    // Scraps of paper take their time.
    float u = t - .15 - h(n + 5.) * .6; p = any * .6 + at * .4 + vec2(sin(u * 3. + n) * 26., 70. * u + 60. * u * u); rock = 1. + e; w = 3. + 7. * e; k = vec3(.93, .89, .8) * (.7 + .3 * c); glow = u > 0. ? smoothstep(1.5, 1.2, u) : 0.;
  } else if (kind == 10 && n < 420.) {
    // What does not hold on any more falls.
    float u = t - .35 - h(n + 5.) * .9; p = vec2(any.x, at.y + reach * .25 * b) + vec2(0, 520. * u * u); v = vec2(0, 1); long_ = 1.6 + u * 2.; w = 3. + 4. * e; k = mix(mine, vec3(1, .6, .3), .35 * c); glow = u > 0. ? max(0., 1. - u / .9) : 0.;
  } else if (kind == 6) {
    float s = a * 6.28318 * 9.;
    if (t < 1.34) {
      float u = fract(t * (.2 + b * .2) + c), f = reach * (.08 + .8 * (1. - u) * (1. - u)); s += (1. - f / reach) * 4. + t * .35;
      p = at + vec2(cos(s), sin(s)) * f; v = vec2(-sin(s), cos(s)) - vec2(cos(s), sin(s)) * .5; long_ = 2. + 3. * u; glow = smoothstep(0., .15, u) * smoothstep(0., .3, t) * .95 * smoothstep(1., 1.25, f / (reach * .17)); k = mix(k, vec3(.66, .55, 1), .5);
    } else { float u = t - 1.34, f = reach * (.2 + .7 * b); v = vec2(cos(s), sin(s)); p = at + v * f * (1. - exp(-u * 1.8)); long_ = 2. + 5. * exp(-u * 3.); glow = max(0., 1. - u / (.5 + .7 * c)) * 1.3; }
  }
  vec2 dir = normalize(v + 1e-4), cr = corner;
  if (rock > 0.) { float s = now * (e - .5) * 7. + n; dir = rock < .9 ? vec2(1, 0) : vec2(cos(s), sin(s)); }
  vec2 off = dir * cr.x * w * long_ + vec2(-dir.y, dir.x) * cr.y * w;
  vec2 g = (p + off) / size * 2. - 1.; gl_Position = glow > 0. ? vec4(g.x, -g.y, 0, 1) : vec4(9, 9, 9, 1);
  uv = cr; tint = vec4(k, glow);
}`,S=`${y}
in vec2 spot; in vec2 side; in vec4 how; // how: across -1 to 1, along 0 to 1, width, when it appears
uniform vec2 moved;
out float across; out float along; flat out float born; out vec2 where;
void main() { vec2 p = spot + side * how.x * how.z + moved; where = p; across = how.x; along = how.y; born = how.w; vec2 g = p / size * 2. - 1.; gl_Position = vec4(g.x, -g.y, 0, 1); }`,C=`${y}${_}
in float across; in float along; flat in float born; in vec2 where; out vec4 o;
uniform float look; // 0 a bolt, 1 a burn or a crack
void main() {
  float u = t - born; if (u < 0. || along > u * 9.) discard;
  float x = abs(across);
  if (look < .5) {
    // White inside, colour outside. It stands for a moment, flickers once and is gone.
    float live = exp(-u * 5.) + .55 * exp(-pow((u - .36) * 9., 2.)); float core = smoothstep(.16, .03, x), halo = pow(1. - x, 3.);
    vec3 c = min(vec3(1), (vec3(1) * core + mix(mine, vec3(.55, .75, 1), .55) * halo * .85) * live * 1.5); o = vec4(c, max(c.r, max(c.g, c.b))); return;
  }
  float cool = 1. - smoothstep(1.5, 2.5, t), n = noise(where * .13) * .6 + noise(where * .31) * .4;
  float edge = smoothstep(1., .55, x + (n - .5) * .9), core = smoothstep(.42 + n * .2, .08, x);
  float heat = exp(-u * 1.1) * (.75 + .5 * n); vec3 lava = mix(kind == 0 ? mine : vec3(1, .4, .1), vec3(1, .92, .7), core * heat);
  vec3 c = lava * core * heat * 1.4 * cool; o = vec4(min(c, 1.), edge * .93 * cool); o.a = max(o.a, max(o.r, o.g));
}`,w=`${y}
in vec2 spot; in vec2 mid; in vec2 luck; // a corner, the middle of its piece, and two lucky numbers of that piece
uniform vec2 moved; uniform float lying; // 1: the hole, 0: the piece that came out of it
out vec2 from; out vec2 where; out vec3 rim; flat out float out_; flat out float lit;
void main() {
  vec2 d = mid - at + moved; float r = length(d), u = t - r / (reach * 3.);
  out_ = u < 0. ? 0. : (1. - exp(-u * 7.)) * (1. - smoothstep(1.1, 1.75, u)); float e = out_ * (1. - lying); vec2 fall = vec2(0);
  // Ice breaks off later, and it does not come back.
  if (kind == 4) { u = t - ICE - r / (reach * 5.); out_ = u < 0. ? 0. : 1. - smoothstep(.45, 1.1, u); e = u < 0. ? 0. : min(1.4, u * 1.5); fall = vec2(0, 620. * u * u); }
  float a = (luck.y - .5) * 3.4 * e, c = cos(a), s = sin(a), flip = cos((luck.x - .4) * 3. * e);
  vec2 k = spot - mid; k.x *= flip; k = mat2(c, s, -s, c) * k * (1. + .3 * e);
  where = mid + moved + k + (d / max(r, 1.) * reach * (.07 + .22 * luck.x) + vec2(0, 26. * luck.y)) * e + fall;
  from = spot + moved; lit = .7 + .5 * flip; int i = gl_VertexID % 3; rim = vec3(i == 0, i == 1, i == 2);
  vec2 g = where / size * 2. - 1.; gl_Position = vec4(g.x, -g.y, 0, 1);
}`,T=`${y}${_}${v}
in vec2 from; in vec2 where; in vec3 rim; flat in float out_; flat in float lit;
uniform float lying; uniform vec2 moved;
out vec4 o;
void main() {
  if (out_ < .004) discard;
  float r = length(where - at);
  if (lying > .5) {
    // Behind the page it is dark, apart from what the blow left glowing.
    vec3 c = vec3(.014, .01, .03) + mine * exp(-r / (reach * .3)) * (.3 + .5 * fbm(where / 30. + now * .3)) * min(1., out_ * 1.4); o = vec4(c, 1) * smoothstep(0., .12, out_) * (inside(where) ? .6 : 1.); return;
  }
  if (kind == 4) { float n = fbm(from / 13.), b = min(rim.x, min(rim.y, rim.z)); vec3 i = mix(vec3(.5, .78, 1), mine, .15) * (.3 + .5 * lit + .5 * n * n) + vec3(1) * smoothstep(.07, 0., b) * .6; o = vec4(min(i, 1.), 1) * out_ * .8; return; }
  vec3 c = known(from) ? see(from) : vec3(.12, .1, .19) + .05 * noise(from * .08);
  float edge = min(rim.x, min(rim.y, rim.z)), w = fwidth(edge);
  c = c * mix(1., lit, out_) * 1.15 + mix(mine, vec3(1), .35) * smoothstep(w * 2.2, w * .4, edge) * .85 * out_;
  o = vec4(min(c, 1.), 1);
}`;function E(e,t,n,r,i=6){let a=[e,t];for(let e=0;e<i;e++,n*=.54)a=a.flatMap((e,t)=>{let i=a[t+1];if(!i)return[e];let o=Math.hypot(i.x-e.x,i.y-e.y)||1,s=(r()-.5)*2*n;return[e,{x:(e.x+i.x)/2-(i.y-e.y)/o*s,y:(e.y+i.y)/2+(i.x-e.x)/o*s}]});return a}var D=(e,t,n,r,i,a)=>Array.from({length:t},()=>{let t=Math.floor(e.length*(.08+a()*.8)),[o,s]=[e[t],e[Math.min(t+3,e.length-1)]],c=Math.atan2(s.y-o.y,s.x-o.x)+(a()<.5?-1:1)*(.4+a()*.7),l=n*(.3+a()*.7);return{points:E(o,{x:o.x+Math.cos(c)*l,y:o.y+Math.sin(c)*l},l*.16,a,5),width:r,born:i}});function O(e,t,n,r=Math.random){let i=[],a=[];for(let o=0;o<9;o++){let s=o>5,c=(o%6+r())/6*Math.PI*1.5-Math.PI*.75,l=t*(.5+r()*.45)*(.75+.25*Math.cos(c)),u=E(e,{x:e.x+Math.cos(c)*l*n,y:e.y+Math.sin(c)*l},l*.16,r,7),d=s?.36:o*.012;i.push({points:u,width:s?18:26,born:d},...D(u,4,l*.34,9,d,r)),s||a.push({points:u,width:6,born:d+.05},...D(u,3,l*.14,3.5,.12,r))}return{light:i,marks:a}}function k(e,t,n,r=Math.random){return Array.from({length:10},(i,a)=>{let o=(a+r()*.7)/10*Math.PI*2,s=t*(.35+r()*.3+.35*Math.max(0,Math.cos(o)*n)),c=E(e,{x:e.x+Math.cos(o)*s,y:e.y+Math.sin(o)*s},s*.09,r,6);return[{points:c,width:9,born:r()*.08},...D(c,3,t*.2,4.5,.14+r()*.12,r)]}).flat()}function A(e,t,n=Math.random){let r=Math.min(64,Math.max(30,t*.12)),i=Math.ceil(t*.9/r),a=Array.from({length:(2*i+1)**2},(t,a)=>({x:e.x+(a%(2*i+1)-i+(n()-.5)*.75)*r,y:e.y+(Math.floor(a/(2*i+1))-i+(n()-.5)*.75)*r})),o=[];for(let r=0;r<2*i;r++)for(let s=0;s<2*i;s++){let c=r*(2*i+1)+s,[l,u,d,f]=[a[c],a[c+1],a[c+2*i+1],a[c+2*i+2]];for(let r of n()<.5?[[l,u,d],[u,f,d]]:[[l,u,f],[l,f,d]]){let i=r.reduce((e,t)=>e+t.x/3,0),a=r.reduce((e,t)=>e+t.y/3,0);if(Math.hypot(i-e.x,a-e.y)>t*(.44+n()*.28))continue;let s=[n(),n()];for(let e of r)o.push(e.x,e.y,i,a,...s)}}return new Float32Array(o)}function j(e){let t=[];for(let{points:n,width:r,born:i}of e){let e=n.map((e,t)=>{let[a,o]=[n[Math.max(0,t-1)],n[Math.min(n.length-1,t+1)]],s=Math.hypot(o.x-a.x,o.y-a.y)||1,c=t/(n.length-1);return[-1,1].map(t=>[e.x,e.y,-(o.y-a.y)/s,(o.x-a.x)/s,t,c,r*(1-c*.72),i])});for(let n=1;n<e.length;n++){let[[r,i],[a,o]]=[e[n-1],e[n]];t.push(...r,...i,...a,...i,...o,...a)}}return new Float32Array(t)}var M=1e3,N=1001,P=1002,F=1003,ee=1004,te=1005,ne=1006,re=1007,ie=1008,ae=1009,oe=1010,se=1011,ce=1012,le=1013,ue=1014,de=1015,fe=1016,pe=1017,me=1018,he=1020,ge=35902,_e=35899,ve=1021,ye=1022,be=1023,xe=1026,Se=1027,Ce=1028,we=1029,Te=1030,Ee=1031,et=1033,tt=33776,nt=33777,rt=33778,it=33779,at=35840,ot=35841,I=35842,st=35843,ct=36196,lt=37492,L=37496,ut=37488,dt=37489,ft=37490,pt=37491,mt=37808,ht=37809,gt=37810,_t=37811,vt=37812,yt=37813,bt=37814,xt=37815,St=37816,Ct=37817,wt=37818,Tt=37819,Et=37820,en=37821,tn=36492,nn=36494,rn=36495,an=36283,on=36284,sn=36285,cn=36286,ln=2300,un=2301,dn=2302,fn=2303,pn=2400,mn=2401,hn=2402,gn=3200,_n=`srgb`,vn=`srgb-linear`,yn=`linear`,bn=`srgb`,xn=7680,Sn=35044,Cn=35048,wn=2e3;function Tn(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function En(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function er(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function tr(){let e=er(`canvas`);return e.style.display=`block`,e}var nr={};function rr(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ir(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=ir(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=ir(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ar(...e){let t=e.join(` `);t in nr||(nr[t]=!0,R(...e))}function or(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var sr={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},cr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},lr=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ur=Math.PI/180,dr=180/Math.PI;function fr(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(lr[e&255]+lr[e>>8&255]+lr[e>>16&255]+lr[e>>24&255]+`-`+lr[t&255]+lr[t>>8&255]+`-`+lr[t>>16&15|64]+lr[t>>24&255]+`-`+lr[n&63|128]+lr[n>>8&255]+`-`+lr[n>>16&255]+lr[n>>24&255]+lr[r&255]+lr[r>>8&255]+lr[r>>16&255]+lr[r>>24&255]).toLowerCase()}function pr(e,t,n){return Math.max(t,Math.min(n,e))}function mr(e,t){return(e%t+t)%t}function hr(e,t,n){return(1-n)*e+n*t}function gr(e){return 2**Math.floor(Math.log2(e))}function _r(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function vr(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=_r(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function yr(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=_r(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pr(this.x,e.x,t.x),this.y=pr(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pr(this.x,e,t),this.y=pr(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pr(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},br=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pr(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pr(this.x,e.x,t.x),this.y=pr(this.y,e.y,t.y),this.z=pr(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pr(this.x,e,t),this.y=pr(this.y,e,t),this.z=pr(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xr.copy(this).projectOnVector(e),this.sub(xr)}reflect(e){return this.sub(xr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pr(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xr=new V,Sr=new br,Cr=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ar(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(wr.makeScale(e,t)),this}rotate(e){return ar(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(wr.makeRotation(-e)),this}translate(e,t){return ar(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(wr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wr=new Cr,Tr=new Cr().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Er=new Cr().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ei=function(){let e={enabled:!0,workingColorSpace:vn,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ti(e.r),e.g=ti(e.g),e.b=ti(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ni(e.r),e.g=ni(e.g),e.b=ni(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?yn:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[vn]:{primaries:t,whitePoint:r,transfer:yn,toXYZ:Tr,fromXYZ:Er,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:t,whitePoint:r,transfer:bn,toXYZ:Tr,fromXYZ:Er,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),e}();function ti(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ni(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ri,ii=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ri===void 0&&(ri=er(`canvas`)),ri.width=e.width,ri.height=e.height;let t=ri.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ri}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=er(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ti(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ti(t[e]/255)*255):t[e]=ti(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ai=0,oi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ai++}),this.uuid=fr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(si(r[t].image)):e.push(si(r[t]))}else e=si(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function si(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ii.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var ci=0,li=new V,ui=class e extends cr{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=N,i=N,a=ne,o=ie,s=be,c=ae,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ci++}),this.uuid=fr(),this.name=``,this.source=new oi(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Cr,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(li).x}get height(){return this.source.getSize(li).y}get depth(){return this.source.getSize(li).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case M:e.x-=Math.floor(e.x);break;case N:e.x=e.x<0?0:1;break;case P:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case M:e.y-=Math.floor(e.y);break;case N:e.y=e.y<0?0:1;break;case P:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ui.DEFAULT_IMAGE=null,ui.DEFAULT_MAPPING=300,ui.DEFAULT_ANISOTROPY=1;var di=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=pr(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pr(this.x,e.x,t.x),this.y=pr(this.y,e.y,t.y),this.z=pr(this.z,e.z,t.z),this.w=pr(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pr(this.x,e,t),this.y=pr(this.y,e,t),this.z=pr(this.z,e,t),this.w=pr(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fi=class extends cr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ne,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new di(0,0,e,t),this.scissorTest=!1,this.viewport=new di(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ui({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ne,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new oi(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},pi=class extends fi{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},mi=class extends ui{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=F,this.minFilter=F,this.wrapR=N,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},hi=class extends ui{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=F,this.minFilter=F,this.wrapR=N,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},gi=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/_i.setFromMatrixColumn(e,0).length(),i=1/_i.setFromMatrixColumn(e,1).length(),a=1/_i.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yi,e,bi)}lookAt(e,t,n){let r=this.elements;return Ci.subVectors(e,t),Ci.lengthSq()===0&&(Ci.z=1),Ci.normalize(),xi.crossVectors(n,Ci),xi.lengthSq()===0&&(Math.abs(n.z)===1?Ci.x+=1e-4:Ci.z+=1e-4,Ci.normalize(),xi.crossVectors(n,Ci)),xi.normalize(),Si.crossVectors(Ci,xi),r[0]=xi.x,r[4]=Si.x,r[8]=Ci.x,r[1]=xi.y,r[5]=Si.y,r[9]=Ci.y,r[2]=xi.z,r[6]=Si.z,r[10]=Ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],ee=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*ee,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*ee,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*ee,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=_i.set(r[0],r[1],r[2]).length(),o=_i.set(r[4],r[5],r[6]).length(),s=_i.set(r[8],r[9],r[10]).length();i<0&&(a=-a),vi.copy(this);let c=1/a,l=1/o,u=1/s;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=l,vi.elements[5]*=l,vi.elements[6]*=l,vi.elements[8]*=u,vi.elements[9]*=u,vi.elements[10]*=u,t.setFromRotationMatrix(vi),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=wn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=wn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_i=new V,vi=new gi,yi=new V(0,0,0),bi=new V(1,1,1),xi=new V,Si=new V,Ci=new V,wi=new gi,Ti=new br,Ei=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(pr(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-pr(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(pr(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-pr(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(pr(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-pr(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wi.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wi,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ti.setFromEuler(this),this.setFromQuaternion(Ti,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ei.DEFAULT_ORDER=`XYZ`;var ea=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ta=0,na=new V,ra=new br,ia=new gi,aa=new V,oa=new V,sa=new V,ca=new br,la=new V(1,0,0),ua=new V(0,1,0),da=new V(0,0,1),fa={type:`added`},pa={type:`removed`},ma={type:`childadded`,child:null},ha={type:`childremoved`,child:null},ga=!0,_a=!0,va=class e extends cr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ta++}),this.uuid=fr(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new Ei,r=new br,i=new V(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new gi},normalMatrix:{value:new Cr}}),this.matrix=new gi,this.matrixWorld=new gi,this.matrixAutoUpdate=ga,this.matrixWorldAutoUpdate=_a,this.matrixWorldNeedsUpdate=!1,this.layers=new ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ra.setFromAxisAngle(e,t),this.quaternion.multiply(ra),this}rotateOnWorldAxis(e,t){return ra.setFromAxisAngle(e,t),this.quaternion.premultiply(ra),this}rotateX(e){return this.rotateOnAxis(la,e)}rotateY(e){return this.rotateOnAxis(ua,e)}rotateZ(e){return this.rotateOnAxis(da,e)}translateOnAxis(e,t){return na.copy(e).applyQuaternion(this.quaternion),this.position.add(na.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(la,e)}translateY(e){return this.translateOnAxis(ua,e)}translateZ(e){return this.translateOnAxis(da,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ia.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?aa.copy(e):aa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ia.lookAt(oa,aa,this.up):ia.lookAt(aa,oa,this.up),this.quaternion.setFromRotationMatrix(ia),r&&(ia.extractRotation(r.matrixWorld),ra.setFromRotationMatrix(ia),this.quaternion.premultiply(ra.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?z(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fa),ma.child=e,this.dispatchEvent(ma),ma.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pa),ha.child=e,this.dispatchEvent(ha),ha.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ia.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ia.multiply(e.parent.matrixWorld)),e.applyMatrix4(ia),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fa),ma.child=e,this.dispatchEvent(ma),ma.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,e,sa),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,ca,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ar(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ga}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ar(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ga=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ar(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),_a}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ar(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),_a=e}};va.DEFAULT_UP=new V(0,1,0);var H=class extends va{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ya={type:`move`},ba=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new H,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new H,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new H,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ya)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new H;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},xa={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Sa={h:0,s:0,l:0},Ca={h:0,s:0,l:0};function wa(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ei.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ei.workingColorSpace){return this.r=e,this.g=t,this.b=n,ei.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ei.workingColorSpace){if(e=mr(e,1),t=pr(t,0,1),n=pr(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=wa(i,r,e+1/3),this.g=wa(i,r,e),this.b=wa(i,r,e-1/3)}return ei.colorSpaceToWorking(this,r),this}setStyle(e,t=_n){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_n){let n=xa[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ti(e.r),this.g=ti(e.g),this.b=ti(e.b),this}copyLinearToSRGB(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_n){return ei.workingToColorSpace(Ta.copy(this),e),Math.round(pr(Ta.r*255,0,255))*65536+Math.round(pr(Ta.g*255,0,255))*256+Math.round(pr(Ta.b*255,0,255))}getHexString(e=_n){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ei.workingColorSpace){ei.workingToColorSpace(Ta.copy(this),t);let n=Ta.r,r=Ta.g,i=Ta.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ei.workingColorSpace){return ei.workingToColorSpace(Ta.copy(this),t),e.r=Ta.r,e.g=Ta.g,e.b=Ta.b,e}getStyle(e=_n){ei.workingToColorSpace(Ta.copy(this),e);let t=Ta.r,n=Ta.g,r=Ta.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Sa),this.setHSL(Sa.h+e,Sa.s+t,Sa.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Sa),e.getHSL(Ca),Sa.s===0&&(Sa.h=Ca.h),Ca.s===0&&(Ca.h=Sa.h);let n=hr(Sa.h,Ca.h,t),r=hr(Sa.s,Ca.s,t),i=hr(Sa.l,Ca.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ta=new U;U.NAMES=xa;var Ea=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new U(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},eo=class extends va{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ei,this.environmentIntensity=1,this.environmentRotation=new Ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},to=new V,no=new V,ro=new V,io=new V,ao=new V,oo=new V,so=new V,co=new V,lo=new V,uo=new V,fo=new di,po=new di,mo=new di,ho=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),to.subVectors(e,t),r.cross(to);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){to.subVectors(r,t),no.subVectors(n,t),ro.subVectors(e,t);let a=to.dot(to),o=to.dot(no),s=to.dot(ro),c=no.dot(no),l=no.dot(ro),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,io)!==null&&io.x>=0&&io.y>=0&&io.x+io.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,io)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,io.x),s.addScaledVector(a,io.y),s.addScaledVector(o,io.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return fo.setScalar(0),po.setScalar(0),mo.setScalar(0),fo.fromBufferAttribute(e,t),po.fromBufferAttribute(e,n),mo.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(fo,i.x),a.addScaledVector(po,i.y),a.addScaledVector(mo,i.z),a}static isFrontFacing(e,t,n,r){return to.subVectors(n,t),no.subVectors(e,t),to.cross(no).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return to.subVectors(this.c,this.b),no.subVectors(this.a,this.b),to.cross(no).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ao.subVectors(r,n),oo.subVectors(i,n),co.subVectors(e,n);let s=ao.dot(co),c=oo.dot(co);if(s<=0&&c<=0)return t.copy(n);lo.subVectors(e,r);let l=ao.dot(lo),u=oo.dot(lo);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ao,a);uo.subVectors(e,i);let f=ao.dot(uo),p=oo.dot(uo);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(oo,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return so.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(so,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ao,a).addScaledVector(oo,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},go=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vo.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vo.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vo.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,vo):vo.fromBufferAttribute(r,t),vo.applyMatrix4(e.matrixWorld),this.expandByPoint(vo);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),yo.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),yo.copy(e.boundingBox)),yo.applyMatrix4(e.matrixWorld),this.union(yo)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,vo),vo.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Eo),es.subVectors(this.max,Eo),bo.subVectors(e.a,Eo),xo.subVectors(e.b,Eo),So.subVectors(e.c,Eo),!is(rs,bo,xo,So,es)))return!1;Co.subVectors(xo,bo),wo.subVectors(So,xo),To.subVectors(bo,So);let t=[0,-Co.z,Co.y,0,-wo.z,wo.y,0,-To.z,To.y,Co.z,0,-Co.x,wo.z,0,-wo.x,To.z,0,-To.x,-Co.y,Co.x,0,-wo.y,wo.x,0,-To.y,To.x,0];return is(t,bo,xo,So,es)?(ts.crossVectors(Co,wo),t=[ts.x,ts.y,ts.z],is(t,bo,xo,So,es)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vo).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vo).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(_o[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_o[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_o[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_o[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_o[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_o[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_o[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_o[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_o)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_o=[new V,new V,new V,new V,new V,new V,new V,new V],vo=new V,yo=new go,bo=new V,xo=new V,So=new V,Co=new V,wo=new V,To=new V,Eo=new V,es=new V,ts=new V,ns=new V,rs=[1,0,0,0,1,0,0,0,1];function is(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ns.fromArray(e,a);let o=i.x*Math.abs(ns.x)+i.y*Math.abs(ns.y)+i.z*Math.abs(ns.z),s=t.dot(ns),c=n.dot(ns),l=r.dot(ns);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var as=new V,os=new B,ss=0,cs=class extends cr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ss++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Sn,this.updateRanges=[],this.gpuType=de,this.version=0,this._normalizationScale=e===void 0?void 0:_r(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)os.fromBufferAttribute(this,t),os.applyMatrix3(e),this.setXY(t,os.x,os.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)as.fromBufferAttribute(this,t),as.applyMatrix3(e),this.setXYZ(t,as.x,as.y,as.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)as.fromBufferAttribute(this,t),as.applyMatrix4(e),this.setXYZ(t,as.x,as.y,as.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)as.fromBufferAttribute(this,t),as.applyNormalMatrix(e),this.setXYZ(t,as.x,as.y,as.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)as.fromBufferAttribute(this,t),as.transformDirection(e),this.setXYZ(t,as.x,as.y,as.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?vr(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?yr(e,this.array):Math.round(e*t)}},ls=class extends cs{constructor(e,t,n){super(new Uint16Array(e),t,n)}},us=class extends cs{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ds=class extends cs{constructor(e,t,n){super(new Float32Array(e),t,n)}},fs=new go,ps=new V,ms=new V,hs=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?fs.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ps.subVectors(e,this.center);let t=ps.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ps,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ms.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ps.copy(e.center).add(ms)),this.expandByPoint(ps.copy(e.center).sub(ms)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},gs=0,_s=new gi,vs=new va,ys=new V,bs=new go,xs=new go,Ss=new V,Cs=new V,ws=new V,Ts=class e extends cr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gs++}),this.uuid=fr(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Tn(e)?us:ls)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Cr().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _s.makeRotationFromQuaternion(e),this.applyMatrix4(_s),this}rotateX(e){return _s.makeRotationX(e),this.applyMatrix4(_s),this}rotateY(e){return _s.makeRotationY(e),this.applyMatrix4(_s),this}rotateZ(e){return _s.makeRotationZ(e),this.applyMatrix4(_s),this}translate(e,t,n){return _s.makeTranslation(e,t,n),this.applyMatrix4(_s),this}scale(e,t,n){return _s.makeScale(e,t,n),this.applyMatrix4(_s),this}lookAt(e){return vs.lookAt(e),vs.updateMatrix(),this.applyMatrix4(vs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ds(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new go);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];bs.setFromBufferAttribute(n),this.morphTargetsRelative?(Cs.addVectors(this.boundingBox.min,bs.min),ws.addVectors(this.boundingBox.max,bs.max),this.boundingBox.expandByPoint(Cs),this.boundingBox.expandByPoint(ws)):(this.boundingBox.expandByPoint(bs.min),this.boundingBox.expandByPoint(bs.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(bs.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];xs.setFromBufferAttribute(n),this.morphTargetsRelative?(Cs.addVectors(bs.min,xs.min),ws.addVectors(bs.max,xs.max),bs.expandByPoint(Cs),bs.expandByPoint(ws)):(bs.expandByPoint(xs.min),bs.expandByPoint(xs.max))}bs.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Ss.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Ss));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Ss.fromBufferAttribute(a,t),o&&(ys.fromBufferAttribute(e,t),Ss.add(ys)),r=Math.max(r,n.distanceToSquared(Ss))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new cs(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new cs(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ss.fromBufferAttribute(e,t),Ss.normalize(),e.setXYZ(t,Ss.x,Ss.y,Ss.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new cs(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Es=new V,ec=new V,tc=new Cr,nc=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Es.subVectors(n,t).cross(ec.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Es),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||tc.getNormalMatrix(e),r=this.coplanarPoint(Es).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},rc=0,ic=class extends cr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rc++}),this.uuid=fr(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xn,this.stencilZFail=xn,this.stencilZPass=xn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new nc().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ac=new V,oc=new V,sc=new V,cc=new V,lc=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ac)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ac.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ac.copy(this.origin).addScaledVector(this.direction,t),ac.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){oc.copy(e).add(t).multiplyScalar(.5),sc.copy(t).sub(e).normalize(),cc.copy(this.origin).sub(oc);let i=e.distanceTo(t)*.5,a=-this.direction.dot(sc),o=cc.dot(this.direction),s=-cc.dot(sc),c=cc.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(oc).addScaledVector(sc,d),f}intersectSphere(e,t){if(e.radius<0)return null;ac.subVectors(e.center,this.origin);let n=ac.dot(this.direction),r=ac.dot(ac)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ac)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,ee=1/w,te=T-P*D,ne=E-F*D,re=O-P*A,ie=k-F*A,ae=j-P*N,oe=M-F*N,se=ae*ie-oe*re,ce=te*oe-ne*ae,le=re*ne-ie*te;if(r){if(se<0||ce<0||le<0)return null}else if((se<0||ce<0||le<0)&&(se>0||ce>0||le>0))return null;let ue=se+ce+le;if(ue===0)return null;let de=ee*(se*D+ce*A+le*N);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},uc=class extends ic{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},dc=new gi,fc=new lc,pc=new hs,mc=new V,hc=new V,gc=new V,_c=new V,vc=new V,yc=new V,bc=new V,xc=new B,Sc=new B,Cc=new B,wc=new di,Tc=new di,Ec=new V,el=new V,W=class extends va{constructor(e=new Ts,t=new uc){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Tc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(wc.fromBufferAttribute(a[e],t),o?Tc.addScaledVector(wc,r):Tc.addScaledVector(wc.sub(n),r))}n.add(Tc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pc.copy(n.boundingSphere),pc.applyMatrix4(i),fc.copy(e.ray).recast(e.near),pc.containsPoint(fc.origin)===!1&&(fc.intersectSphere(pc,mc)===null||fc.origin.distanceToSquared(mc)>(e.far-e.near)**2)||(dc.copy(i).invert(),fc.copy(e.ray).applyMatrix4(dc),(n.boundingBox===null||fc.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,fc)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=nl(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=nl(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=nl(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=nl(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function tl(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;el.copy(s),el.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(el);return c<n.near||c>n.far?null:{distance:c,point:el.clone(),object:e}}function nl(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,hc),e.getVertexAttribute(`position`,c,gc),e.getVertexAttribute(`position`,l,_c);let u=tl(e,t,n,r,hc,gc,_c,Ec);if(u){let t=new V;ho.getBarycoord(Ec,hc,gc,_c,t),i&&(e.getVertexAttribute(`uv`,s,xc),e.getVertexAttribute(`uv`,c,Sc),e.getVertexAttribute(`uv`,l,Cc),u.uv=new B().addScaledVector(xc,t.x).addScaledVector(Sc,t.y).addScaledVector(Cc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,xc),e.getVertexAttribute(`uv1`,c,Sc),e.getVertexAttribute(`uv1`,l,Cc),u.uv1=new B().addScaledVector(xc,t.x).addScaledVector(Sc,t.y).addScaledVector(Cc,t.z)),o&&(e.getVertexAttribute(`normal`,s,vc),e.getVertexAttribute(`normal`,c,yc),e.getVertexAttribute(`normal`,l,bc),u.normal=new V().addScaledVector(vc,t.x).addScaledVector(yc,t.y).addScaledVector(bc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new V,materialIndex:0};ho.getNormal(hc,gc,_c,n.normal),u.face=n,u.barycoord=t}return u}var rl=class extends ui{constructor(e=null,t=1,n=1,r,i,a,o,s,c=F,l=F,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},il=class extends cs{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},al=new gi,ol=new gi,sl=[],cl=new go,ll=new gi,ul=new W,dl=new hs,fl=class extends W{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new il(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ll)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new go),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,al),cl.copy(e.boundingBox).applyMatrix4(al),this.boundingBox.union(cl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,al),dl.copy(e.boundingSphere).applyMatrix4(al),this.boundingSphere.union(dl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ul.geometry=this.geometry,ul.material=this.material,ul.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dl.copy(this.boundingSphere),dl.applyMatrix4(n),e.ray.intersectsSphere(dl)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,al),ol.multiplyMatrices(n,al),ul.matrixWorld=ol,ul.raycast(e,sl);for(let e=0,n=sl.length;e<n;e++){let n=sl[e];n.instanceId=i,n.object=this,t.push(n)}sl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new il(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new rl(new Float32Array(r*this.count),r,this.count,Ce,de));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},pl=new hs,ml=new B(.5,.5),hl=new V,gl=class{constructor(e=new nc,t=new nc,n=new nc,r=new nc,i=new nc,a=new nc){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pl)}intersectsSprite(e){return pl.center.set(0,0,0),pl.radius=.7071067811865476+ml.distanceTo(e.center),pl.applyMatrix4(e.matrixWorld),this.intersectsSphere(pl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(hl.x=r.normal.x>0?e.max.x:e.min.x,hl.y=r.normal.y>0?e.max.y:e.min.y,hl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(hl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_l=new gi,vl=class e{constructor(){this.coordinateSystem=wn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];_l.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new gl),n[e].setFromProjectionMatrix(_l,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new gl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},yl=class extends ic{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bl=new gi,xl=new lc,Sl=new hs,Cl=new V,wl=class extends va{constructor(e=new Ts,t=new yl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sl.copy(n.boundingSphere),Sl.applyMatrix4(r),Sl.radius+=i,e.ray.intersectsSphere(Sl)===!1)return;bl.copy(r).invert(),xl.copy(e.ray).applyMatrix4(bl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Cl.fromBufferAttribute(l,n),Tl(Cl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Cl.fromBufferAttribute(l,a),Tl(Cl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Tl(e,t,n,r,i,a,o){let s=xl.distanceSqToPoint(e);if(s<n){let n=new V;xl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var El=class extends ui{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},eu=class extends ui{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},tu=class extends ui{constructor(e,t,n=ue,r,i,a,o=F,s=F,c,l=xe,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new oi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},nu=class extends tu{constructor(e,t=ue,n=301,r,i,a=F,o=F,s,c=xe){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ru=class extends ui{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},iu=class e extends Ts{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ds(c,3)),this.setAttribute(`normal`,new ds(l,3)),this.setAttribute(`uv`,new ds(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},au=class e extends Ts{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new V,g=new V;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new ds(o,3)),this.setAttribute(`normal`,new ds(s,3)),this.setAttribute(`uv`,new ds(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ou=class e extends Ts{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new B;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new ds(a,3)),this.setAttribute(`normal`,new ds(o,3)),this.setAttribute(`uv`,new ds(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},su=class e extends Ts{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new ds(u,3)),this.setAttribute(`normal`,new ds(d,3)),this.setAttribute(`uv`,new ds(f,2));function _(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},cu=class e extends su{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},lu=class e extends Ts{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new ds(i,3)),this.setAttribute(`normal`,new ds(i.slice(),3)),this.setAttribute(`uv`,new ds(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},uu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){R(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new B:new V);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],i=[],a=[],o=new V,s=new gi;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new V)}i[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(pr(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(pr(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},du=class extends uu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new B){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fu=class extends du{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function pu(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var mu=new V,hu=new V,gu=new pu,_u=new pu,vu=new pu,yu=class extends uu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(hu.subVectors(n[0],n[1]).add(n[0]),s=hu);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(mu.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=mu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),gu.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),_u.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),vu.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(gu.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),_u.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),vu.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(gu.calc(o),_u.calc(o),vu.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function xu(e,t){let n=1-e;return n*n*t}function Su(e,t){return 2*(1-e)*e*t}function Cu(e,t){return e*e*t}function wu(e,t,n,r){return xu(e,t)+Su(e,n)+Cu(e,r)}function Tu(e,t){let n=1-e;return n*n*n*t}function Eu(e,t){let n=1-e;return 3*n*n*e*t}function ed(e,t){return 3*(1-e)*e*e*t}function td(e,t){return e*e*e*t}function nd(e,t,n,r,i){return Tu(e,t)+Eu(e,n)+ed(e,r)+td(e,i)}var rd=class extends uu{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(nd(e,n.x,r.x,i.x,a.x),nd(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},id=class extends uu{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(nd(e,n.x,r.x,i.x,a.x),nd(e,n.y,r.y,i.y,a.y),nd(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ad=class extends uu{constructor(e=new B,t=new B){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new B){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},od=class extends uu{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new V){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sd=class extends uu{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2;return t.set(wu(e,n.x,r.x,i.x),wu(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cd=class extends uu{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2;return t.set(wu(e,n.x,r.x,i.x),wu(e,n.y,r.y,i.y),wu(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ld=class extends uu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new B){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(bu(a,o.x,s.x,c.x,l.x),bu(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this}},ud=Object.freeze({__proto__:null,ArcCurve:fu,CatmullRomCurve3:yu,CubicBezierCurve:rd,CubicBezierCurve3:id,EllipseCurve:du,LineCurve:ad,LineCurve3:od,QuadraticBezierCurve:sd,QuadraticBezierCurve3:cd,SplineCurve:ld}),dd=class extends uu{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new ud[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new ud[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},fd=class extends dd{constructor(e){super(),this.type=`Path`,this.currentPoint=new B,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ad(this.currentPoint.clone(),new B(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new sd(this.currentPoint.clone(),new B(e,t),new B(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new rd(this.currentPoint.clone(),new B(e,t),new B(n,r),new B(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new ld([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new du(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},pd=class extends fd{constructor(e){super(e),this.uuid=fr(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new fd().fromJSON(n))}return this}};function md(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=hd(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=Sd(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return _d(a,o,n,s,c,l,0),o}function hd(e,t,n,r,i){let a;if(i===bf(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=_f(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=_f(i/r|0,e[i],e[i+1],a);return a&&lf(a,a.next)&&(vf(a),a=a.next),a}function gd(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(lf(n,n.next)||cf(n.prev,n,n.next)===0)){if(vf(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function _d(e,t,n,r,i,a,o){if(!e)return;!o&&a&&ef(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?yd(e,r,i,a):vd(e))t.push(c.i,e.i,l.i),vf(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=bd(gd(e),t),_d(e,t,n,r,i,a,2)):o===2&&xd(e,t,n,r,i,a):_d(gd(e),t,n,r,i,a,1);break}}}function vd(e){let t=e.prev,n=e,r=e.next;if(cf(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&of(i,s,a,c,o,l,m.x,m.y)&&cf(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function yd(e,t,n,r){let i=e.prev,a=e,o=e.next;if(cf(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=nf(p,m,t,n,r),v=nf(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&of(s,u,c,d,l,f,y.x,y.y)&&cf(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&of(s,u,c,d,l,f,b.x,b.y)&&cf(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&of(s,u,c,d,l,f,y.x,y.y)&&cf(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&of(s,u,c,d,l,f,b.x,b.y)&&cf(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function bd(e,t){let n=e;do{let r=n.prev,i=n.next.next;!lf(r,i)&&uf(r,n,n.next,i)&&mf(r,i)&&mf(i,r)&&(t.push(r.i,n.i,i.i),vf(n),vf(n.next),n=e=i),n=n.next}while(n!==e);return gd(n)}function xd(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&sf(o,e)){let s=gf(o,e);o=gd(o,o.next),s=gd(s,s.next),_d(o,t,n,r,i,a,0),_d(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Sd(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=hd(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(rf(o))}i.sort(Cd);for(let e=0;e<i.length;e++)n=wd(i[e],n);return n}function Cd(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function wd(e,t){let n=Td(e,t);if(!n)return t;let r=gf(n,e);return gd(r,r.next),gd(n,n.next)}function Td(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(lf(e,n))return n;do{if(lf(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&af(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);mf(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Ed(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Ed(e,t){return cf(e.prev,e,t.prev)<0&&cf(t.next,e,e.next)<0}function ef(e,t,n,r){let i=e;do i.z===0&&(i.z=nf(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,tf(i)}function tf(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function nf(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function rf(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function af(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function of(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&af(e,t,n,r,i,a,o,s)}function sf(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!pf(e,t)&&(mf(e,t)&&mf(t,e)&&hf(e,t)&&(cf(e.prev,e,t.prev)||cf(e,t.prev,t))||lf(e,t)&&cf(e.prev,e,e.next)>0&&cf(t.prev,t,t.next)>0)}function cf(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function lf(e,t){return e.x===t.x&&e.y===t.y}function uf(e,t,n,r){let i=ff(cf(e,t,n)),a=ff(cf(e,t,r)),o=ff(cf(n,r,e)),s=ff(cf(n,r,t));return!!(i!==a&&o!==s||i===0&&df(e,n,t)||a===0&&df(e,r,t)||o===0&&df(n,e,r)||s===0&&df(n,t,r))}function df(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function ff(e){return e>0?1:e<0?-1:0}function pf(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&uf(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function mf(e,t){return cf(e.prev,e,e.next)<0?cf(e,t,e.next)>=0&&cf(e,e.prev,t)>=0:cf(e,t,e.prev)<0||cf(e,e.next,t)<0}function hf(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function gf(e,t){let n=yf(e.i,e.x,e.y),r=yf(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function _f(e,t,n,r){let i=yf(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function vf(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function yf(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bf(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var xf=class{static triangulate(e,t,n=2){return md(e,t,n)}},Sf=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Cf(e),wf(n,e);let a=e.length;t.forEach(Cf);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,wf(n,t[e]);let o=xf.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Cf(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function wf(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Tf=class e extends Ts{constructor(e=new pd([new B(.5,.5),new B(-.5,.5),new B(-.5,-.5),new B(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new ds(r,3)),this.setAttribute(`uv`,new ds(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Ef:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new V,b=new V,x=new V}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;Sf.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];Sf.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||z(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new B(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new B(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let F;if(p===0)F=Sf.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);re(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);re(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}F=Sf.triangulateShape(e,t)}let ee=F.length,te=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],te):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),re(x.x,x.y,x.z)):re(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],te):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),re(x.x,x.y,x.z)):re(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);re(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?re(i.x,i.y+g[s-1].y,g[s-1].x+n):re(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<ee;e++){let n=F[e];ie(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<ee;e++){let n=F[e];ie(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ee;e++){let t=F[e];ie(t[2],t[1],t[0])}for(let e=0;e<ee;e++){let t=F[e];ie(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ne(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ne(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ne(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ae(t+r+n,t+i+n,t+i+a,t+r+a)}}}function re(e,t,n){a.push(e),a.push(t),a.push(n)}function ie(e,t,i){oe(e),oe(t),oe(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);se(o[0]),se(o[1]),se(o[2])}function ae(e,t,i,a){oe(e),oe(t),oe(a),oe(t),oe(i),oe(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);se(s[0]),se(s[1]),se(s[3]),se(s[1]),se(s[2]),se(s[3])}function oe(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function se(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return ep(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ud[i.type]().fromJSON(i)),new e(r,t.options)}},Ef={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new B(a,o),new B(s,c),new B(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new B(o,1-c),new B(l,1-d),new B(f,1-m),new B(h,1-_)]:[new B(s,1-c),new B(u,1-d),new B(p,1-m),new B(g,1-_)]}};function ep(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var tp=class e extends lu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},np=class e extends Ts{constructor(e=[new B(0,-.5),new B(.5,0),new B(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=pr(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new V,d=new B,f=new V,p=new V,m=new V,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new ds(a,3)),this.setAttribute(`uv`,new ds(o,2)),this.setAttribute(`normal`,new ds(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},rp=class e extends Ts{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ds(p,3)),this.setAttribute(`normal`,new ds(m,3)),this.setAttribute(`uv`,new ds(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ip=class e extends Ts{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new V,p=new B;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new ds(s,3)),this.setAttribute(`normal`,new ds(c,3)),this.setAttribute(`uv`,new ds(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ap=class e extends Ts{constructor(e=new pd([new B(0,.5),new B(-.5,-.5),new B(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new ds(r,3)),this.setAttribute(`normal`,new ds(i,3)),this.setAttribute(`uv`,new ds(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;Sf.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];Sf.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=Sf.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return op(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function op(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var sp=class e extends Ts{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ds(p,3)),this.setAttribute(`normal`,new ds(m,3)),this.setAttribute(`uv`,new ds(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},cp=class e extends Ts{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new V,f=new V,p=new V;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new ds(c,3)),this.setAttribute(`normal`,new ds(l,3)),this.setAttribute(`uv`,new ds(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},lp=class e extends Ts{constructor(e=new cd(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new V,s=new V,c=new B,l=new V,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new ds(u,3)),this.setAttribute(`normal`,new ds(d,3)),this.setAttribute(`uv`,new ds(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new ud[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function up(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(fp(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(fp(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function dp(e){let t={};for(let n=0;n<e.length;n++){let r=up(e[n]);for(let e in r)t[e]=r[e]}return t}function fp(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function pp(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function mp(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ei.workingColorSpace}var hp={clone:up,merge:dp},gp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_p=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vp=class extends ic{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gp,this.fragmentShader=_p,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=up(e.uniforms),this.uniformsGroups=pp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new di().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Cr().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new gi().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},yp=class extends vp{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},bp=class extends ic{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new U(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xp=class extends bp{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new B(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new U(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new U(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new U(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return pr(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ar(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ar(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Sp=class extends ic{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cp=class extends ic{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=gn,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wp=class extends ic{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Tp(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Ep(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var em=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},tm=class extends em{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pn,endingEnd:pn}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case mn:i=e,o=2*t-n;break;case hn:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case mn:a=e,s=2*n-t;break;case hn:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},nm=class extends em{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},rm=class extends em{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},im=class extends em{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=sm(n,t,g,y,r);i[p]=am(x,o,_,b,m)}return i}};function am(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function om(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function sm(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=am(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=om(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var cm=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Tp(t,this.TimeBufferType),this.values=Tp(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Tp(e.times,Array),values:Tp(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Ep(e.settings)&&(n.settings={inTangents:Tp(e.settings.inTangents,Array),outTangents:Tp(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new rm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new im(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ln:t=this.InterpolantFactoryMethodDiscrete;break;case un:t=this.InterpolantFactoryMethodLinear;break;case dn:t=this.InterpolantFactoryMethodSmooth;break;case fn:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ln;case this.InterpolantFactoryMethodLinear:return un;case this.InterpolantFactoryMethodSmooth:return dn;case this.InterpolantFactoryMethodBezier:return fn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Ep(this.settings)&&(lm(this.settings.inTangents,e),lm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ep(this.settings)&&(um(this.settings.inTangents,e),um(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&En(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===dn,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Ep(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function lm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function um(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}cm.prototype.ValueTypeName=``,cm.prototype.TimeBufferType=Float32Array,cm.prototype.ValueBufferType=Float32Array,cm.prototype.DefaultInterpolation=un;var dm=class extends cm{constructor(e,t,n){super(e,t,n)}};dm.prototype.ValueTypeName=`bool`,dm.prototype.ValueBufferType=Array,dm.prototype.DefaultInterpolation=ln,dm.prototype.InterpolantFactoryMethodLinear=void 0,dm.prototype.InterpolantFactoryMethodSmooth=void 0;var fm=class extends cm{constructor(e,t,n,r){super(e,t,n,r)}};fm.prototype.ValueTypeName=`color`;var pm=class extends cm{constructor(e,t,n,r){super(e,t,n,r)}};pm.prototype.ValueTypeName=`number`;var mm=class extends em{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)br.slerpFlat(i,0,a,c-o,a,c,s);return i}},hm=class extends cm{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new mm(this.times,this.values,this.getValueSize(),e)}};hm.prototype.ValueTypeName=`quaternion`,hm.prototype.InterpolantFactoryMethodSmooth=void 0;var gm=class extends cm{constructor(e,t,n){super(e,t,n)}};gm.prototype.ValueTypeName=`string`,gm.prototype.ValueBufferType=Array,gm.prototype.DefaultInterpolation=ln,gm.prototype.InterpolantFactoryMethodLinear=void 0,gm.prototype.InterpolantFactoryMethodSmooth=void 0;var _m=class extends cm{constructor(e,t,n,r){super(e,t,n,r)}};_m.prototype.ValueTypeName=`vector`;var vm=class extends va{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ym=class extends vm{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(va.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},bm=new gi,xm=new V,Sm=new V,Cm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=ae,this.map=null,this.mapPass=null,this.matrix=new gi,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gl,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new di(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;xm.setFromMatrixPosition(e.matrixWorld),t.position.copy(xm),Sm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){bm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(bm,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(bm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wm=new V,Tm=new br,Em=new V,eh=class extends va{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new gi,this.projectionMatrix=new gi,this.projectionMatrixInverse=new gi,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wm,Tm,Em),Em.x===1&&Em.y===1&&Em.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wm,Tm,Em.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(wm,Tm,Em),Em.x===1&&Em.y===1&&Em.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wm,Tm,Em.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},th=new V,nh=new B,rh=new B,ih=class extends eh{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=dr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ur*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dr*2*Math.atan(Math.tan(ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){th.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(th.x,th.y).multiplyScalar(-e/th.z),th.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(th.x,th.y).multiplyScalar(-e/th.z)}getViewSize(e,t){return this.getViewBounds(e,nh,rh),t.subVectors(rh,nh)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ur*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ah=class extends Cm{constructor(){super(new ih(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=dr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},oh=class extends vm{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(va.DEFAULT_UP),this.updateMatrix(),this.target=new va,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new ah}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},sh=class extends Cm{constructor(){super(new ih(90,1,.5,500)),this.isPointLightShadow=!0}},ch=class extends vm{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new sh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},lh=class extends eh{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},uh=class extends Cm{constructor(){super(new lh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},dh=class extends vm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(va.DEFAULT_UP),this.updateMatrix(),this.target=new va,this.shadow=new uh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},fh=class extends Ts{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ph=-90,mh=1,hh=class extends va{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ih(ph,mh,e,t);r.layers=this.layers,this.add(r);let i=new ih(ph,mh,e,t);i.layers=this.layers,this.add(i);let a=new ih(ph,mh,e,t);a.layers=this.layers,this.add(a);let o=new ih(ph,mh,e,t);o.layers=this.layers,this.add(o);let s=new ih(ph,mh,e,t);s.layers=this.layers,this.add(s);let c=new ih(ph,mh,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},gh=class extends ih{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},_h=RegExp(`[\\[\\]\\.:\\/]`,`g`),vh=`[^\\[\\]\\.:\\/]`,yh=`((?:WC+[\\/:])*)`.replace(`WC`,vh),bh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,vh),xh=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,vh),Sh=RegExp(`^`+yh+`([^\\[\\]:\\/]+)?`+bh+xh+`$`),Ch=[`material`,`materials`,`bones`,`map`],wh=[`__proto__`,`constructor`,`prototype`],Th=class{constructor(e,t,n){let r=n||Eh.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Eh=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(_h,``)}static parseTrackName(e){let t=Sh.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Ch.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(wh.includes(r)||wh.includes(n.objectIndex)||wh.includes(i)||wh.includes(a)){z(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){z(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Eh.Composite=Th,Eh.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Eh.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Eh.prototype.GetterByBindingType=[Eh.prototype._getValue_direct,Eh.prototype._getValue_array,Eh.prototype._getValue_arrayElement,Eh.prototype._getValue_toArray],Eh.prototype.SetterByBindingTypeAndVersioning=[[Eh.prototype._setValue_direct,Eh.prototype._setValue_direct_setNeedsUpdate,Eh.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Eh.prototype._setValue_array,Eh.prototype._setValue_array_setNeedsUpdate,Eh.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Eh.prototype._setValue_arrayElement,Eh.prototype._setValue_arrayElement_setNeedsUpdate,Eh.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Eh.prototype._setValue_fromArray,Eh.prototype._setValue_fromArray_setNeedsUpdate,Eh.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};var eg=new B,tg=class{constructor(e=new B(1/0,1/0),t=new B(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=eg.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,eg).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ng=class{constructor(){this.type=`ShapePath`,this.color=new U,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new fd,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,r){return this.currentPath.quadraticCurveTo(e,t,n,r),this}bezierCurveTo(e,t,n,r,i,a){return this.currentPath.bezierCurveTo(e,t,n,r,i,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(e,t){let n=!1,r=t.length;for(let i=0,a=r-1;i<r;a=i++){let r=t[i],o=t[a];r.y>e.y!=o.y>e.y&&e.x<(o.x-r.x)*(e.y-r.y)/(o.y-r.y)+r.x&&(n=!n)}return n}function t(t,n){let r=n.getCenter(new B);if(e(r,t))return r;let i=r.y,a=[],o=t.length;for(let e=0;e<o;e++){let n=t[e],r=t[(e+1)%o];if(n.y>i!=r.y>i){let e=n.x+(i-n.y)*(r.x-n.x)/(r.y-n.y);a.push(e)}}return a.length>1&&(a.sort((e,t)=>e-t),r.x=(a[0]+a[1])/2),r}let n=this.userData.style&&this.userData.style.fillRule||`nonzero`;n!==`nonzero`&&n!==`evenodd`&&(R(`Fill-rule "`+n+`" is not supported, falling back to "nonzero".`),n=`nonzero`);let r=n===`nonzero`?(e=>e!==0):(e=>!!(e&1)),i=[];for(let e of this.subPaths){let n=e.getPoints();if(n.length<3)continue;let r=Sf.area(n);if(r===0)continue;let a=new tg;for(let e=0;e<n.length;e++)a.expandByPoint(n[e]);i.push({subPath:e,points:n,boundingBox:a,interiorPoint:t(n,a),absArea:Math.abs(r),winding:r<0?-1:1,container:null,exclude:!1,role:null})}i.sort((e,t)=>t.absArea-e.absArea);for(let t=0;t<i.length;t++){let n=i[t],a=0;for(let r=t-1;r>=0;r--){let t=i[r];if(t.boundingBox.containsBox(n.boundingBox)&&e(n.interiorPoint,t.points)){n.container=t.exclude?t.container:t,a=t.winding,n.winding+=a;break}}r(n.winding)===r(a)&&(n.exclude=!0)}for(let e of i)e.exclude||(e.role=e.container===null||e.container.role===`hole`?`outer`:`hole`);let a=[],o=new Map;for(let e of i){if(e.exclude||e.role!==`outer`)continue;let t=new pd;t.curves=e.subPath.curves,a.push(t),o.set(e,t)}for(let e of i){if(e.exclude||e.role!==`hole`)continue;let t=o.get(e.container);if(!t)continue;let n=new fd;n.curves=e.subPath.curves,t.holes.push(n)}return a}};function rg(e,t,n,r){let i=ig(r);switch(n){case ve:return e*t;case Ce:case we:return e*t/i.components*i.byteLength;case Te:case Ee:return e*t*2/i.components*i.byteLength;case ye:return e*t*3/i.components*i.byteLength;case be:case et:return e*t*4/i.components*i.byteLength;case tt:case nt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case rt:case it:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ot:case st:return Math.max(e,16)*Math.max(t,8)/4;case at:case I:return Math.max(e,8)*Math.max(t,8)/2;case ct:case lt:case ut:case dt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case L:case ft:case pt:case mt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ht:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case gt:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case _t:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case vt:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case yt:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case bt:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case xt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case St:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ct:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case wt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Tt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Et:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case en:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case tn:case nn:case rn:return Math.ceil(e/4)*Math.ceil(t/4)*16;case an:case on:return Math.ceil(e/4)*Math.ceil(t/4)*8;case sn:case cn:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function ig(e){switch(e){case ae:case oe:return{byteLength:1,components:1};case ce:case se:case fe:return{byteLength:2,components:1};case pe:case me:return{byteLength:2,components:4};case ue:case le:case de:return{byteLength:4,components:1};case ge:case _e:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function ag(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function og(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var sg={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},cg=class extends pi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new El(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new iu(5,5,5),i=new vp({name:`CubemapFromEquirect`,uniforms:up(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new W(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=ne),new hh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},lg=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new hh(1,10,null),this._boxMesh=new W(new iu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=pg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ug(e,t,n){return new cg(e,{minFilter:ie,generateMipmaps:t,type:fe,colorSpace:vn,depthBuffer:n})}function dg(e,t,n){return new vp({name:e,uniforms:t,vertexShader:sg.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function fg(e){return dg(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function pg(e){return dg(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var mg=256,hg=256,gg=512,_g=class{constructor(e){this._cubeMapGenerator=new lg(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(gr(6/i),16),mg),o=Math.min(2*a,hg),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ug(a,!1,!1),n.texture.minFilter=ne);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=vg());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(gr(n),hg),gg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ug(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function vg(){return dg(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var G={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Cr},alphaMap:{value:null},alphaMapTransform:{value:new Cr},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Cr}},envmap:{envMap:{value:null},envMapRotation:{value:new Cr},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Cr}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Cr}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Cr},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Cr},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Cr},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Cr}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Cr}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Cr}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Cr},alphaTest:{value:0},uvTransform:{value:new Cr}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Cr},alphaMap:{value:null},alphaMapTransform:{value:new Cr},alphaTest:{value:0}}},yg={basic:{uniforms:dp([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:sg.meshbasic_vert,fragmentShader:sg.meshbasic_frag},lambert:{uniforms:dp([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:sg.meshlambert_vert,fragmentShader:sg.meshlambert_frag},phong:{uniforms:dp([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:sg.meshphong_vert,fragmentShader:sg.meshphong_frag},standard:{uniforms:dp([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:sg.meshphysical_vert,fragmentShader:sg.meshphysical_frag},toon:{uniforms:dp([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new U(0)}}]),vertexShader:sg.meshtoon_vert,fragmentShader:sg.meshtoon_frag},matcap:{uniforms:dp([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:sg.meshmatcap_vert,fragmentShader:sg.meshmatcap_frag},points:{uniforms:dp([G.points,G.fog]),vertexShader:sg.points_vert,fragmentShader:sg.points_frag},dashed:{uniforms:dp([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:sg.linedashed_vert,fragmentShader:sg.linedashed_frag},depth:{uniforms:dp([G.common,G.displacementmap]),vertexShader:sg.depth_vert,fragmentShader:sg.depth_frag},normal:{uniforms:dp([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:sg.meshnormal_vert,fragmentShader:sg.meshnormal_frag},sprite:{uniforms:dp([G.sprite,G.fog]),vertexShader:sg.sprite_vert,fragmentShader:sg.sprite_frag},background:{uniforms:{uvTransform:{value:new Cr},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:sg.background_vert,fragmentShader:sg.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Cr}},vertexShader:sg.backgroundCube_vert,fragmentShader:sg.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:sg.cube_vert,fragmentShader:sg.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:sg.equirect_vert,fragmentShader:sg.equirect_frag},distance:{uniforms:dp([G.common,G.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:sg.distance_vert,fragmentShader:sg.distance_frag},shadow:{uniforms:dp([G.lights,G.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:sg.shadow_vert,fragmentShader:sg.shadow_frag}};yg.physical={uniforms:dp([yg.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Cr},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Cr},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Cr},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Cr},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Cr},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Cr},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Cr},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Cr},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Cr},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Cr},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Cr},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Cr},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Cr}}]),vertexShader:sg.meshphysical_vert,fragmentShader:sg.meshphysical_frag};var bg={r:0,b:0,g:0},xg=new gi,Sg=new Cr;Sg.set(-1,0,0,0,1,0,0,0,1);function Cg(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new _g(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(bg,mp(e)),n.buffers.color.setClear(bg.r,bg.g,bg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new W(new iu(1,1,1),new vp({name:`BackgroundCubeMaterial`,uniforms:up(yg.backgroundCube.uniforms),vertexShader:yg.backgroundCube.vertexShader,fragmentShader:yg.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(xg.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Sg),l.material.toneMapped=ei.getTransfer(i.colorSpace)!==bn,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new W(new rp(2,2),new vp({name:`BackgroundMaterial`,uniforms:up(yg.background.uniforms),vertexShader:yg.background.vertexShader,fragmentShader:yg.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ei.getTransfer(i.colorSpace)!==bn,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function wg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=d(null),a=i,o=!1;function s(){return e.createVertexArray()}function c(t){return e.bindVertexArray(t)}function l(t){return e.deleteVertexArray(t)}function u(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let c=e.isInstancedMesh===!0?e.id:0,l=o[c];l===void 0&&(l={},o[c]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let f=u[a];return f===void 0&&(f=d(s()),u[a]=f),f}function d(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function f(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function p(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function m(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function h(e){g(e,0)}function g(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function _(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function v(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function y(n,r,i,a){m();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)g(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)h(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)v(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)g(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)h(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)v(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}_()}function b(){x(),o=!0,a!==i&&(a=i,c(a.object))}function x(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,s,l){let d=!1,m=u(n,s,i,r);a!==m&&(a=m,c(a.object)),(d=f(n,s,i,l))&&p(n,s,i,l),l!==null&&t.update(l,e.ELEMENT_ARRAY_BUFFER),(d||o)&&(o=!1,y(n,r,i,s),l!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(l).buffer))},reset:b,resetDefaultState:x,dispose:function(){b();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)l(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)l(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)l(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)l(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:m,enableAttribute:h,disableUnusedAttributes:_}}function Tg(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Eg(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function e_(e){let t=this,n=null,r=0,i=!1,a=!1,o=new nc,s=new Cr,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var t_=256,n_=3,r_=20,i_=256,a_=16,o_=3,s_=new V,c_=new U,l_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new lg(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=s_}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(c_));let h=new hh(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(t_,gr(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?t_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ug(e,!1,!1),n=Math.log2(e)-n_;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ug(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=u_(),this._integrationMaterial=d_());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/a_);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-o_)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(i_*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=f_());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function u_(){return dg(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${i_}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function d_(){return dg(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:a_}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function f_(){return dg(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${r_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function p_(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new cg(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new l_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new l_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function m_(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ar(`WebGLRenderer: `+e+` extension not supported.`),t}}}function h_(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?us:ls)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function g_(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function __(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function v_(e,t,n){let r=new WeakMap,i=new di;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=o.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*u),_=new mi(g,m,h,u);_.type=de,_.needsUpdate=!0;let v=p*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new B(m,h)},r.set(o,d);function f(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,f)}o.addEventListener(`dispose`,f)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function y_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var b_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function x_(e,t,n,r,i,a){let o=new pi(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Ts;u.setAttribute(`position`,new ds([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ds([0,2,0,0,2,0],2));let d=new yp({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new W(u,d),p=new lh(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new pi(t,n,{type:fe,depthBuffer:!1,stencilBuffer:!1}),c=new pi(t,n,{type:fe,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new tu(t,n),a===!0&&(l.format=Se,l.type=he)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ei.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=b_[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var S_=new ui,C_=new tu(1,1),w_=new nu(1),T_=new mi,E_=new hi,e1=new El,t1=[],n1=[],r1=new Float32Array(16),i1=new Float32Array(9),a1=new Float32Array(4);function o1(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=t1[i];if(a===void 0&&(a=new Float32Array(i),t1[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function s1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function c1(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function l1(e,t){let n=n1[t];n===void 0&&(n=new Int32Array(t),n1[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function u1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function d1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(s1(n,t))return;e.uniform2fv(this.addr,t),c1(n,t)}}function f1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(s1(n,t))return;e.uniform3fv(this.addr,t),c1(n,t)}}function p1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(s1(n,t))return;e.uniform4fv(this.addr,t),c1(n,t)}}function m1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(s1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),c1(n,t)}else{if(s1(n,r))return;a1.set(r),e.uniformMatrix2fv(this.addr,!1,a1),c1(n,r)}}function h1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(s1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),c1(n,t)}else{if(s1(n,r))return;i1.set(r),e.uniformMatrix3fv(this.addr,!1,i1),c1(n,r)}}function g1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(s1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),c1(n,t)}else{if(s1(n,r))return;r1.set(r),e.uniformMatrix4fv(this.addr,!1,r1),c1(n,r)}}function _1(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function v1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(s1(n,t))return;e.uniform2iv(this.addr,t),c1(n,t)}}function y1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(s1(n,t))return;e.uniform3iv(this.addr,t),c1(n,t)}}function b1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(s1(n,t))return;e.uniform4iv(this.addr,t),c1(n,t)}}function x1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function S1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(s1(n,t))return;e.uniform2uiv(this.addr,t),c1(n,t)}}function C1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(s1(n,t))return;e.uniform3uiv(this.addr,t),c1(n,t)}}function w1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(s1(n,t))return;e.uniform4uiv(this.addr,t),c1(n,t)}}function T1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function E1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?T1(C_):S_,n.setTexture2D(t||a,i)}function e0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||E_,i)}function t0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?T1(w_):e1,n.setTextureCube(t||a,i)}function n0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||T_,i)}function r0(e){switch(e){case 5126:return u1;case 35664:return d1;case 35665:return f1;case 35666:return p1;case 35674:return m1;case 35675:return h1;case 35676:return g1;case 5124:case 35670:return _1;case 35667:case 35671:return v1;case 35668:case 35672:return y1;case 35669:case 35673:return b1;case 5125:return x1;case 36294:return S1;case 36295:return C1;case 36296:return w1;case 35678:case 36198:case 36298:case 36306:case 35682:return E1;case 35679:case 36299:case 36307:return e0;case 35680:case 36300:case 36308:case 36293:return t0;case 36289:case 36303:case 36311:case 36292:return n0}}function i0(e,t){e.uniform1fv(this.addr,t)}function a0(e,t){let n=o1(t,this.size,2);e.uniform2fv(this.addr,n)}function o0(e,t){let n=o1(t,this.size,3);e.uniform3fv(this.addr,n)}function s0(e,t){let n=o1(t,this.size,4);e.uniform4fv(this.addr,n)}function c0(e,t){let n=o1(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function l0(e,t){let n=o1(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function u0(e,t){let n=o1(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function d0(e,t){e.uniform1iv(this.addr,t)}function f0(e,t){e.uniform2iv(this.addr,t)}function p0(e,t){e.uniform3iv(this.addr,t)}function m0(e,t){e.uniform4iv(this.addr,t)}function h0(e,t){e.uniform1uiv(this.addr,t)}function g0(e,t){e.uniform2uiv(this.addr,t)}function _0(e,t){e.uniform3uiv(this.addr,t)}function v0(e,t){e.uniform4uiv(this.addr,t)}function y0(e,t,n){let r=this.cache,i=t.length,a=l1(n,i),o;s1(r,a)||(e.uniform1iv(this.addr,a),c1(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?T1(C_):S_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function b0(e,t,n){let r=this.cache,i=t.length,a=l1(n,i);s1(r,a)||(e.uniform1iv(this.addr,a),c1(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||E_,a[e])}function x0(e,t,n){let r=this.cache,i=t.length,a=l1(n,i),o;s1(r,a)||(e.uniform1iv(this.addr,a),c1(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?T1(w_):e1;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function S0(e,t,n){let r=this.cache,i=t.length,a=l1(n,i);s1(r,a)||(e.uniform1iv(this.addr,a),c1(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||T_,a[e])}function C0(e){switch(e){case 5126:return i0;case 35664:return a0;case 35665:return o0;case 35666:return s0;case 35674:return c0;case 35675:return l0;case 35676:return u0;case 5124:case 35670:return d0;case 35667:case 35671:return f0;case 35668:case 35672:return p0;case 35669:case 35673:return m0;case 5125:return h0;case 36294:return g0;case 36295:return _0;case 36296:return v0;case 35678:case 36198:case 36298:case 36306:case 35682:return y0;case 35679:case 36299:case 36307:return b0;case 35680:case 36300:case 36308:case 36293:return x0;case 36289:case 36303:case 36311:case 36292:return S0}}var w0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=r0(t.type)}},T0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=C0(t.type)}},E0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ev=/(\w+)(\])?(\[|\.)?/g;function tv(e,t){e.seq.push(t),e.map[t.id]=t}function nv(e,t,n){let r=e.name,i=r.length;for(ev.lastIndex=0;;){let a=ev.exec(r),o=ev.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){tv(n,l===void 0?new w0(s,e,t):new T0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new E0(s),tv(n,e)),n=e}}}var rv=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);nv(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function iv(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var av=37297,ov=0;function sv(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var cv=new Cr;function lv(e){ei._getMatrix(cv,ei.workingColorSpace,e);let t=`mat3( ${cv.elements.map(e=>e.toFixed(4))} )`;switch(ei.getTransfer(e)){case yn:return[t,`LinearTransferOETF`];case bn:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function uv(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+sv(e.getShaderSource(t),r)}return i}function dv(e,t){let n=lv(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var fv={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function pv(e,t){let n=fv[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var mv=new V;function hv(){return ei.getLuminanceCoefficients(mv),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${mv.x.toFixed(4)}, ${mv.y.toFixed(4)}, ${mv.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function gv(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(yv).join(`
`)}function _v(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function vv(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function yv(e){return e!==``}function bv(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xv(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Sv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cv(e){return e.replace(Sv,wv)}function wv(e,t){let n=sg[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Cv(n)}var Tv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ev(e){return e.replace(Tv,ey)}function ey(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ty(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var ny={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function ry(e){return ny[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var iy={302:`ENVMAP_MODE_REFRACTION`};function ay(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:iy[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var oy={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function sy(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:oy[e.combine]||`ENVMAP_BLENDING_NONE`}function cy(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=ry(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=ay(n),d=sy(n),f=gv(n),p=_v(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(yv).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(yv).join(`
`)).length>0&&(g+=`
`)):(h=[ty(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(yv).join(`
`),g=[ty(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:sg.tonemapping_pars_fragment,n.toneMapping===0?``:pv(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,sg.colorspace_pars_fragment,dv(`linearToOutputTexel`,n.outputColorSpace),hv(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(yv).join(`
`)),o=Cv(o),o=bv(o,n),o=xv(o,n),s=Cv(s),s=bv(s,n),s=xv(s,n),o=Ev(o),s=Ev(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=iv(i,i.VERTEX_SHADER,v),x=iv(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=uv(i,b,`vertex`),n=uv(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new rv(i,m),w=vv(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,av)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ov++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var ly=0,uy=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new dy(e),t.set(e,n)),n}},dy=class{constructor(e){this.id=ly++,this.code=e,this.usedTimes=0}};function fy(e){return e===1030||e===37490||e===36285}function py(e,t,n,r,i,a){let o=new ea,s=new uy,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`);let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0,E,D,O,k;if(_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3),x){let e=yg[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,ee=!!b,te=ee&&b.isPMREMTexture===!0,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,Se=fe&&!!i.diffuseRoughnessMap,Ce=he&&!!i.iridescenceMap,we=he&&!!i.iridescenceThicknessMap,Te=ge&&!!i.sheenColorMap,Ee=ge&&!!i.sheenRoughnessMap,et=!!i.specularMap,tt=!!i.specularColorMap,nt=!!i.specularIntensityMap,rt=_e&&!!i.transmissionMap,it=_e&&!!i.thicknessMap,at=!!i.gradientMap,ot=!!i.alphaMap,I=i.alphaTest>0,st=!!i.alphaHash,ct=!!i.extensions,lt=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(lt=e.toneMapping);let L=te?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,ut={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ei.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:ee,envMapMode:ee&&b.mapping,envMapPMREM:te,envMapMaxLod:te?L.length-1:null,envMapSize:te?L[0].width:null,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:ae,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&fy(i.normalMap.format),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:Se,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:et,specularColorMap:tt,specularIntensityMap:nt,transmission:_e,transmissionMap:rt,thicknessMap:it,gradientMap:at,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ot,alphaTest:I,alphaHash:st,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:ae&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:et&&p(i.specularMap.channel),specularColorMapUv:tt&&p(i.specularColorMap.channel),specularIntensityMapUv:nt&&p(i.specularIntensityMap.channel),transmissionMapUv:rt&&p(i.transmissionMap.channel),thicknessMapUv:it&&p(i.thicknessMap.channel),alphaMapUv:ot&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ae||ue),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||ot),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:lt,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&ei.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&ei.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ct&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ct&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=yg[t];n=hp.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new cy(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function my(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function hy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function gy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _y(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||hy),r.length>1&&r.sort(t||gy),i.length>1&&i.sort(t||gy)}}}function vy(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new _y,e.set(t,[i])):n>=r.length?(i=new _y,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function yy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new U};break;case`SpotLight`:n={position:new V,direction:new V,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}function by(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var xy=0;function Sy(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Cy(e){let t=new yy,n=by(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,a=new gi,o=new gi;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(Sy);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=G.LTC_FLOAT_1,r.rectAreaLTC2=G.LTC_FLOAT_2):(r.rectAreaLTC1=G.LTC_HALF_1,r.rectAreaLTC2=G.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=xy++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function wy(e){let t=new Cy(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function Ty(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new wy(e),t.set(n,[a])):r>=i.length?(a=new wy(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var Ey=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,t2=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],n2=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],r2=new gi,i2=new V,a2=new V;function o2(e,t,n){let r=new gl,i=new B,a=new B,o=new di,s=new Cp,c=new wp,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new vp({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:Ey,fragmentShader:e2}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ts;m.setAttribute(`position`,new cs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new W(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){R(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new pi(i.x,i.y,{format:Te,type:fe,minFilter:ne,magFilter:ne,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new tu(i.x,i.y,de),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=xe,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=F,d.map.depthTexture.magFilter=F}else l.isPointLight?(d.map=new cg(i.x),d.map.depthTexture=new nu(i.x,ue)):(d.map=new pi(i.x,i.y),d.map.depthTexture=new tu(i.x,i.y,ue)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=xe,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=ne,d.map.depthTexture.magFilter=ne):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=F,d.map.depthTexture.magFilter=F);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),i2.setFromMatrixPosition(l.matrixWorld),e.position.copy(i2),a2.copy(e.position),a2.add(t2[t]),e.up.copy(n2[t]),e.lookAt(a2),e.updateMatrixWorld(),n.makeTranslation(-i2.x,-i2.y,-i2.z),r2.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(r2,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new pi(i.x,i.y,{format:Te,type:fe}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function s2(e,t){let n=new function(){let t=!1,n=new di,r=null,i=new di(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=sr[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),te=new di().fromArray(F),ne=new di().fromArray(ee);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),ue(!1),de(1),ae(e.CULL_FACE),le(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function oe(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(oe(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?oe(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):oe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:oe,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?oe(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){te.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),te.copy(t))},viewport:function(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,te.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function c2(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new B,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):er(`canvas`)}function v(e,t,n){let r=1,i=rt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?yn:ei.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),oe(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ae(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ae(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function oe(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let se=0;function ce(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function le(t,i){let a=r.get(t);if(t.isVideoTexture&&tt(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ve(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ue(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ye(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let de={[M]:e.REPEAT,[N]:e.CLAMP_TO_EDGE,[P]:e.MIRRORED_REPEAT},fe={[F]:e.NEAREST,[ee]:e.NEAREST_MIPMAP_NEAREST,[te]:e.NEAREST_MIPMAP_LINEAR,[ne]:e.LINEAR,[re]:e.LINEAR_MIPMAP_NEAREST,[ie]:e.LINEAR_MIPMAP_LINEAR},pe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function me(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&ar(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=F,s=s!==1003&&s!==1006&&a.mipmaps.length>0?ee:F),e.texParameteri(n,e.TEXTURE_WRAP_S,de[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,de[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,de[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,fe[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,fe[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,pe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function he(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ce(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ae(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ge(e,t,n){return Math.floor(Math.floor(e/n)/t)}function _e(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ge(n.start,r.width,4),c=ge(t.start,r.width,4);n.start<=i+1&&a===c&&ge(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ve(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=he(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ei.getPrimaries(ei.workingColorSpace),r=o.colorSpace===``?null:ei.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=nt(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);me(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===Se,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&_e(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=rg(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=rg(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=rt(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=rt(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ye(t,o,s){if(o.image.length!==6)return;let c=he(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ei.getPrimaries(ei.workingColorSpace),r=o.colorSpace===``?null:ei.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=nt(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(me(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===Se,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=rt(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function be(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),et(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Ee(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function xe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;et(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);et(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ce(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ue(i.depthTexture,0):le(i.depthTexture,0);let u=c.__webglTexture,d=Ee(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)et(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)et(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function we(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Ce(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Ce(i.__webglFramebuffer[0],t,0):Ce(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),xe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),xe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Te=[];function Ee(e){return Math.min(i.maxSamples,e.samples)}function et(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function tt(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function nt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ei.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function rt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=se;return e>=i.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),se+=1,e},this.resetTextureUnits=function(){se=0},this.getTextureUnits=function(){return se},this.setTextureUnits=function(e){se=e},this.setTexture2D=le,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ve(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ve(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ue,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&be(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&we(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&et(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Ee(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),xe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),me(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)be(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else be(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),me(c,a),be(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),me(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)be(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else be(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&we(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(et(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Te.length=0,Te.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Te.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Te))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=be,this.useMultisampledRTT=et,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function l2(e,t){return{convert:function(n,r=``){let i,a=ei.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var u2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d2=`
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

}`,f2=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ru(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new vp({vertexShader:u2,fragmentShader:d2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new W(new rp(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},p2=class extends cr{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new f2,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new B,C=null,w=null,T=new ih;T.viewport=new di;let E=new ih;E.viewport=new di;let D=[T,E],O=new gh,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ee.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new ba,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new ba,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new ba,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Se:xe,a=_.stencil?he:ue);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new pi(d.textureWidth,d.textureHeight,{format:be,type:ae,depthTexture:new tu(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new pi(f.framebufferWidth,f.framebufferHeight,{format:be,type:ae,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ee.setContext(r),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=dr*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let F=null,ee=new ag;ee.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new ih,o.layers.enable(n),o.viewport=new di,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ru,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}F&&F(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){F=e},this.dispose=function(){}}},m2=new gi,h2=new Cr;h2.set(-1,0,0,0,1,0,0,0,1);function g2(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(m2.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(h2),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function a(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function o(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function s(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function c(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function l(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function u(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function d(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function f(e,t){t.matcap&&(e.matcap.value=t.matcap)}function p(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,mp(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,t,n,m,h){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?r(e,t):t.isMeshLambertMaterial?(r(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(r(e,t),l(e,t)):t.isMeshPhongMaterial?(r(e,t),c(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(r(e,t),u(e,t),t.isMeshPhysicalMaterial&&d(e,t,h)):t.isMeshMatcapMaterial?(r(e,t),f(e,t)):t.isMeshDepthMaterial?r(e,t):t.isMeshDistanceMaterial?(r(e,t),p(e,t)):t.isMeshNormalMaterial?r(e,t):t.isLineBasicMaterial?(i(e,t),t.isLineDashedMaterial&&a(e,t)):t.isPointsMaterial?o(e,t,n,m):t.isSpriteMaterial?s(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}}}function _2(e,t,n,r){let i={},a={};function o(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function s(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)c(t[n],e,n,a);else c(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function c(t,n,r,i){if(u(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=p(i,!0);l(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else l(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function l(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function u(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)d(i[n],e,n)===!0&&(t=!0);return t}return d(i,r,a)}function d(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function f(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=p(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function p(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function m(t){let n=t.target;n.removeEventListener(`dispose`,m),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(e,n){let c=i[e.id];c===void 0&&(f(e),c=o(e),i[e.id]=c,e.addEventListener(`dispose`,m));let l=n.program;r.updateUBOMapping(e,l);let u=t.render.frame;a[e.id]!==u&&(s(e),a[e.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var v2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),y2=null;function b2(){return y2===null&&(y2=new rl(v2,16,16,Te,fe),y2.name=`DFG_LUT`,y2.minFilter=ne,y2.magFilter=ne,y2.wrapS=N,y2.wrapT=N,y2.generateMipmaps=!1,y2.needsUpdate=!0),y2}var x2=class{constructor(e={}){let{canvas:t=tr(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ae}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([et,Ee,we]),g=new Set([ae,ue,ce,he,pe,me]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=_n;let j=0,M=0,N=null,P=-1,F=null,ee=new di,te=new di,ne=null,re=new U(0),oe=0,se=t.width,le=t.height,de=1,ge=null,_e=null,ve=new di(0,0,se,le),ye=new di(0,0,se,le),be=!1,xe=new gl,Se=new vl,Ce=!1,Te=!1,tt=new gi,nt=new V,rt=new di,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function ot(){return N===null?de:1}let I=n;function st(e,n){return t.getContext(e,n)}let ct,lt,L,ut,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,on,!1),t.addEventListener(`webglcontextrestored`,sn,!1),t.addEventListener(`webglcontextcreationerror`,cn,!1),I===null){let t=`webgl2`;if((I=st(t,e))===null)throw st(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}rn()}catch(e){throw t.removeEventListener(`webglcontextlost`,on,!1),t.removeEventListener(`webglcontextrestored`,sn,!1),t.removeEventListener(`webglcontextcreationerror`,cn,!1),z(`WebGLRenderer: `+e.message),e}function rn(){ct=new m_(I),ct.init(),en=new l2(I,ct),lt=new Eg(I,ct,e,en),L=new s2(I,ct),lt.reversedDepthBuffer&&d&&L.buffers.depth.setReversed(!0),O=I.createFramebuffer(),k=I.createFramebuffer(),A=I.createFramebuffer(),ut=new __(I),dt=new my,ft=new c2(I,ct,L,dt,lt,en,ut),pt=new p_(T),mt=new og(I),tn=new wg(I,mt),ht=new h_(I,mt,ut,tn),gt=new y_(I,ht,mt,tn,ut),wt=new v_(I,lt,ft),xt=new e_(dt),_t=new py(T,pt,ct,lt,tn,xt),vt=new g2(T,dt),yt=new vy,bt=new Ty(ct),Ct=new Cg(T,pt,L,gt,p,s),St=new o2(T,gt,lt),nn=new _2(I,ut,lt,L),Tt=new Tg(I,ct,ut),Et=new g_(I,ct,ut),ut.programs=_t.programs,T.capabilities=lt,T.extensions=ct,T.properties=dt,T.renderLists=yt,T.shadowMap=St,T.state=L,T.info=ut}m!==1009&&(w=new x_(m,t.width,t.height,o,r,i));let an=new p2(T,I);function on(e){e.preventDefault(),rr(`WebGLRenderer: Context Lost.`),E=!0}function sn(){rr(`WebGLRenderer: Context Restored.`),E=!1;let e=ut.autoReset,t=St.enabled,n=St.autoUpdate,r=St.needsUpdate,i=St.type;rn(),ut.autoReset=e,St.enabled=t,St.autoUpdate=n,St.needsUpdate=r,St.type=i}function cn(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ln(e){let t=e.target;t.removeEventListener(`dispose`,ln),function(e){(function(e){let t=dt.get(e).programs;t!==void 0&&(t.forEach(function(e){_t.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&_t.releaseShaderCache(e)})(e),dt.remove(e)}(t)}function un(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),Ce===!0&&xt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Sn(e,t,r),e.side=0,e.needsUpdate=!0,Sn(e,t,r),e.side=2):Sn(e,t,r)}this.xr=an,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=ct.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ct.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(e){e!==void 0&&e!==de&&(de=e,this.setSize(se,le,!1))},this.getSize=function(e){return e.set(se,le)},this.setSize=function(e,n,r=!0){an.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(se=e,le=n,t.width=Math.floor(e*de),t.height=Math.floor(n*de),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(se*de,le*de).floor()},this.setDrawingBufferSize=function(e,n,r){se=e,le=n,de=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ee)},this.getViewport=function(e){return e.copy(ve)},this.setViewport=function(e,t,n,r){e.isVector4?ve.set(e.x,e.y,e.z,e.w):ve.set(e,t,n,r),L.viewport(ee.copy(ve).multiplyScalar(ot()).round())},this.getScissor=function(e){return e.copy(ye)},this.setScissor=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),L.scissor(te.copy(ye).multiplyScalar(ot()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(e){L.setScissorTest(be=e)},this.setOpaqueSort=function(e){ge=e},this.setTransparentSort=function(e){_e=e},this.getClearColor=function(e){return e.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=Ct.getClearColor(),r=Ct.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,I.clearBufferuiv(I.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,I.clearBufferiv(I.COLOR,0,v))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,on,!1),t.removeEventListener(`webglcontextrestored`,sn,!1),t.removeEventListener(`webglcontextcreationerror`,cn,!1),w!==null&&w.dispose(),Ct.dispose(),yt.dispose(),bt.dispose(),ft.dispose(),dt.dispose(),pt.dispose(),gt.dispose(),ht.dispose(),tn.dispose(),nn.dispose(),_t.dispose(),an.dispose(),an.removeEventListener(`sessionstart`,fn),an.removeEventListener(`sessionend`,pn),mn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=it);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=it),ft.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ei.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=pt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=dt.get(r),b=x.state.lights;if(Ce===!0&&(Te===!0||e!==F)){let t=e===F&&r.id===P;xt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==xt.numPlanes||v.numIntersection!==xt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===xn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=dt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Sn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):Sn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(L.useProgram(w.program)&&(k=O=E=!0),r.id!==P&&(P=r.id,O=!0),E||F!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(I,`projectionMatrix`,e.projectionMatrix),A.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(I,nt.setFromMatrixPosition(e.matrixWorld)),lt.logarithmicDepthBuffer&&A.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(I,`sunShadowMap`,b.state.sunShadowMap,ft),b.state.directionalShadowMap.length>0&&A.setValue(I,`directionalShadowMap`,b.state.directionalShadowMap,ft),b.state.spotShadowMap.length>0&&A.setValue(I,`spotShadowMap`,b.state.spotShadowMap,ft),b.state.pointShadowMap.length>0&&A.setValue(I,`pointShadowMap`,b.state.pointShadowMap,ft)),i.isSkinnedMesh){A.setOptional(I,i,`bindMatrix`),A.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(I,`boneTexture`,e.boneTexture,ft))}i.isBatchedMesh&&(A.setOptional(I,i,`batchingTexture`),A.setValue(I,`batchingTexture`,i._matricesTexture,ft),A.setOptional(I,i,`batchingIdTexture`),A.setValue(I,`batchingIdTexture`,i._indirectTexture,ft),A.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(I,`batchingColorTexture`,i._colorsTexture,ft));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&wt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=b2()),O){if(A.setValue(I,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&vt.refreshFogUniforms(j,a),vt.refreshMaterialUniforms(j,r,de,le,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}rv.upload(I,Cn(v),j,ft)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(rv.upload(I,Cn(v),j,ft),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(I,`center`,i.center),A.setValue(I,`modelViewMatrix`,i.modelViewMatrix),A.setValue(I,`normalMatrix`,i.normalMatrix),A.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];nn.update(n,w),nn.bind(n,w)}}return w}(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ht.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;tn.setup(i,r,s,n,c);let h,g=Tt;if(c!==null&&(h=mt.get(c),(g=Et).setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*ot()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*ot()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(ct.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?mt.get(c).bytesPerElement:1,o=dt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=bt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),Te=this.localClippingEnabled,(Ce=xt.init(this.clippingPlanes,Te))===!0&&xt.setGlobalState(this.clippingPlanes,t),D!==null&&St.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];un(o,n,t,e),r.add(o)}else un(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=dt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ct.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let dn=null;function fn(){mn.stop()}function pn(){mn.start()}let mn=new ag;function hn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Se:xe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&rt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(tt);let i=gt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,rt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Se:xe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=gt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),rt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),rt.copy(e.boundingSphere.center)),rt.applyMatrix4(e.matrixWorld).applyMatrix4(tt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,rt.z,s,t)}}else a.visible&&b.push(e,i,a,n,rt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)hn(i[e],t,n,r)}function gn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),Ce===!0&&xt.setGlobalState(T.clippingPlanes,n),r&&L.viewport(ee.copy(r)),i.length>0&&yn(i,t,n),a.length>0&&yn(a,t,n),o.length>0&&yn(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function vn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=ct.has(`EXT_color_buffer_half_float`)||ct.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new pi(1,1,{generateMipmaps:!0,type:e?fe:ae,minFilter:ie,samples:Math.max(4,lt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ei.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ee;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(re),(oe=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),at&&Ct.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),Ce===!0&&xt.setGlobalState(T.clippingPlanes,r),yn(e,n,r),ft.updateMultisampleRenderTarget(a),ft.updateRenderTargetMipmap(a),ct.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,bn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ft.updateMultisampleRenderTarget(a),ft.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(re,oe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function yn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&bn(o,t,n,s,l,c)}}function bn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function xn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Sn(e,t,n){t.isScene!==!0&&(t=it);let r=dt.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=_t.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=_t.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=pt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ln),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Tn(e,s),d}else s.uniforms=_t.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=_t.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=xt.uniform),Tn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=xn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Cn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=rv.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Tn(e,t){let n=dt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function En(e){let t=dt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=lt.textureFormatReadable(e.format),t.__typeReadable=lt.textureTypeReadable(e.type)),t}mn.setAnimationLoop(function(e){dn&&dn(e)}),typeof self<`u`&&mn.setContext(self),this.setAnimationLoop=function(e){dn=e,an.setAnimationLoop(e),e===null?mn.stop():mn.start()},an.addEventListener(`sessionstart`,fn),an.addEventListener(`sessionend`,pn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=an.enabled===!0&&an.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),an.enabled===!0&&an.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(an.cameraAutoUpdate===!0&&an.updateCamera(t),t=an.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=bt.get(e,C.length),x.init(t),x.state.textureUnits=ft.getTextureUnits(),C.push(x),tt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Se.setFromArrayCamera(t):xe.setFromProjectionMatrix(tt,wn,t.reversedDepth),Te=this.localClippingEnabled,Ce=xt.init(this.clippingPlanes,Te),b=yt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,an.enabled===!0&&an.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&hn(e,t,-1/0,T.sortObjects)}hn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ge,_e),(at=an.enabled===!1||an.isPresenting===!1||an.hasDepthSensing()===!1)&&Ct.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),Ce===!0&&xt.beginShadows();let i=x.state.shadowsArray;if(St.render(i,e,t),Ce===!0&&xt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)vn(n,r,e,i[t]);at&&Ct.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];gn(b,e,n,n.viewport)}}else r.length>0&&vn(n,r,e,t),at&&Ct.render(e),gn(b,e,t)}N!==null&&M===0&&(ft.updateMultisampleRenderTarget(N),ft.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),tn.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],ft.setTextureUnits(x.state.textureUnits),Ce===!0&&xt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=dt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),dt.get(e.texture).__webglTexture=t,dt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=dt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=dt.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),ee.copy(e.viewport),te.copy(e.scissor),ne=e.scissorTest,L.viewport(ee),L.scissor(te),L.setScissorTest(ne),P=-1;return}if(o.__webglFramebuffer===void 0)ft.setupRenderTarget(e);else if(o.__hasExternalTextures)ft.rebindTextures(e,dt.get(e.texture).__webglTexture,dt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&dt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ft.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=dt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ft.useMultisampledRTT(e)===!1?dt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ee.copy(e.viewport),te.copy(e.scissor),ne=e.scissorTest}else ee.copy(ve).multiplyScalar(de).round(),te.copy(ye).multiplyScalar(de).round(),ne=be;if(n!==0&&(r=O),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(ee),L.scissor(te),L.setScissorTest(ne),i){let r=dt.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=dt.get(e.textures[r]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=dt.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}P=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=dt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=En(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,en.convert(c),en.convert(l),a)}finally{L.bindFramebuffer(I.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=dt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let f=En(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,en.convert(u),en.convert(d),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(I.READ_FRAMEBUFFER,o);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await or(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(p),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ft.setTexture2D(e,0),L.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=en.convert(t.format),_=en.convert(t.type),v;t.isData3DTexture?(ft.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ft.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(ft.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=dt.get(e),r=dt.get(t),h=dt.get(n.__renderTarget),g=dt.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,dt.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,dt.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||dt.has(e)){let n=dt.get(e),r=dt.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,k),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){dt.get(e).__webglFramebuffer===void 0&&ft.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ft.setTextureCube(e,0):e.isData3DTexture?ft.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ft.setTexture2DArray(e,0):ft.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,L.reset(),tn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ei._getDrawingBufferColorSpace(e),t.unpackColorSpace=ei._getUnpackColorSpace()}};function S2(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Ts;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=C2(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=C2(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function C2(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?de:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new cs(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var w2=new Map;function T2(e,t){let n=w2.get(e);return n||(n=t(),n.userData.kept=!0,w2.set(e,n)),n}function E2(e){e.userData.kept||e.dispose()}var e4=()=>w2.forEach(e=>e.dispose());function t4(e){if(e.some(e=>e.index))for(let t of e)t.index||t.setIndex(Array.from({length:t.attributes.position.count},(e,t)=>t));let t=S2(e);if(!t)throw Error(`These shapes do not fit together.`);return t}var n4=new Map;function r4(e,t,n){let r=n4.get(e);if(!r){let t=new H,i=new Map;n((n,r,a=[0,0,0],o=t,s)=>{let c=new W(n);c.position.set(...a),o!==t&&!o.parent&&t.add(o),o.add(c);let l=`${e} ${r} ${s??``}`;return i.has(l)||i.set(l,{name:l,stuff:r,line:s,meshes:[]}),i.get(l).meshes.push(c),c}),t.updateMatrixWorld(),r=[...i.values()].map(({meshes:e,...t})=>(T2(t.name,()=>t4(e.map(e=>e.geometry.clone().applyMatrix4(e.matrixWorld)))),t)),n4.set(e,r)}let i=new H;i.userData.pack=e;for(let{name:e,stuff:n,line:a}of r){let r=new W(w2.get(e),t[n]);a!==void 0&&(r.userData.line=a),i.add(r)}return i}var i4=.78,a4=`#1a1626`;function o4(e){return[1,3,5].map(t=>parseInt(e.slice(t,t+2),16))}function s4(e,t,n){let r=o4(t);return`#${o4(e).map((e,t)=>Math.round(e*(1-n)+r[t]*n).toString(16).padStart(2,`0`)).join(``)}`}var c4=e=>e/255<=.04045?e/255/12.92:((e/255+.055)/1.055)**2.4;function l4(e,t){return`#${o4(e).map(c4).map(e=>e+(1-e)*t).map(e=>e<=.0031308?e*12.92:1.055*e**(1/2.4)-.055).map(e=>Math.round(e*255).toString(16).padStart(2,`0`)).join(``)}`}function u4(e){let[t,n,r]=o4(e).map(c4),i=Math.cbrt(.4122214708*t+.5363325363*n+.0514459929*r),a=Math.cbrt(.2119034982*t+.6806995451*n+.1073969566*r),o=Math.cbrt(.0883024619*t+.2817188376*n+.6299787005*r);return[.2104542553*i+.793617785*a-.0040720468*o,1.9779984951*i-2.428592205*a+.4505937099*o,.0259040371*i+.7827717662*a-.808675766*o]}var d4=e=>u4(e)[0]>i4;function f4(e){let t=[...e].filter(e=>/[\p{L}\p{N}]/u.test(e)).slice(0,2);return t.length?t[0].toUpperCase()+(t[1]??``).toLowerCase():`?`}function p4({logo:e,color:t,own:n}){return e?t===n?e:e.paint===`ink`?{tile:e.tile,ink:t}:{tile:s4(t,`#000000`,.2),ink:d4(t)?a4:e.ink}:{tile:s4(t,`#000000`,.2),ink:d4(t)?a4:`#f0ecf2`}}var m4=e=>e.logo?e.logo.parts??[[p4(e).ink,e.logo.path]]:[];function h4(e,t,n,r){let i=document.createElement(`canvas`);i.width=e,i.height=t,n(i.getContext(`2d`));let a=new eu(i);return a.colorSpace=_n,a.anisotropy=8,r&&(a.wrapS=a.wrapT=M,a.repeat.set(...r)),a}var g4=(e,t)=>e+Math.random()*(t-e);function _4(e){let t=e;return(e=0,n=1)=>(t=(t*1664525+0x3c6ef35f)%4294967296,e+t/4294967296*(n-e))}function v4(e,t){let n=e.createLinearGradient(0,0,0,e.canvas.height);t.forEach((e,r)=>n.addColorStop(r/(t.length-1),e)),e.fillStyle=n,e.fillRect(0,0,e.canvas.width,e.canvas.height)}var y4=()=>h4(64,64,e=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,`#fff`),t.addColorStop(.4,`rgb(255 255 255/.5)`),t.addColorStop(1,`rgb(255 255 255/0)`),e.fillStyle=t,e.fillRect(0,0,64,64)}),b4={M:2,L:2,H:1,V:1,C:6,S:4,Q:4,T:2,A:7,Z:0},x4=/[\s,]*([-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)/iy,S4=/[\s,]*([01])/y;function C4(e,t){let n=[];for(let r=0;;){let i=e===`A`&&[3,4].includes(n.length%7)?S4:x4;i.lastIndex=r;let a=i.exec(t);if(!a)return n;n.push(Number(a[1])),r=i.lastIndex}}function w4(e,[t,n,r,i,a],[o,s],[c,l]){let[u,d]=[Math.abs(t),Math.abs(n)];if(!u||!d)return void e.lineTo(c,l);let f=r*Math.PI/180,[p,m]=[Math.cos(f),Math.sin(f)],[h,g]=[(o-c)/2,(s-l)/2],[_,v]=[p*h+m*g,p*g-m*h],y=Math.sqrt(Math.max(1,(_/u)**2+(v/d)**2));u*=y,d*=y;let b=(u*v)**2+(d*_)**2,x=Math.sqrt(Math.max(0,(u*u*d*d-b)/b))*(i===a?-1:1),[S,C]=[x*u*v/d,-x*d*_/u],w=Math.atan2((v-C)/d,(_-S)/u),T=Math.atan2((-v-C)/d,(-_-S)/u)-w;a&&T<0&&(T+=Math.PI*2),!a&&T>0&&(T-=Math.PI*2),e.currentPath.absellipse(p*S-m*C+(o+c)/2,m*S+p*C+(s+l)/2,u,d,w,w+T,!a,f)}function T4(e,t=!1){let n=new ng;t&&(n.userData.style={fillRule:`evenodd`});let[r,i,a,o]=[0,0,0,0],[s,c]=[0,0],l=!1;for(let[,t,u]of e.matchAll(/([mlhvcsqtaz])([^mlhvcsqtaz]*)/gi)){let e=t.toUpperCase(),d=t!==e;if(e===`Z`){n.currentPath.autoClose=l=!0,[r,i]=[a,o],n.currentPath.currentPoint.set(r,i);continue}l&&e!==`M`&&n.moveTo(r,i),l=!1;let f=C4(e,u),p=b4[e];for(let t=0;t+p<=f.length;t+=p){let l=f.slice(t,t+p);if(e===`H`&&l.push(d?0:i),e===`V`&&l.unshift(d?0:r),d)for(let t=e===`A`?5:0;t<l.length;t++)l[t]+=(t+ +(e===`A`))%2?i:r;let[u,m]=l.slice(-2),[h,g]=[u,m];e===`M`&&!t?(n.moveTo(u,m),[a,o]=[u,m]):e===`C`?(n.bezierCurveTo(l[0],l[1],l[2],l[3],u,m),[h,g]=[l[2],l[3]]):e===`S`?(n.bezierCurveTo(2*r-s,2*i-c,l[0],l[1],u,m),[h,g]=[l[0],l[1]]):e===`Q`||e===`T`?([h,g]=e===`Q`?[l[0],l[1]]:[2*r-s,2*i-c],n.quadraticCurveTo(h,g,u,m)):e===`A`?(u!==r||m!==i)&&w4(n,l,[r,i],[u,m]):n.lineTo(u,m),[r,i,s,c]=[u,m,h,g]}}return n}var E4=(e,t,n=0)=>new V((e-100)/100,(194-t)/100,n);function e3(e,{scale:t,depth:n,bevel:r=0,curve:i=8,even:a=!1}){return new Tf(T4(e,a).toShapes(),{depth:n/t,bevelEnabled:r>0,bevelSize:r/t,bevelThickness:r/t,bevelOffset:-r/t/2,bevelSegments:4,curveSegments:i}).scale(t,t,t).rotateX(Math.PI)}function t3(e,t){let n=t/24,r=new ap(T4(e,!0).toShapes(),24).translate(-12,-12,0).scale(n,-n,n);return r.index.array.reverse(),r}function n3(e,t,n,r,i){let[a,o]=[e/2-i,t/2-i],s=n-i,c=new pd;return c.moveTo(-a+s,-o).lineTo(a-s,-o).absarc(a-s,-o+s,s,-Math.PI/2,0,!1),c.lineTo(a,o-s).absarc(a-s,o-s,s,0,Math.PI/2,!1),c.lineTo(-a+s,o).absarc(-a+s,o-s,s,Math.PI/2,Math.PI,!1),c.lineTo(-a,-o+s).absarc(-a+s,-o+s,s,Math.PI,Math.PI*1.5,!1),new Tf(c,{depth:r-i*2,bevelEnabled:!0,bevelSize:i,bevelThickness:i,bevelSegments:6,curveSegments:14}).translate(0,0,-r/2+i)}function r3(e,t){let n=new yu(e),[r,i]=[24,12],a=new lp(n,r,t,i),o=a.attributes.position,s=new V;for(let e=0;e<o.count;e++){let t=Math.floor(e/(i+1))/r,a=n.getPointAt(t);s.fromBufferAttribute(o,e).sub(a).multiplyScalar(1-t*.94).add(a),o.setXYZ(e,s.x,s.y,s.z)}return a.computeVertexNormals(),a}function i3(e,t,n,r=4,i=5.5){let a=new iu(2,2,2,44,44,16),[o,s]=[a.attributes.position,a.attributes.normal],c=new V,l=(e,t)=>Math.sign(e)*Math.abs(e)**t;for(let a=0;a<o.count;a++){c.fromBufferAttribute(o,a);let u=(Math.abs(c.x)**i+Math.abs(c.y)**i)**(1/i),d=(u**r+Math.abs(c.z)**r)**(1/r);c.divideScalar(d),o.setXYZ(a,c.x*e/2,c.y*t/2,c.z*n/2);let f=Math.max(1e-6,u/d)**(r-i);c.set(f*l(c.x,i-1)/e,f*l(c.y,i-1)/t,l(c.z,r-1)/n).normalize(),s.setXYZ(a,c.x,c.y,c.z)}return a}function a3(e,t=28){return new np(new yu(e.map(([e,t])=>new V(e,t)),!1,`catmullrom`,.35).getPoints(e.length*6).map(e=>new B(Math.max(0,e.x),e.y)),t)}function o3(e,t,n){let r=Math.max(t,n)*1.06;return a3([[0,-t],[t*.72,-t*.7],[t,0],[r,e*.35],[(t+n)/2,e*.7],[n,e],[n*.72,e+n*.7],[0,e+n]],22)}function s3(e,t=36){let n=new sp(1,t,Math.round(t*.7)),r=n.attributes.position,i=new V;for(let t=0;t<r.count;t++)e(i.fromBufferAttribute(r,t)),r.setXYZ(t,i.x,i.y,i.z);return n.computeVertexNormals(),n}var c3=null;function l3(){if(c3)return c3;let e=_4(11),t=new Float64Array(65536);for(let[n,r]of[[44,1],[90,.5]]){let i=Float32Array.from({length:n*n},()=>e()),a=Array.from({length:256},(e,t)=>{let r=Math.floor(t/256*n),i=t/256*n-r;return{from:r%n,to:(r+1)%n,t:i*i*(3-2*i)}});for(let e=0;e<256;e++){let{from:o,to:s,t:c}=a[e];for(let l=0;l<256;l++){let{from:u,to:d,t:f}=a[l],p=i[o*n+u]*(1-f)+i[o*n+d]*f,m=i[s*n+u]*(1-f)+i[s*n+d]*f;t[e*256+l]+=(p*(1-c)+m*c)*r}}}return c3=new rl(Uint8Array.from(t,e=>255*Math.min(1,Math.max(0,(e/1.5-.5)*1.4+.5))),256,256,Ce),c3.wrapS=c3.wrapT=M,c3.repeat.set(2,2),c3.magFilter=ne,c3.minFilter=ie,c3.generateMipmaps=!0,c3.needsUpdate=!0,c3}var u3=()=>c3?.dispose(),d3=e=>({polygonOffset:!0,polygonOffsetFactor:-2*(e+1),polygonOffsetUnits:-2*(e+1)}),f3={vinyl:(e,t)=>new xp({color:e,roughness:.4,clearcoat:.4,clearcoatRoughness:.32,sheen:.35,sheenRoughness:.5,sheenColor:new U(s4(e,`#ffffff`,.4)),...t}),print:(e,t)=>new xp({color:new U(e).multiplyScalar(.62),roughness:.55,clearcoat:.2,clearcoatRoughness:.4,emissive:new U(e),emissiveIntensity:.22,...t}),leather:(e,t)=>new xp({color:e,roughness:.44,clearcoat:.3,clearcoatRoughness:.36,bumpMap:l3(),bumpScale:.35,...t}),cloth:(e,t)=>new xp({color:e,roughness:.8,sheen:.5,sheenRoughness:.5,sheenColor:new U(e),...t}),rubber:(e,t)=>new xp({color:e,roughness:.6,...t})},p3=1.98;function m3(e){let[t,n]=[e.attributes.position,e.attributes.normal];for(let e=0;e<t.count;e++){let r=t.getX(e)/2.7,[i,a,o]=[Math.sin(r),Math.cos(r),2.7+t.getZ(e)];t.setXYZ(e,o*i,t.getY(e),o*a-2.7);let[s,c]=[n.getX(e),n.getZ(e)];n.setXYZ(e,s*a+c*i,n.getY(e),c*a-s*i)}return e}var h3=e=>.4-.1*(Math.abs(e)/p3)**1.6;function g3(){let e=new pd,t=Array.from({length:61},(e,t)=>-1.98+2*p3*t/60);e.moveTo(t[0],-h3(t[0]));for(let n of t.slice(1))e.lineTo(n,-h3(n));for(let n of t.toReversed())e.lineTo(n,h3(n));return m3(new Tf(e,{depth:.05,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:4}).translate(0,0,-.05))}function _3(e,t,n,r,i){let a=new pd;for(let r=0;r<=240;r++){let i=r/240*Math.PI*2,o=e+t*Math.abs(Math.cos(i*n/2))-t;r?a.lineTo(Math.cos(i)*o,Math.sin(i)*o):a.moveTo(o,0)}return new Tf(a,{depth:r,bevelEnabled:!0,bevelSize:i,bevelThickness:i,bevelSegments:5})}var v3=`M12 1.500C15.500 3.500 19 4 22 3.500V14C22 19 17 21.500 12 23C7 21.500 2 19 2 14V3.500C5 4 8.500 3.500 12 1.500Z`,y3=`M12 1L14.82 8.12L22.46 8.6L16.57 13.48L18.47 20.9L12 16.8L5.53 20.9L7.43 13.48L1.54 8.6L9.18 8.12z`;function b3(e,t=0){let n=new H,r=e/2.7;return n.position.set((2.7+t)*Math.sin(r),0,(2.7+t)*Math.cos(r)-2.7),n.rotation.y=r,n}function x3(){let e=new H;return e.position.z=.06,e}var S3={leather:function(e){e(g3(),`hide`);let t=new au(.0085,.036,3,6);for(let n of[-1,1])for(let r=-1.9;r<1.94;r+=.075)e(t,`thread`,[0,n*(h3(r)-.055),0],b3(r,.028)).rotation.z=Math.PI/2},plates:function(e){for(let t of[-1,1]){let n=b3(t*1.08,.03);e(e3(v3,{scale:.034,depth:.05,bevel:.02}).center(),`gold`,[0,0,.02],n),e(e3(v3,{scale:.026,depth:.03,bevel:.01}).center(),`deep`,[0,0,.05],n),e(e3(y3,{scale:.0155,depth:.05,bevel:.014}).center(),`gold`,[0,.01,.085],n);let r=b3(t*1.6,.02);e(n3(.24,.5,.07,.07,.025),`gold`,[0,0,.02],r),e(new tp(.062,0),`gem`,[0,0,.07],r).scale.z=.7;for(let t of[-.17,.17])e(new sp(.022,12,8),`deep`,[0,t,.06],r)}let t=x3();e(_3(.74,.05,20,.06,.03),`gold`,[0,0,0],t),e(_3(.63,0,1,.02,.012),`deep`,[0,0,.08],t),e(new cp(.635,.026,12,96),`gold`,[0,0,.115],t);let n=e(e3(y3,{scale:.017,depth:.07,bevel:.02}).center(),`gold`,[0,.72,.13],t);n.rotation.x=-.15,e(new tp(.075,0),`gem`,[0,-.69,.12],t).scale.z=.7},laurels:function(e){let t=x3(),n=new sp(.0195,12,8);for(let r=0;r<44;r++){let i=r/44*Math.PI*2;e(n,`gold`,[Math.cos(i)*.683,Math.sin(i)*.683,.095],t)}let r=new sp(1,14,10);for(let n of[-1,1])for(let i=0;i<9;i++){let a=-Math.PI/2+n*(.32+i*.262);for(let i of[-1,1]){let o=e(r,`gold`,[Math.cos(a)*(.53+i*.034),Math.sin(a)*(.53+i*.034),.125],t);o.scale.set(.066,.023,.02),o.rotation.z=a+n*(Math.PI/2-i*.5)}}}},C3=e=>Object.entries(S3).map(([t,n])=>()=>r4(t,e,n));async function w3(e){let t=new uc;for(let n of C3({gold:t,deep:t,hide:t,thread:t,gem:t}))await e(),n();await e()}function T3({holder:e,rivals:t},n){let r=e?.color??`#6d6878`,i=new xp(e?{color:`#ffc95c`,metalness:1,roughness:.27,envMap:n,envMapIntensity:1.5}:{color:`#8d889c`,metalness:.9,roughness:.45,envMap:n}),a=new xp(e?{color:`#c9801c`,metalness:1,roughness:.4,envMap:n,envMapIntensity:1.1}:{color:`#4b4759`,metalness:.9,roughness:.55,envMap:n}),o=f3.leather(s4(r,`#0c0a14`,e?.42:.72),{bumpScale:1.2}),s=f3.cloth(s4(r,`#fff1c8`,.6)),c=new xp({color:r,roughness:.08,clearcoat:1,emissive:new U(r),emissiveIntensity:e?.5:.05,flatShading:!0}),l=new H().add(...C3({gold:i,deep:a,hide:o,thread:s,gem:c}).map(e=>e()));l.traverse(e=>{e instanceof W&&(e.castShadow=e.receiveShadow=!0)});let u=x3();l.add(u);let d=(e,t,n=0,r=0,i=0)=>{let a=new W(e,t);return a.position.set(n,r,i),a.castShadow=a.receiveShadow=!0,u.add(a),a},f=(e,t,n)=>{let{tile:r,ink:a}=p4(e);d(T2(`rim${n}`,()=>i3(n*1.12,n*1.12,.12,6,4.6)),i,t,0,.1),d(T2(`seat${n}`,()=>i3(n,n,.16,7,4.6)),f3.print(r,{clearcoat:.8,clearcoatRoughness:.2}),t,0,.13),e.logo?m4(e).forEach(([e,r],i)=>{d(t3(r,n*.64),f3.print(e,{clearcoat:.8,clearcoatRoughness:.2,...d3(i)}),t,0,.2125).castShadow=!1}):p(f4(e.name),a,t,.2125,n)};function p(e,t,n,r,i){let a=h4(256,256,n=>{n.fillStyle=t,n.font=`900 150px "Saira Variable", Saira, sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e,128,138)});d(new rp(i,i),new uc({map:a,transparent:!0,side:2}),n,0,r).castShadow=!1}return e?f(e,0,.66):t.length===2?t.forEach((e,t)=>f(e,t?.235:-.235,.4)):(d(T2(`nobody`,()=>i3(.66,.66,.14,7,4.6)),o,0,0,.12),p(`?`,`#c9c3d6`,0,.2,.6)),l}var E3=.62,e6=.4,t6=1.2;function n6(){let e=new H,t=new W(new su(.02,.024,t6,12),f3.rubber(`#b99a6b`));t.position.y=.65;let n=new W(new rp(E3,e6,14,4).translate(E3/2,0,0),f3.cloth(`#f3efe6`,{side:2}));n.position.y=1.02,e.add(t,n);for(let e of[t,n])e.castShadow=e.receiveShadow=!0;e.visible=!1;let r=!1,i=0;return{root:e,raise(e){r=e},tick(t,a){if(i=r?Math.min(1,i+a*4):0,e.visible=i>0,!i)return;e.scale.setScalar(i*(1+.25*Math.sin(i*Math.PI)));let o=n.geometry.attributes.position;for(let e=0;e<o.count;e++){let n=o.getX(e)/E3;o.setZ(e,.075*n*Math.sin(n*6.5-t*7))}o.needsUpdate=!0,n.geometry.computeVertexNormals()}}}var r6=new V(0,-7,0);function i6(e,t){let{cols:n=5,rows:r=9,flare:i=1.4,length:a,pins:o}=t,s=(t.wind??new V).clone();s.x*=Math.sign(e.scale.x);let c=n*r,l=Array.from({length:c},()=>new V),u=l.map(e=>e.clone()),d=o[0].distanceTo(o[1]),f=new Ts,p=new Float32Array(c*3);f.setAttribute(`position`,new cs(p,3));let m=[];for(let e=0;e<r-1;e++)for(let t=0;t<n-1;t++){let r=e*n+t;m.push(r,r+n,r+1,r+1,r+n,r+n+1)}f.setIndex(m);let h=new W(f,f3.cloth(t.color,{side:2}));h.castShadow=!0,h.frustumCulled=!1;let g=new V,_=new V,v=new V,y=Math.random()*9;function b(){g.copy(o[0]).applyMatrix4(e.matrixWorld),_.copy(o[1]).applyMatrix4(e.matrixWorld);for(let e=0;e<n;e++)l[e].lerpVectors(g,_,e/(n-1))}function x(){b();for(let e=n;e<c;e++)l[e].copy(l[e%n]),l[e].y=Math.max(.03,l[e].y-Math.floor(e/n)*(a/(r-1))),l[e].addScaledVector(s,.1*Math.floor(e/n)/r);l.forEach((e,t)=>u[t].copy(e)),C()}function S(e,t,r){let i=l[e],a=l[t];v.subVectors(a,i);let o=v.length()||1e-4;v.multiplyScalar((o-r)/o/2),e>=n?i.add(v):a.sub(v),t>=n&&a.sub(v)}function C(){l.forEach((e,t)=>e.toArray(p,t*3)),f.attributes.position.needsUpdate=!0,f.computeVertexNormals()}return{mesh:h,step:function(e){if(!e)return;y+=e;let t=Math.min(e,.034);if(b(),l[0].distanceTo(u[0])>2.5)return x();for(let e=0;e<n;e++)u[e].copy(l[e]);let o=.6+.4*Math.sin(y*2.1)+.3*Math.sin(y*5.3);for(let e=n;e<c;e++){let n=l[e],r=u[e];v.subVectors(n,r).multiplyScalar(.965),r.copy(n),n.add(v).addScaledVector(r6,t*t).addScaledVector(s,o*t*t),n.z+=Math.sin(y*6+e)*.4*t*t}for(let e=0;e<5;e++)for(let e=0;e<r;e++)for(let t=0;t<n;t++){let o=e*n+t;e&&S(o-n,o,a/(r-1)),e&&t&&S(o-1,o,d/(n-1)*(1+(i-1)*(e/r)))}for(let e=n;e<c;e++)l[e].y<.03&&(l[e].y=.03);C()},drape:x}}var a6=.62,o6={horn:({points:e=[],thick:t=10})=>r3(e.map(([e,t])=>E4(e,t)),t/100),cone:({wide:e=20,tall:t=40})=>new cu(e/200,t/100,18),ball:function({wide:e=50,tall:t=50,deep:n=e,folds:r=0}){let i=new sp(.5,r?r*20:48,r?72:24),a=i.attributes.position,o=new V,s=new Float32Array(a.count*3).fill(1);for(let i=0;i<a.count;i++){if(o.fromBufferAttribute(a,i),r){let e=o.y*2,t=Math.min(1,Math.max(0,(e-.1)/.75)),n=t*t*(3-2*t),a=Math.abs(Math.sin(Math.atan2(o.z,o.x)*r/2+n*2.4))**.55,c=1-.24*n*(1-a);o.x*=c,o.z*=c,o.y=(e<0?e*.62:e*(1-.1*n*(1-a))+.2*Math.max(0,(e-.93)/.07))/2,s.fill(1-.5*n*(1-a)**1.4,i*3,i*3+3),s[i*3+2]*=1-.25*n*(1-a)}a.setXYZ(i,o.x*e/100,o.y*t/100,o.z*n/100)}return i.setAttribute(`color`,new cs(s,3)),i.computeVertexNormals(),i},band:({tall:e=15,out:t=3.5})=>n3(1.2+t/50,e/100,e/222,a6+t/50,e/250),bar:({wide:e=40,tall:t=5})=>n3(e/100,t/100,t/210,.03,.01),tank:({wide:e=30,tall:t=80})=>new au(e/200,Math.max(.01,(t-e)/100),6,18),panel:({path:e=``,size:t=1,at:[n,r]=[100,80]})=>e3(e,{scale:t/100,depth:.05,bevel:.012}).translate(-n*t/100,r*t/100,0)},s6={flap:(e,t)=>{e.rotation.y=.35+Math.sin(t*3.2)*.32},slide:(e,t)=>{e.position.x+=Math.sin(t*1.7)*.08},burn:(e,t,n)=>{e.scale.y=1+.35*Math.sin(t*31+n*2)}};function c6(e=[],t,n){let r=new H,i=[],a=[],o={own:e=>f3.vinyl(e),dough:e=>f3.cloth(s4(e,`#8a5a24`,.14),{vertexColors:!0,sheen:.2}),dark:e=>f3.vinyl(s4(e,`#000000`,.55)),glow:e=>{let t=new uc({color:e});return t.color.multiplyScalar(2.1),t}},s=new Map;for(let c of e){let e=c.color??t,l=(c.out??0)/100,u=c.side===`back`?-.31-l:c.side===`front`?a6/2+l:c.part===`band`?0:l;if(c.part===`cloth`){let t=c.pins.map(([e,t])=>E4(e,t,u)),r=t[0].distanceTo(t[1])>.5;i.push(i6(n,{pins:t,length:c.long/100,color:e,cols:r?9:4,rows:r?11:9,flare:c.flare,wind:new V(...c.wind??[0,0,0])}));continue}let d=c.folds?`dough`:c.paint??`own`,f=`${d}${e}`;s.has(f)||s.set(f,(o[d]??o.own)(e));let p=o6[c.part]?.(c);if(p)for(let e of c.pair?[1,-1]:[1]){let t=new H;t.scale.x=e;let n=new H;c.part!==`horn`&&n.position.copy(E4(c.at[0],c.at[1],u)),n.rotation.z=-(c.lean??0)*Math.PI/180,n.add(new W(p,s.get(f))),t.add(n),r.add(t);let i=s6[c.move??``];i&&a.push({hinge:n,home:n.position.clone(),act:i})}}return{root:r,cloths:i,tick(e){a.forEach(({hinge:t,home:n,act:r},i)=>{t.position.copy(n),r(t,e,i)})}}}var l6={build:{glove:1.5,boot:1.28,limb:1.36,squat:.17},shade:{step:.3,soft:.3,real:.6,room:1,bleed:.3,grain:1,hatch:0},rim:{wide:.5,much:1.5,white:.5},shine:{much:.5,hard:!1},line:{wide:0,inner:.6,color:`#120a18`,own:.4,rough:0},back:{blur:.95,haze:.07,line:0},picture:{film:.7,glow:.9,color:1.14,contrast:1.08,grain:.008,edge:.3,touch:.8},impact:{paper:`#ffffff`,ink:`#14101f`}},u6=e=>e.toFixed(4),{shade:d6,rim:f6,shine:p6}=l6,m6={uKey:{value:new V(0,1,1)},uGain:{value:1},uLeft:{value:new U(`#f0a`)},uRight:{value:new U(`#0cf`)},uHaze:{value:new U(`#889`)}},h6={leather:`float high(vec3 p){ return vn(p*34.)*.65+vn(p*78.)*.35; }`,cloth:`float high(vec3 p){ vec3 a=abs(gN); vec2 q=a.z>a.x&&a.z>a.y?p.xy:a.x>a.y?p.zy:p.xz; q*=150.; return .5+.25*sin(q.x+q.y)+.25*sin(q.x-q.y)*sin(q.y*.5); }`,felt:`float high(vec3 p){ return vn(p*vec3(120.,120.,60.))*.6+vn(p*30.)*.4; }`},g6={leather:.0045,cloth:.0016,felt:.0016};function _6({shine:e=1,grain:t,haze:n=0,floor:r=!1,rim:i=1,before:a,...o}){let s=new Sp(o),c=t&&d6.grain?t:void 0;return s.onBeforeCompile=(t,o)=>{a?.call(s,t,o),Object.assign(t.uniforms,m6),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vObj,vObjN;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vObj=position; vObjN=normal;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
        #define DPR ${u6(Math.min(typeof window>`u`?1:window.devicePixelRatio||1,2))}
        varying vec3 vObj,vObjN; uniform vec3 uKey,uLeft,uRight,uHaze; uniform float uGain;
        ${c?`vec3 gN; float vh(vec3 p){ p=fract(p*.3183+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
        float vn(vec3 p){ vec3 i=floor(p),k=fract(p); k=k*k*(3.-2.*k);
          return mix(mix(mix(vh(i),vh(i+vec3(1,0,0)),k.x),mix(vh(i+vec3(0,1,0)),vh(i+vec3(1,1,0)),k.x),k.y),mix(mix(vh(i+vec3(0,0,1)),vh(i+vec3(1,0,1)),k.x),mix(vh(i+vec3(0,1,1)),vh(i+vec3(1,1,1)),k.x),k.y),k.z); }
        ${h6[c]}`:``}`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        float bump=.5; vec3 smooth_=normal;
        ${c?`gN=normalize(vObjN); bump=high(vObj); vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition); vec3 r1=cross(sy,normal),r2=cross(normal,sx); float det=dot(sx,r1);
        vec2 slope=vec2(dFdx(bump),dFdy(bump))*${u6(g6[c]*d6.grain)}; vec3 push=sign(det)*(slope.x*r1+slope.y*r2); normal=normalize(abs(det)*normal-push);`:``}`).replace(`#include <lights_lambert_fragment>`,`#include <lights_lambert_fragment>
material.diffuseColor=vec3(1.);`).replace(`#include <opaque_fragment>`,`
        vec3 beam=reflectedLight.directDiffuse*${n?`3.14`:`uGain`}; float e=max(beam.r,max(beam.g,beam.b)); vec3 hue=beam/max(e,.0001);
        vec3 room=reflectedLight.indirectDiffuse*${u6(r||n?1:d6.room)};
        vec3 base=diffuseColor.rgb*(1.+(bump-.5)*${u6(.22*d6.grain)}); vec3 eye=normalize(vViewPosition); vec3 key=normalize((viewMatrix*vec4(uKey,0.)).xyz);
        ${r?`float lit=min(e,1.6); float band=0.;`:`float cut=smoothstep(${u6(d6.step-d6.soft)},${u6(d6.step+d6.soft)},e); float lit=mix(cut,min(e,1.)*(.35+.65*cut),${u6(d6.real)})+max(e-1.,0.)*.35;
        float band=cut*(1.-cut)*4.;`}
        ${d6.hatch&&!r&&!n?`vec2 hp=vec2(gl_FragCoord.x+gl_FragCoord.y,0.)*.7071/DPR; float hl=abs(fract(hp.x/5.2)-.5)*2.; float hd=smoothstep(0.,.6,1.-e/${u6((d6.step+d6.soft)*1.6)}); base*=1.-smoothstep(1.-hd*.7+.1,1.-hd*.7-.1,1.-hl)*${u6(d6.hatch*.6)};`:``}
        vec3 out_=base*(room+mix(vec3(1.),hue,.8)*lit*1.5)+base*base*band*hue*${u6(d6.bleed)};
        ${i&&!r?`float turn_=1.-max(dot(smooth_,eye),0.); float ed=smoothstep(${u6(1-f6.wide)},1.,turn_); ${d6.real<.3?`ed=smoothstep(.12,.16,ed);`:`ed*=ed*(3.-2.*ed)*.6+.4;`}
        float sL=smoothstep(.1,.75,dot(smooth_,vec3(-.86,.42,-.2))), sR=smoothstep(.1,.75,dot(smooth_,vec3(.86,.42,-.2)));
        out_+=mix(base,vec3(1.),${u6(f6.white)})*(uLeft*sL+uRight*sR)*ed*${u6(f6.much*i)};`:``}
        ${e&&p6.much?`float sp=max(dot(normal,normalize(key+eye)),0.); out_+=hue*min(e,1.)*${p6.hard?`smoothstep(.952,.962,sp)*${u6(e*p6.much)}`:`(pow(sp,9.)*.12+pow(sp,42.)*.3)*${u6(e*p6.much)}`};`:``}
        ${n?`out_=mix(out_,uHaze,${u6(n)});`:``}
        outgoingLight=out_+totalEmissiveRadiance;
        #include <opaque_fragment>`)},s.customProgramCacheKey=()=>`cel:${e}:${t}:${n}:${r}:${i}:${+!!a}:${o.name??``}`,s}function v6(e,t,n){return e.traverse(e=>{e instanceof W&&Object.assign(e.userData,n===void 0?{line:t}:{line:t,group:n})}),e}var y6=0,b6=()=>++y6,x6=0,S6=(e,t)=>r4(`glove${t}`,e,e=>{e(s3(e=>{let t=(e.y+1)/2,n=.115+.06*Math.sin(Math.min(1,t*1.15)*Math.PI*.62);e.x*=n,e.z*=e.z>0?n*.98:n*.76,e.y=e.y*.17+.17,e.z+=.022*t}),`leather`);let n=e(new au(.052,.12,8,18),`leather`,[t*.135,.135,.055]);n.rotation.z=t*.3,n.rotation.x=.16;let r=e(new cp(.148,.006,8,40),`dark`,[0,.18,.02],void 0,x6);r.scale.set(1.08,1.08,1),r.rotation.y=Math.PI/2,e(a3([[.07,-.075],[.104,-.07],[.11,-.03],[.1,.03],[.108,.05],[.09,.07]]),`pale`),e(new cp(.108,.013,10,32),`dark`,[0,-.024,0],void 0,x6).rotation.x=Math.PI/2,e(new cp(.1,.01,10,32),`dark`,[0,.052,0],void 0,x6).rotation.x=Math.PI/2}),C6=e=>r4(`boot`,e,e=>{e(s3(e=>{let t=(e.x+1)/2,n=t*t*(3-2*t);e.z*=.082+.018*n,e.y=e.y>0?e.y*(.15-.055*n):e.y*.03,e.x=e.x*.178+.052,e.y+=-.085}),`leather`),e(a3([[.07,-.08],[.088,-.05],[.086,.02],[.094,.06],[.088,.085],[.07,.085]]),`leather`),e(new cp(.086,.017,10,30),`dark`,[0,.074,0],void 0,x6).rotation.x=Math.PI/2;let t=(e,t,n)=>s3(r=>{let i=Math.max(-1,Math.min(1,r.y*3.2)),a=Math.hypot(r.x,r.z)||1,o=Math.min(1,a*1.25)/a,s=(r.x*o+1)/2;r.set(r.x*o*(.186+e)+.054,t+i*n,r.z*o*(.09+.018*s+e))},40);e(t(.006,-.10600000000000001,.024),`pale`),e(t(.01,-.1,.006),`dark`,void 0,void 0,x6);for(let t=0;t<4;t++)e(new au(.0085,.066-t*.004,4,8),`pale`,[.143-t*.026,-.008+t*.021,0],void 0,x6).rotation.x=Math.PI/2;e(new su(.012,.012,.05,10),`dark`,[-.092,.05,0],void 0,x6).rotation.z=.1}),w6=.07,T6=6,E6=(e,t,n,r)=>(Math.abs(e.x/t)**T6+Math.abs(e.y/n)**T6+Math.abs(e.z/r)**T6)**(1/T6);function eb(e,t,{at:n,half:r}){let i=e.clone().sub(n),[a,o,s]=[r.x+t,r.y+t,r.z+t],c=E6(i,a,o,s);if(c>=1)return e.clone();i.z+=(1-c)*s*1.6;let l=E6(i,a,o,s);return l<1&&i.multiplyScalar(1/Math.max(l,.05)),i.add(n)}function tb(e,t,n){let r=new br;return function(){e.forEach(({upper:e,lower:i,fist:a},o)=>{let{middle:s,r:c}=t[o],l=s.clone().multiply(a.scale).applyQuaternion(a.quaternion).add(a.position),u=e.position,d=i.position.clone().applyQuaternion(e.quaternion),f=l.clone().applyQuaternion(i.quaternion).applyQuaternion(e.quaternion).add(d),[p,m]=[d.length(),l.length()],h=eb(f.clone().add(u),c*a.scale.x,n).sub(u),g=eb(d.clone().add(u),w6,n).sub(u);if(h.distanceTo(f)<1e-4&&g.distanceTo(d)<1e-4)return;let _=h.clone().normalize(),v=Math.max(Math.abs(p-m)+.001,Math.min(h.length(),p+m-.001)),y=(p**2-m**2+v**2)/(2*v),b=g.addScaledVector(_,-g.dot(_));b.lengthSq()<1e-6&&b.set(0,0,1).addScaledVector(_,-_.z);let x=_.clone().multiplyScalar(y).addScaledVector(b.normalize(),Math.sqrt(Math.max(0,p**2-y**2)));e.quaternion.premultiply(r.setFromUnitVectors(d.normalize(),x.clone().normalize()));let S=_.multiplyScalar(v).sub(x).applyQuaternion(e.quaternion.clone().invert()).normalize();i.quaternion.premultiply(r.setFromUnitVectors(l.applyQuaternion(i.quaternion).normalize(),S))})}}var nb=-.13,rb=new V(0,1,0),ib=new V(0,0,1),ab=new br,ob=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},sb=e=>Math.abs((e%360+540)%360-180),cb=Array.from({length:90},(e,t)=>{let n=1-(t+.5)/45,r=Math.sqrt(1-n*n);return new V(Math.cos(t*2.39996)*r,n,Math.sin(t*2.39996)*r)}),lb=new Map;function ub(e){let{pack:t}=e.userData,n=t&&lb.get(t);if(n)return n;e.updateWorldMatrix(!0,!0);let r=e.matrixWorld.clone().invert(),i=[];e.traverse(e=>{if(!(e instanceof W))return;let t=e.geometry.getAttribute(`position`),[n,a,o,,s,c,l,,u,d,f,,p,m,h]=r.clone().multiply(e.matrixWorld).elements,g=new Float64Array(t.count*3);for(let e=0;e<t.count;e++){let[r,i,_]=[t.getX(e),t.getY(e),t.getZ(e)];g[e*3]=n*r+s*i+u*_+p,g[e*3+1]=a*r+c*i+d*_+m,g[e*3+2]=o*r+l*i+f*_+h}i.push(g)});let a=new Map;if(i.length)for(let{x:e,y:t,z:n}of cb){let[r,o,s]=[0,-1/0,i[0]];for(let a of i)for(let i=0;i<a.length;i+=3){let c=a[i]*e+a[i+1]*t+a[i+2]*n;c>o&&(o=c,r=i,s=a)}a.set(`${i.indexOf(s)} ${r}`,new V().fromArray(s,r))}let o=[...a.values()];return t&&lb.set(t,o),o}function db(e,t,n,r,i,a,o,s){let c=()=>a.map(({upper:e,lower:t,boot:n})=>({hip:e.position.clone(),one:t.position.length(),two:n.position.length(),thigh:t.position.clone().normalize(),shin:n.position.clone().normalize(),knee:t.position.clone(),ankle:n.position.clone()})),l=c(),u=ub(i),d=a.map(({boot:e})=>ub(e)),f=o.map(({fist:e})=>ub(e)),p=tb(o,f.map(e=>{let t=e.reduce((e,t)=>e.add(t),new V).divideScalar(e.length);return{middle:t,r:e.reduce((e,n)=>e+n.distanceTo(t),0)/e.length}}),s),[m,h,g]=[new gi,new gi,new gi],_=new V,v=e.position.y,y=(l[0].hip.y+l[1].hip.y)/2;function b(r,i){for(let r of[e,t,n,i])r.updateMatrix();return r.copy(e.matrix).multiply(t.matrix).multiply(n.matrix).multiply(i.matrix)}return function({lean:s,rot:x,high:S,way:C,facing:w}){let T=c(),E=l[0].knee.y+l[0].ankle.y-T[0].knee.y-T[0].ankle.y,D=(T[0].one+T[0].two)/(l[0].one+l[0].two),O=S<0?1-ob(.5,.8,-S):1-ob(0,.1,S),k=(1-ob(66,86,Math.abs(s)))*(1-ob(28,58,sb(x))),A=-e.rotation.z-t.rotation.z;e.position.y=v+E+y*(1-Math.cos(A))*O*k;let j=e.position.y,M=Math.sign(A)*Math.max(0,Math.abs(Math.sin(A))-.2)*y*.8;for(let{boot:e}of a)e.quaternion.identity();let N=e.scale;b(m,r);let P=0,F=a.map(({upper:e,lower:t},n)=>{let r=T[n],i=r.ankle.clone().applyQuaternion(t.quaternion).add(r.knee).applyQuaternion(e.quaternion).add(r.hip),a=r.knee.clone().add(r.ankle).add(r.hip);return{foot:i,flat:a.y,up:Math.max(0,i.y-a.y)}}),ee=Math.min(...F.map(e=>e.up)),te=F.map(({foot:e,flat:t,up:n},r)=>{let i=T[r],a=n-ee*O,o=O*k*(1-ob(.12*D,.27*D,n));if(e.y=t+E+a,e.x*=C,e.applyAxisAngle(rb,w).multiply(N),e.y-=Math.min(0,S),e.x+=M,!o)return{hold:o,foot:e};let s=i.hip.clone().applyMatrix4(m),c=(i.one+i.two)*N.y*.998,[l,u]=[e.x-s.x,e.z-s.z],d=Math.hypot(l,u),f=c*(.94-.5*ob(.12,.5,Math.abs(Math.sin(A))));return d>f&&(e.x=s.x+l/d*f,e.z=s.z+u/d*f),P=Math.max(P,o*(s.y-e.y-Math.sqrt(c**2-Math.min(d,f)**2))),{hold:o,foot:e}});b(g,i);for(let e of u)P=Math.min(P,Math.max(0,_.copy(e).applyMatrix4(g).y+S));e.position.y=j-P,b(m,r),h.copy(m).invert(),te.forEach(({hold:e,foot:t},r)=>{if(!e)return;let{upper:i,lower:o,boot:s}=a[r],c=T[r],l=t.applyMatrix4(h).sub(c.hip),u=Math.min(l.length(),c.one+c.two-1e-4);l.normalize();let d=(c.one**2-c.two**2+u**2)/(2*u),f=Math.sqrt(Math.max(0,c.one**2-d**2)),p=new V(1,0,.12).addScaledVector(l,-l.x-.12*l.z).normalize(),m=l.clone().multiplyScalar(d).addScaledVector(p,f),g=new br().setFromUnitVectors(c.thigh,m.clone().normalize()),_=l.multiplyScalar(u).sub(m).applyQuaternion(g.clone().invert()).normalize();i.quaternion.slerp(g,e),o.quaternion.slerp(new br().setFromUnitVectors(c.shin,_),e);let v=new br().setFromAxisAngle(rb,-n.rotation.y).multiply(new br().setFromAxisAngle(ib,A)).multiply(new br().setFromAxisAngle(rb,w));C<0&&v.set(v.x,-v.y,-v.z,v.w),s.quaternion.slerpQuaternions(ab,i.quaternion.clone().multiply(o.quaternion).invert().multiply(v),e)});let ne=1/0;for(let{upper:e,lower:t,boot:n}of a){for(let r of[e,t,n])r.updateMatrix();g.copy(m).multiply(e.matrix).multiply(t.matrix).multiply(n.matrix);for(let e of d[a.findIndex(e=>e.boot===n)])ne=Math.min(ne,_.copy(e).applyMatrix4(g).y)}let re=Math.max(...te.map(e=>e.hold)),ie=1/0;p(),o.forEach(({upper:e,lower:t,fist:n},r)=>{let i=0;for(let a=0;a<14;a++){for(let r of[e,t,n])r.updateMatrix();g.copy(m).multiply(e.matrix).multiply(t.matrix).multiply(n.matrix);let a=Math.min(...f[r].map(e=>_.copy(e).applyMatrix4(g).y));if(i=a,a+S>=0||re<.5)break;t.rotation.z+=r?.12:-.12}ie=Math.min(ie,i)}),b(g,i);for(let e of u)ne=Math.min(ne,_.copy(e).applyMatrix4(g).y);ne+=Math.min(0,ie-ne)*(1-re)+S;let ae=O*(1-re);return e.position.y-=ne<0?ne*(S<0?O:1):ne*ae,ne}}var fb=new V(0,1,0),{build:pb}=l6,mb=Math.PI/180,hb=.42,gb=e=>u4(e)[0]<.62?s4(e,`#ffffff`,.3):e,_b=()=>T2(`box`,()=>i3(1.24,1.22,a6,7,4.6));async function vb(e){let t=f3.leather(`#fff`),n={leather:t,dark:t,pale:t};for(let t of[()=>S6(n,1),()=>S6(n,-1),()=>C6(n),_b])await e(),t();await e()}function yb(e,t,n,r,i){let a=t?-1:1,o=p4(n),s=gb(r),c={tile:f3.print(o.tile),limb:f3.cloth(s),glove:f3.leather(s4(s,`#ffffff`,.72)),cuff:f3.rubber(s4(s,`#000000`,.45)),sole:f3.rubber(`#fbf6ee`)},[l,u,d,f,p,m]=Array.from({length:6},()=>new H);l.add(u),u.add(d),d.position.y=.91,d.add(f),f.position.y=-.91,f.add(p,m),p.scale.x=m.scale.x=a,e.add(l);let h=(e,t,n,r)=>{let i=new W(t,n);return r&&i.position.copy(r),e.add(i),i},g=new H;g.scale.x=a,m.add(g),m.position.y=-pb.squat;let _=E4(100,80,a6/2+.004);h(g,_b(),c.tile,E4(100,80));let v=[],y=m4(n).map(([e],t)=>f3.print(e,d3(t)));if(n.logo)m4(n).forEach(([,e],t)=>v.push(h(g,t3(e,.78),y[t],_)));else{let e=h4(256,256,e=>{e.fillStyle=o.ink,e.font=`800 112px "Saira Variable", Saira, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(f4(n.name),128,134)});v.push(h(g,new rp(1.1,1.1),new uc({map:e,transparent:!0}),_))}let b=c6(n.skin.wears,n.skin.color??r,m);m.add(b.root);for(let t of b.cloths)e.add(t.mesh);let x=new Map,S={},C=(e,t,n,r)=>{let i=t.clone().sub(e);return o3(i.length(),n,r).applyQuaternion(new br().setFromUnitVectors(fb,i.normalize()))},w=(e,t,n,r,i,a)=>{let[o,s]=[new H,new H];a*=pb.limb,o.position.copy(n),s.position.copy(r).sub(n),o.add(s),p.add(o);let l=h(o,T2(e,()=>C(n,r,a*1.12,a*.86)),c.limb),u=h(s,T2(t,()=>t4([C(r,i,a*.92,a*.8),new sp(a*1.02,22,16)])),c.limb);v6(o,1,b6()),S[e]=o,S[t]=s;let d=i.clone().sub(r),f=[[l,s.position.clone().normalize(),s.position.length(),a*.86],[u,d.clone().normalize(),d.length(),a*.8]],m=s.position.clone();return{l:s,end:d,stretch(e,t,n){if(!(x.get(t)===e||e===1&&!x.has(t))){x.set(t,e),s.position.copy(m).multiplyScalar(e),t.position.copy(n).addScaledVector(d,e-1);for(let[t,{x:n,y:r,z:i},a,o]of f){let s=(e-1)*a/(a+o);t.matrixAutoUpdate=!1,t.matrix.set(1+s*n*n,s*n*r,s*n*i,0,s*n*r,1+s*r*r,s*r*i,0,s*n*i,s*r*i,1+s*i*i,0,0,0,0,1),t.matrixWorldNeedsUpdate=!0}}}}},T=pb.squat*100,E=[],D={leather:c.glove,dark:c.cuff,pale:c.sole},O=[w(`ub`,`lb`,E4(47,90+T,-.06),E4(24,110+T,-.02),E4(12,86+T,.06),.068),w(`uf`,`lf`,E4(153,90+T,.06),E4(176,110+T,.14),E4(188,86+T,.16),.068)].map(({l:e,end:t,stretch:n},r)=>{let i=S6(D,r?-1:1);i.position.copy(t).multiplyScalar(.92),i.scale.setScalar(pb.glove),i.quaternion.setFromUnitVectors(fb,t.clone().normalize()),e.add(i);let a=i.position.clone();return E.push({by:r?`af`:`ab`,to:e=>n(e,i,a)}),i}),k=O.map((e,t)=>({upper:S[t?`uf`:`ub`],lower:S[t?`lf`:`lb`],fist:e})),A=n6();A.root.position.copy(O[1].position),A.root.quaternion.copy(O[1].quaternion),k[1].lower.add(A.root);let j=[w(`tb`,`sb`,E4(82,134+T,-.1),E4(75,159+T*.5,-.12),E4(70,179,-.12),.076),w(`tf`,`sf`,E4(118,134+T,.08),E4(127,158+T*.5,.12),E4(124,179,.12),.076)].map(({l:e,end:t,stretch:n},r)=>{let i=C6(D);i.position.copy(t),i.scale.setScalar(pb.boot),i.position.y-=E4(0,179).y+nb*pb.boot,e.add(i);let a=i.position.clone();return E.push({by:`leg`,to:e=>n(e,i,a)}),{upper:S[r?`tf`:`tb`],lower:e,boot:i}}),M=db(u,d,f,p,m,j,k,{at:E4(100,80+T),half:new V(.62,.61,a6/2)}),N=new W(new rp(1.9,.95),new uc({map:i,color:`#05030c`,transparent:!0,depthWrite:!1}));N.rotation.x=-Math.PI/2,N.renderOrder=2,e.add(N),l.traverse(e=>{e instanceof W&&(e.castShadow=e.receiveShadow=!0)});for(let e of v)e.castShadow=!1;let P=[...new Set([...Object.values(c),...y])],F=P.map(e=>e.color.clone()),ee=P.map(e=>e.emissive.clone()),te=0,ne=1,re=0,ie=0,ae=O.map(e=>e.scale.x);return{place(e){l.position.x+=e-te,te=e},pose(e,t){ne=t;let n=t=>e[t]??0;l.position.set(te+n(`x`)*ne*a,n(`y`)*.135,n(`x`)>.2?.05:0),u.rotation.z=-n(`lean`)*a*mb,u.scale.set(Math.max(.02,1+n(`sx`)),Math.max(.02,1+n(`sy`)),Math.max(.02,1+n(`sx`)*.7)),d.rotation.z=-n(`rot`)*a*mb;let r=Math.max(-.5,Math.min(.5,(n(`ub`)-n(`uf`))/260));f.rotation.y=(hb+r+n(`turn`)*mb)*a;for(let e of Object.keys(S))S[e].rotation.set(0,0,-n(e)*mb);for(let{by:e,to:t}of E)t(1+n(e));M({lean:n(`lean`),rot:n(`rot`),high:l.position.y,way:a,facing:(hb+n(`turn`)*mb)*a}),O[1].scale.setScalar(ae[1]*(1+n(`glove`)));let i=1-n(`fade`);l.visible=i>.02;for(let e of P)e.transparent=i<1,e.opacity=i;for(let e of b.cloths)e.mesh.visible=i>.5;n(`hue`)!==ie&&(ie=n(`hue`),P.forEach((e,t)=>e.color.copy(F[t]).offsetHSL(ie/360,0,0)))},surrender:A.raise,flash(e){re=Math.max(re,e)},tick(e,t){re=Math.max(0,re-t*7),P.forEach((e,t)=>e.emissive.setScalar(re*.55/e.emissiveIntensity).add(ee[t])),b.tick(e),A.tick(e,t);let n=Math.max(0,l.position.y);N.position.set(l.position.x,.012,l.position.z),N.scale.setScalar(1+n*.22),N.material.opacity=l.visible?.72/(1+n*1.6):0,l.updateMatrixWorld();for(let e of b.cloths)e.step(t)},settle(){l.updateMatrixWorld();for(let e of b.cloths)e.drape()},chest:e=>e.set(l.position.x,l.position.y+u.position.y+1.05-pb.squat,.3),color:new U(s),boots:j.map(e=>e.boot),limbs:[...O,...j.map(e=>e.boot)],parts:[m,...j.map(e=>e.boot),...O],drop(){let e=[N,...b.cloths.map(e=>e.mesh)];l.traverse(t=>{t instanceof W&&e.push(t)});for(let t of e)t.removeFromParent(),E2(t.geometry),t.material.map?.dispose(),t.material.dispose();l.removeFromParent()}}}var bb=8,xb=0,Sb=[],Cb=new MessageChannel;Cb.port1.onmessage=()=>{xb=performance.now(),Sb.shift()?.(),Sb.length&&Cb.port2.postMessage(0)};function wb(){if(!(performance.now()-xb<bb))return new Promise(e=>{Sb.push(e)===1&&Cb.port2.postMessage(0)})}var Tb=e=>new Promise(t=>{setTimeout(t,e)});function Eb(e,t){let n=new Map,r=null;async function i(){try{for(await Tb(0);n.size;){for(let[e,t]of n)n.delete(e),await t(),await wb();await e()}}catch(e){n.clear(),t(e)}r=null}return{add(e,t){n.set(e,t),r??=i()},idle:()=>r??Promise.resolve(),clear:()=>n.clear()}}async function e8(e,t,n,r){await r(t,t);let i=e.fromScene(t,n);return t.traverse(e=>{e instanceof W&&(e.geometry.dispose(),e.material.dispose())}),i}function t8(e,t,n){let r=new eo,i=new W(new iu(24,14,24),new vp({side:1,uniforms:{top:{value:new U(t.sky).lerp(new U(`#fff`),.45).multiplyScalar(.6)},low:{value:new U(t.ground).multiplyScalar(.3)}},vertexShader:`varying float h; void main(){ h=position.y/7.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying float h; uniform vec3 top,low; void main(){ gl_FragColor=vec4(mix(mix(low,vec3(.012,.01,.024),smoothstep(-1.,-.1,h)),top,smoothstep(-.1,1.,h)),1.); }`}));r.add(i);let[a,o,s]=t.key.at,c=[[t.key.color,6,[a*1.1,o,s*.8],5,2.6],[t.edges[0],7,[-8,2,-1],1.6,7],[t.edges[1],7,[8,2,-1],1.6,7]];for(let[e,t,n,i,a]of c){let o=new W(new rp(i,a),new uc({color:new U(e).multiplyScalar(t),side:2}));o.position.set(...n),o.lookAt(0,0,0),r.add(o)}return e8(e,r,.02,n)}function n8(e,t){let n=new eo;n.add(new W(new iu(24,14,24),new uc({color:new U(`#5a3d2a`).multiplyScalar(.7),side:1})));for(let[e,t,r,i,a]of[[`#fff6e4`,5,[0,6,5],9,2.6],[`#ffe2b0`,3,[0,-5,6],10,1.6],[`#ffffff`,5,[-7,1,4],1.4,6],[`#ffd9c0`,4,[7,2,4],1.4,6],[`#fff0d0`,1.6,[0,.6,9],5,2]]){let o=new W(new rp(i,a),new uc({color:new U(e).multiplyScalar(t),side:2}));o.position.set(...r),o.lookAt(0,0,0),n.add(o)}return e8(e,n,.015,t)}var r8={left:-1.75,right:1.75,bottom:-.2,top:2.85},i8={left:-1.98,right:1.98,bottom:-.86,top:.96};function a8(e){let t=new rp,n=new fl(t,e,1);return n.setColorAt(0,new U),[new W(t,e),new fl(t,e,1),n]}var o8=()=>a8(new Cp({side:1}));function s8(e,t,n){let r=new pi(1,1),i=new WeakMap;return async function(a,o,{last:s=!1,faded:c=!1,tell:l}={}){let u=[],d=new Set;a.traverse(e=>{for(let t of[e.material??[]].flat()){let n=`${o.id} ${s} ${c||t.transparent} ${`map`in t&&!!t.map} ${e instanceof fl?!!e.instanceColor:``}`,r=i.get(t)??new Set;if(!r.has(n)){i.set(t,r.add(n)),u.push(e);for(let e of Object.values(t))e instanceof ui&&!e.isRenderTargetTexture&&d.add(e)}}});for(let[i,a]of u.entries()){await n();let d=e.getRenderTarget();e.setRenderTarget(s?null:r);let f=[a.material].flat().filter(e=>c&&!e.transparent);for(let e of f)e.transparent=!0;e.compile(a,t,o);for(let e of f)e.transparent=!1;f.length&&e.compile(a,t,o),e.setRenderTarget(d),l?.(.6*(i+1)/u.length)}for(let t of d)await n(),e.initTexture(t);for(let t of[...e.info.programs]){for(;!t.isReady();)await Tb(10),await n();await n(),e.info.programs.includes(t)&&t.getUniforms()}l?.(1)}}var c8={key:{color:`#fff0dc`,power:210,at:[-3.4,5.2,6.4],wide:.5,soft:.7},sky:`#aab4ff`,ground:`#5a3560`,ambient:.9,edges:[`#ff6fb0`,`#5cc0ff`]},l8={id:``,name:``,logo:{tile:`#ffffff`,ink:`#000000`,path:`M6 6H18V18H6Z`},skin:{wears:[]}},u8=class e extends W{constructor(t,n={}){super(t),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,i=n.color===void 0?new U(8355711):new U(n.color),a=n.textureWidth||512,o=n.textureHeight||512,s=n.clipBias||0,c=n.shader||e.ReflectorShader,l=n.multisample===void 0?4:n.multisample,u=new nc,d=new V,f=new V,p=new V,m=new gi,h=new V(0,0,-1),g=new di,_=new V,v=new V,y=new di,b=new gi,x=new pi(a,o,{samples:l,type:fe}),S=new vp({name:c.name===void 0?`unspecified`:c.name,uniforms:hp.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});S.uniforms.tDiffuse.value=x.texture,S.uniforms.color.value=i,S.uniforms.textureMatrix.value=b,this.material=S,this.onBeforeRender=function(e,t,n){let i=this.getReflectionCamera(n);if(f.setFromMatrixPosition(r.matrixWorld),p.setFromMatrixPosition(n.matrixWorld),m.extractRotation(r.matrixWorld),d.set(0,0,1),d.applyMatrix4(m),_.subVectors(f,p),_.dot(d)>0&&this.forceUpdate===!1)return;_.reflect(d).negate(),_.add(f),m.extractRotation(n.matrixWorld),h.set(0,0,-1),h.applyMatrix4(m),h.add(p),v.subVectors(f,h),v.reflect(d).negate(),v.add(f),i.position.copy(_),i.up.set(0,1,0),i.up.applyMatrix4(m),i.up.reflect(d),i.lookAt(v),i.far=n.far,i.updateMatrixWorld(),i.projectionMatrix.copy(n.projectionMatrix),i.projectionMatrix.elements[8]*=-1,i.projectionMatrix.elements[12]*=-1,b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(i.projectionMatrix),b.multiply(i.matrixWorldInverse),b.multiply(r.matrixWorld),u.setFromNormalAndCoplanarPoint(d,f),u.applyMatrix4(i.matrixWorldInverse),g.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let a=i.projectionMatrix;i.isOrthographicCamera?(y.x=(Math.sign(g.x)+a.elements[8])/a.elements[0],y.y=(Math.sign(g.y)+a.elements[9])/a.elements[5],y.z=-n.far,y.w=1):(y.x=(Math.sign(g.x)+a.elements[8])/a.elements[0],y.y=(Math.sign(g.y)+a.elements[9])/a.elements[5],y.z=-1,y.w=(1+a.elements[10])/a.elements[14]),g.multiplyScalar(2/g.dot(y)),a.elements[2]=g.x,a.elements[6]=g.y,i.isOrthographicCamera?(a.elements[10]=g.z-s,a.elements[14]=g.w-1):(a.elements[10]=g.z+1-s,a.elements[14]=g.w),r.visible=!1;let o=e.getRenderTarget(),c=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(x),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,i),e.xr.enabled=c,e.shadowMap.autoUpdate=l,e.setRenderTarget(o);let S=n.viewport;S!==void 0&&e.state.viewport(S),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return x},this.dispose=()=>{super.dispose(),x.dispose(),r.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};u8.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function d8(e,t){let n=Math.PI*(60*e-90)/180;return[160*t*Math.cos(n),160*t*Math.sin(n)]}var f8=e=>e.map(e=>e.map(e=>e.toFixed(1)).join(`,`)).join(` `),p8=e=>f8(e.map((e,t)=>d8(t,e))),m8=[[26,.05],[19,.06],[13,.09],[8,.13]],h8=[30,25,20,15,10,5];function g8(e,t){let[n,r]=[d8(e/60,1.02),d8(t/60,1.02)].map(e=>e.map(e=>e.toFixed(1)).join(` `));return`M0 0L${n}A163.2 163.2 0 0 1 ${r}Z`}function _8(e,t){let n=(t/60%6+6)%6,[r,i]=[e[Math.floor(n)%6],e[(Math.floor(n)+1)%6]],a=n%1*Math.PI/3,o=r*Math.sin(a)+i*Math.sin(Math.PI/3-a);return o>1e-6?r*i*Math.sin(Math.PI/3)/o:a<1e-6?r:0}var v8={expressiveness:`M8 5C5 5 6 11 3.500 12 6 13 5 19 8 19M16 5C19 5 18 11 20.500 12 18 13 19 19 16 19M10 12h4`,"dev-loop":`M19 10A7.500 7.500 0 0 0 5.500 8M5 4v4.500h4.500M5 14A7.500 7.500 0 0 0 18.500 16M19 20v-4.500H14.500`,startup:`M12 3v8M7 6.500A7.500 7.500 0 1 0 17 6.500`,peak:`M13 2.500 5 13.500H11.500L10.500 21.500 19 10H12.500Z`,memory:`M7 7H17V17H7ZM10 3.500V7M14 3.500V7M10 17V20.500M14 17V20.500M3.500 10H7M3.500 14H7M17 10H20.500M17 14H20.500`,disk:`M12 3.500A8.500 8.500 0 1 0 12 20.500 8.500 8.500 0 0 0 12 3.500M12 10A2 2 0 1 0 12 14 2 2 0 0 0 12 10M12 6.500A5.500 5.500 0 0 1 17.500 12`},y8=(e,t)=>t&&e.length>13?e.split(/ (?=\S+$)/):[e],[b8,x8]=[620,480],S8=`Saira, "Avenir Next", "Segoe UI", system-ui, sans-serif`,C8=e=>new Path2D(`M${e.replaceAll(` `,`L`)}Z`),w8=`M0-17 14.700-8.500V8.500L0 17-14.700 8.500V-8.500Z`;function T8(e,{shapes:t,colors:n,leads:r,now:i,turn:a,glow:o,axes:s},{lamp:c=`#b7a9e6`,grades:l=[],words:u=1}){let d=C8(p8([,,,,,,].fill(1))),f=new Path2D(w8);e.lineJoin=e.lineCap=`round`;let p=e=>e===`p1`?n[0]:e===`p2`?n[1]:null;e.strokeStyle=`#b9a8f5`,e.globalAlpha=.75,e.lineWidth=7,e.setLineDash([3,15]),e.beginPath(),e.arc(0,0,172,0,Math.PI*2),e.stroke(),e.setLineDash([]);let m=e.createRadialGradient(0,0,0,0,0,160);m.addColorStop(0,`#4b3d80`),m.addColorStop(.6,`#241c42`),m.addColorStop(1,`#120d1f`),e.fillStyle=m,e.globalAlpha=.8,e.fill(d),e.strokeStyle=`#b5a7e6`,e.globalAlpha=.24,e.lineWidth=1.2;for(let t of[.25,.5,.75])e.stroke(C8(p8(s.map(()=>t))));if(e.stroke(new Path2D(s.map((e,t)=>`M0 0L${d8(t,1).join(` `)}`).join(``))),o>0){let t=e.createRadialGradient(0,0,0,0,0,160),[n,r,i]=o4(c);t.addColorStop(0,`rgb(${n} ${r} ${i}/0)`),t.addColorStop(1,`rgb(${n} ${r} ${i}/.2)`),e.save(),e.clip(d),e.rotate(a*Math.PI/180),e.fillStyle=t,e.globalAlpha=o;for(let t of h8)e.fill(new Path2D(g8(-t,t)));e.restore()}let h=e.createLinearGradient(-50,-160,50,160);h.addColorStop(0,`rgb(255 255 255/.85)`),h.addColorStop(.45,`rgb(143 127 206/.5)`),h.addColorStop(1,`rgb(207 196 245/.75)`),e.strokeStyle=h,e.globalAlpha=1,e.lineWidth=2.2,e.stroke(d);for(let r of t.map((e,n)=>t.length-1-n)){let i=n[r],s=C8(p8(t[r])),[c,l,u]=o4(i),d=e.createRadialGradient(0,0,0,0,0,160);d.addColorStop(0,`rgb(${c} ${l} ${u}/.06)`),d.addColorStop(.55,`rgb(${c} ${l} ${u}/.2)`),d.addColorStop(1,`rgb(${c} ${l} ${u}/.5)`),e.fillStyle=d,e.fill(s),e.strokeStyle=i;for(let[t,n]of m8)e.lineWidth=t,e.globalAlpha=n,e.stroke(s);let f=e.createLinearGradient(-90,-160,90,160);if(f.addColorStop(0,l4(i,.55)),f.addColorStop(.5,i),f.addColorStop(1,l4(i,.55)),e.strokeStyle=f,e.lineWidth=3.2,e.globalAlpha=1,e.stroke(s),!o||!t[r].some(Boolean))continue;let[p,m]=d8(a/60,_8(t[r],a)),h=e.createRadialGradient(p,m,0,p,m,26);h.addColorStop(0,`#fff`),h.addColorStop(.3,`rgb(${c} ${l} ${u}/.75)`),h.addColorStop(1,`rgb(${c} ${l} ${u}/0)`),e.globalAlpha=o,e.fillStyle=h,e.beginPath(),e.arc(p,m,26,0,Math.PI*2),e.fill(),e.fillStyle=`#fff`,e.beginPath(),e.arc(p,m,7,0,Math.PI*2),e.fill(),e.globalAlpha=1}s.forEach(({id:t,label:n},a)=>{let[o,s]=d8(a,1.17),c=a%3==0?0:a<3?1:-1,d=i===a;e.save(),e.translate(o,s),e.save(),d&&e.scale(1.3,1.3);let m=p(r[a])??`#8d86a3`;if(e.fillStyle=d?m:`#1c1630`,e.fill(f),e.strokeStyle=m,e.lineWidth=2.5,e.stroke(f),e.translate(-9,-9),e.scale(.75,.75),e.strokeStyle=d?`#120e1d`:`#f3effc`,e.lineWidth=2.2,e.stroke(new Path2D(v8[t]??`M12 9A3 3 0 1 0 12 15 3 3 0 0 0 12 9`)),e.restore(),e.scale(u,u),e.font=`800 19px ${S8}`,e.textAlign=c?c>0?`left`:`right`:`center`,e.fillStyle=`#fff`,e.strokeStyle=`#120d1f`,e.lineWidth=6,y8(n,c!==0).forEach((t,n)=>{let r=[c*25,(c?6:a?36:-25)+n*20];e.strokeText(t,...r),e.fillText(t,...r)}),l[a]){e.font=`italic 900 34px ${S8}`,e.textAlign=c<0?`right`:`left`,e.fillStyle=r[a]?`#ffd977`:`#fff`;let t=[c*25||24,(c?38:12)+(y8(n,c!==0).length-1)*20];e.strokeText(l[a],...t),e.fillText(l[a],...t)}e.restore()})}var E8=2.4,ex=-1.45;function tx(e){let t,n=h4(b8*E8,x8*E8,e=>{t=e});n.anisotropy=4;let r=new W(new rp(1,1),new uc({map:n,transparent:!0,opacity:0,depthWrite:!1,fog:!1}));r.position.z=ex,r.renderOrder=-1,r.layers.set(1),r.visible=!1,e.add(r);let i=0,a=!1,o=!1,s=null,c=new U(`#b7a9e6`),l=new U(`#fff`);function u(e){let{colors:r,leads:i,now:a,glow:o}=e;if(o>0&&a!==null){let e={p1:r[0],p2:r[1]}[i[a]];c.lerp(new U(e??`#b7a9e6`).lerp(l,.35),.16)}t.setTransform(E8,0,0,E8,b8*E8/2,x8*E8/2),t.clearRect(-b8/2,-x8/2,b8,x8),T8(t,e,{lamp:`#${c.getHexString()}`}),n.needsUpdate=!0}return{place(e,t){if(o=!!e,!e)return;let{x:n,y:i,width:a,height:s}=e,c=(t.distance-ex)/t.distance,l=t.middle+.55,u=Math.min(a/b8,s/x8)*c,d=l+(i-l)*c+u*x8/2,f=Math.min(u*x8,d-.04);r.scale.set(f*b8/x8,f,1),r.position.set(n*c,d-f/2,ex)},show(e){s=e},raise(e){a=e},tick(e,t,n){i=n?Number(a):Math.max(0,Math.min(1,i+(a?e:-e)/.35)),r.visible=o&&i>0&&t<1,r.visible&&(r.material.opacity=i*(1-t),s&&u(s),s=null)},drop(){n.dispose()}}}function nx(){let e=new ih(20,1,1,120);e.layers.enable(1);let t={w:4,h:2},n=2,r=12;return{camera:e,get half(){return t},get middle(){return n},get distance(){return r},fit(e,i,a){t={w:e/2,h:i/2},n=a,r=t.h/Math.tan(10*Math.PI/180)},aim(i,a,o=1,s=0,c=0){let{near:l,far:u}=e,d=l/r;e.position.set(i,n+a,r),e.projectionMatrix.makePerspective((s-t.w*o-i)*d,(s+t.w*o-i)*d,(c+t.h*o-a)*d,(c-t.h*o-a)*d,l,u),e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e.updateMatrixWorld()}}}var rx=e=>Object.keys(e.keys);function K(e,t,n=`out`){return{ms:t,lands:[],keys:Object.fromEntries(Object.entries(e).map(([e,r])=>[e,[{at:t,v:r,ease:n}]]))}}var q=e=>({ms:e,lands:[],keys:{}}),J=e=>K(e,0),ix=e=>({...e,lands:[...e.lands,e.ms]}),ax=(e,t)=>({...t,fx:[{at:0,ms:t.ms,line:e},...t.fx??[]]}),ox=(e,t)=>({...t,take:{at:0,clip:e}}),sx=(e,t,n=1)=>({...e.fx?{fx:e.fx.map(e=>({...e,at:e.at*n+t,ms:e.ms*n}))}:{},...e.take?{take:{at:e.take.at*n+t,clip:n===1?e.take.clip:ux(e.take.clip,n)}}:{}});function cx(e,t){t.fx&&(e.fx=[...e.fx??[],...t.fx]),t.take&&(e.take=t.take)}function Y(...e){let t={ms:0,lands:[],keys:{}};for(let n of e){for(let e of rx(n)){let r=t.keys[e]??=[];t.ms&&r.push({at:t.ms,v:r.at(-1)?.v??0,ease:`flat`}),r.push(...n.keys[e].map(e=>({...e,at:e.at+t.ms})))}t.lands.push(...n.lands.map(e=>e+t.ms)),cx(t,sx(n,t.ms)),t.ms+=n.ms}return t}function X(...e){let t={ms:Math.max(...e.map(e=>e.ms)),lands:[...new Set(e.flatMap(e=>e.lands))].toSorted((e,t)=>e-t),keys:Object.assign({},...e.map(e=>e.keys))};for(let n of e)cx(t,n);return t}var lx=(e,t)=>Y(...Array.from({length:e},()=>t));function ux(e,t){return{...sx(e,0,t),ms:e.ms*t,lands:e.lands.map(e=>e*t),keys:Object.fromEntries(rx(e).map(n=>[n,e.keys[n].map(e=>({...e,at:e.at*t}))]))}}var Z={uf:0,lf:0,ub:0,lb:0,tf:0,sf:0,tb:0,sb:0,glove:0,lean:0,sy:0,sx:0},dx={uf:48,lf:-24,lean:-10,sy:-.03},fx={uf:60,lf:-40,ub:-60,lb:40,tf:-70,sf:80,tb:-40,sb:80},px={tf:-42,sf:14,tb:44,sb:20},mx={uf:20,lf:-120,ub:-20,lb:117},hx={uf:-99,lf:74,ub:99,lb:-77},gx={uf:-58,lf:-22,ub:-96,lb:34,sy:-.06,lean:-5},_x=(e,t)=>Y(K({y:e},t/2,`out`),K({y:0},t/2,`in`)),vx=(e=110)=>Y(K({sy:-.2,sx:.12},50),K({sy:0,sx:0},e,`back`)),yx=(e,t,n=80,r=110,i=90)=>Y(K(e,r),ix(K(t,n,`in`)),q(i),K({...Z,y:0},130)),bx=(e,t)=>Y(K({turn:360*e},t,`flat`),J({turn:0})),xx={uf:0,lf:0,ub:0,lb:0,glove:0,af:0,ab:0},Sx={uf:-40,lf:97,ub:-150,lb:95},Cx={uf:58,lf:-52,ub:-24,lb:-30,lean:-13,sy:-.16,tf:-16,tb:18},wx=(e,t=.011)=>lx(e,Y(K({x:-t},24),K({x:t},24))),Tx=(e,t)=>Y(...Array.from({length:e},(e,n)=>{let r=n*7%5*6;return Y(ix(K({uf:-40-r,lf:97,af:n%2?-.25:.75,ub:-150+r,lb:95,ab:n%2?.75:-.25,lean:n%2?13:9,glove:.3},t*.62,`in`)),q(t*.38))})),Ex=e=>Y(K({tf:-34,tb:30,uf:24,ub:22,lean:5},e/2,`both`),K({tf:26,tb:-30,uf:-18,ub:-20,lean:2},e/2,`both`)),e5=(e,t)=>{let n=e=>(e+540)%360-180,r=n(-41-e[0]),i=n(221-t[0]);return{af:e[2],uf:r,lf:n(63-r-e[1]),ab:t[2],ub:i,lb:n(117-i-t[1])}},t5={windup:{crouch:K({sy:-.18,sx:.08,uf:40,ub:-30},170),rattle:lx(4,Y(K({x:-.012,lean:-2},28),K({x:.012,lean:2},28))),bounce:lx(2,X(_x(.9,150),K({uf:-20},150))),flourish:Y(K({uf:-360,lf:40},300,`both`),J({uf:0}),K({lf:0},60)),beckon:Y(K({uf:-40,lf:97,lean:-6},120),lx(2,Y(K({lf:20},70),K({lf:90},70)))),crack:Y(K({...mx,lean:-8},140),K({lean:8},120),K(Z,90)),swell:K({sx:.5,sy:.5},320,`back`),charge:Y(K({...hx,uf:60,lf:-80,ub:-60,lb:80,sy:-.12},160),lx(6,Y(K({x:-.01},26),K({x:.01},26)))),inhale:K({lean:-16,sx:.16,sy:.05,uf:60,ub:-50},340,`both`),levitate:Y(K({y:1.6,uf:-50,lf:60,ub:50,lb:-60,tf:20,tb:-20},340,`both`),q(90)),whistle:Y(K({uf:-70,lf:-70},140),q(140)),ponder:Y(K({uf:-38,lf:-68,lean:5},170),q(170)),cup:ax(`orb`,Y(K(Cx,150),wx(8),q(20))),powerup:ax(`uplift`,Y(K({sy:-.2,uf:46,lf:-66,ub:-50,lb:70,lean:7},130),X(K({y:.9,sy:.07,sx:.05,lean:-7},120,`back`),K({uf:30,ub:-30},120)),wx(6,.008),K({y:0},90,`in`))),kata:ax(`trace`,Y(K({uf:-110,lf:50,ub:70,lb:-60,tf:-22,tb:24,sy:-.1},170,`both`),K({uf:-40,lf:97,ub:20,lb:-100,lean:6},190,`both`),K({uf:10,lf:-60,ub:-50,lb:60,lean:-6},150,`both`))),wobble:lx(2,Y(K({sx:.25,sy:-.25,hue:120},90),K({sx:-.2,sy:.22,hue:240},90)))},approach:{dash:X(K({x:1},190,`in`),K({...px,lean:18},90)),leap:Y(K({sy:-.2},90),X(K({x:1,sy:0},330,`flat`),_x(5.5,330),K({tf:-60,sf:60,tb:20,sb:50},140)),vx(80)),roll:X(K({x:1},340,`both`),K({...fx,sx:-.14,sy:-.14,y:-1.2},90),Y(K({rot:360},340,`both`),J({rot:0}))),flip:Y(X(K({x:1},400,`flat`),_x(6.5,400),K(fx,130),Y(K({rot:360},400,`flat`),J({rot:0}))),vx(80)),slide:X(K({x:1},260,`out`),K({lean:-34,tf:-64,sf:-20,tb:-20,sb:60,sy:-.12},90)),blink:Y(K({sx:-.92,sy:.3,fade:1},110,`in`),J({x:1}),q(70),K({sx:0,sy:0,fade:0},120,`back`)),stomp:Y(X(K({x:.34},130),_x(1.2,130),K(px,65)),X(K({x:.67},130),_x(1.2,130),K({tf:40,tb:-40},100)),X(K({x:1},130),_x(1.2,130),K(px,100))),flicker:ax(`echoes`,Y(...[.36,.7,1].map((e,t)=>Y(K({fade:1,lean:16},46,`in`),J({x:e}),q(26),K({fade:0,lean:t===2?0:12},50))),K({lean:0},30))),handspring:Y(X(K({x:1},380,`flat`),Y(K({rot:360},380,`both`),J({rot:0})),K({...hx,tf:-14,tb:20},110),_x(1.6,380)),K(Z,70),vx(80)),moonwalk:Y(K({lean:-10},60),X(K({x:1},420,`flat`),lx(2,Y(K({tf:-30,tb:30},105),K({tf:30,tb:-30},105))))),drill:X(K({x:1,y:2.2},280,`in`),Y(K({rot:90},100),q(180),K({rot:0,y:0},70)),K({uf:-80,lf:95,tf:20,tb:-10},100))},strike:{jab:yx(dx,{uf:-40,lf:97,lean:12,glove:.5},60,80,60),hook:yx({uf:-100,lf:100,lean:-12},{uf:-26,lf:52,lean:20,glove:.7}),uppercut:yx({uf:66,lf:16,sy:-.2},{uf:-96,lf:74,y:2.8,lean:-10,sy:.12,glove:.8},90,130,120),hammer:yx({uf:-140,lf:66,ub:130,lb:-60,lean:-20,y:1.4},{uf:-8,lf:50,ub:-150,lb:60,lean:28,y:0,glove:.9},80,170,120),kick:yx({tf:-50,sf:60,lean:-6},{tf:-71,sf:-34,lean:-14,uf:30,ub:20}),highkick:yx({tf:-60,sf:70},{tf:-106,sf:-24,lean:-28,uf:40,ub:30}),sweepkick:yx({sy:-.24,lean:-10},{sy:-.3,tf:-82,sf:-16,lean:-20}),axekick:yx({tf:-138,sf:-20,lean:-24},{tf:-56,sf:-30,lean:12},90,190),headbutt:yx({lean:-26,uf:40,ub:-40},{lean:44,uf:60,ub:40},80,150),bash:yx({lean:-14,sx:-.05},{lean:14,sx:.2,sy:.08,uf:-58,lf:-22},80,120),dropkick:Y(K({sy:-.2},90),X(ix(K({rot:-78,tf:4,sf:-26,tb:-14,sb:-30},130,`in`)),K({y:2.6},130)),q(80),K({rot:0,y:0,...Z},200,`both`)),roundhouse:Y(K({uf:40,ub:-30,sy:-.06},90),X(Y(ix(K({rot:250},150,`in`)),K({rot:360},110),J({rot:0})),K({tf:-84,sf:-30,y:1.4},90)),K({...Z,y:0},110)),flurry:Y(...[0,1,2,3].map(e=>Y(K({uf:20,lf:10,lean:4},34),ix(K({uf:-36-e*7,lf:92+e*4,lean:12,glove:.25+e*.12},46,`in`)),q(24))),K(Z,120)),flipkick:Y(K({sy:-.22},100),X(_x(5,340),K({tf:-80,sf:-30},90),Y(ix(K({rot:-140},140,`flat`)),K({rot:-360},200,`out`),J({rot:0}))),K(Z,90),vx()),cyclone:Y(X(lx(2,Y(K({rot:360},130,`flat`),J({rot:0}))),K({uf:-40,lf:97,ub:-30,lb:80},80),K({y:1},100)),ix(q(0)),X(Y(K({rot:360},170,`flat`),J({rot:0})),K({y:0},170)),K(Z,110)),cannonball:Y(X(_x(7,340),K({...fx,sx:-.1,sy:-.1},110),Y(K({rot:720},340,`flat`),J({rot:0}))),ix(q(0)),vx(140),K(Z,110)),skyuppercut:Y(K({sy:-.36,sx:.1,lean:12,uf:70,lf:14,ub:-46,lb:30},150,`both`),ax(`spiral`,X(Y(ix(K({uf:-99,lf:74,ub:40,lb:40,glove:.9,lean:-4,sy:.14,sx:-.05,tf:-52,sf:70,tb:6,sb:16},90,`in`)),q(150),ix(q(0)),q(250)),Y(K({y:7.6},400,`out`),K({y:0},260,`in`)),Y(q(60),bx(2,480)))),vx(90),K({...Z,y:0},110)),whirlkick:Y(K({sy:-.24,lean:-6,uf:40,ub:-40},110),ax(`gale`,X(Y(K({y:2.7},130,`out`),q(390),K({y:0},120,`in`)),Y(K({tf:-84,sf:-30,tb:26,sb:74,uf:-60,lf:30,ub:70,lb:-40,sy:0},110),q(430),K({tf:0,sf:0,tb:0,sb:0},100)),Y(q(40),bx(3,510)),Y(...[140,170,170].map(e=>ix(q(e)))))),K({...Z,y:0},100),vx(80)),hundredfists:ax(`barrage`,Y(K({...Sx,af:-.25,ab:-.25,lean:-8},90),Tx(9,62),K({af:-.2,ab:-.2,glove:0},40),K({uf:-10,lf:70,af:-.3,lean:-12},70),ix(K({uf:-46,lf:97,af:.6,lean:12,glove:.6},60,`in`)),q(110),K({af:0,ab:0,glove:0},50),K({...Z,...xx},120))),crescentkick:Y(K({sy:-.36,sx:.1,lean:6,uf:30,ub:-30},210,`both`),ax(`crescent`,X(_x(6.4,460),Y(K({tf:-86,sf:-34,tb:-30,sb:60,uf:-50,ub:60,sy:0},90),q(250),K({tf:0,sf:0,tb:0,sb:0},110)),Y(ix(K({rot:-130},130,`flat`)),K({rot:-360},290,`out`),J({rot:0})))),K({...Z,lean:0},90),vx(90)),corkscrew:Y(K({...Sx,uf:-52,ub:-140,lean:10,sy:-.1},110),ox(Y(K({lean:0,x:0},60),X(Y(K({y:10.5},300,`out`),q(70),K({y:1},190,`in`)),Y(K({rot:-180},300,`both`)),Y(q(60),bx(3,500)),K({uf:-90,ub:90,tf:-30,tb:30},140)),K({sy:-.34,sx:.22,y:0},40),K({sy:0,sx:0},120,`back`),X(_x(3.4,300),K({rot:-360},300,`flat`),K({x:-.1},300)),J({rot:0}),vx(),K({...Z,x:0,y:0},220,`both`)),ax(`driller`,Y(q(60),ix(X(Y(K({y:9.4},300,`out`),q(70),K({y:0},190,`in`)),Y(K({rot:180},300,`both`)),Y(q(40),bx(3,520)),K({tf:-26,tb:26},120)))))),q(70),X(_x(3,280),K({rot:360},280,`flat`)),J({rot:0}),K({...Z,y:0},110)),shadowdrop:Y(K({sx:-.9,sy:.3,fade:1},90,`in`),ax(`echoes`,K({y:10,sx:0,sy:0,rot:24,tf:-74,sf:-30,tb:26,sb:74,uf:50,ub:-40},130)),K({fade:0},60),q(50),ix(K({y:0,rot:0,lean:-16},110,`in`)),q(90),K({...Z,y:0},130),vx(70)),standstill:Y(ax(`eclipse`,Y(K({uf:40,lf:-100,ub:-60,lb:60,lean:-12,sy:-.1},120,`both`),q(400))),Tx(3,78),K({af:-.2,ab:-.2},40),K({...xx,uf:66,lf:16,sy:-.24,lean:8},120),ix(K({uf:-96,lf:74,y:3.4,glove:1,lean:-10,sy:.12},80,`in`)),q(140),K({...Z,y:0},150)),lariat:Y(K({uf:40,ub:-40,sy:-.12},90),ax(`gale`,X(K({uf:-52,lf:62,ub:54,lb:-66,af:.35,ab:.35,lean:4},90),bx(3,480),Y(...[110,160,160].map(e=>ix(q(e)))))),K({...Z,...xx},120)),bicycle:Y(K({sy:-.24},90),X(_x(4.6,520),Y(...[0,1,2].map(e=>Y(ix(K(e%2?{tb:-92,sb:-20,tf:-10,sf:84}:{tf:-92,sf:-28,tb:10,sb:84},105,`in`)),q(25)))),K({lean:-20,uf:50,ub:-40},90)),K({...Z,y:0},110),vx(80)),risingknee:Y(K({sy:-.26,lean:10},100),ax(`spiral size=0.7`,X(_x(5.2,420),ix(K({tf:-112,sf:104,tb:16,sb:20,lean:-8,uf:44,ub:-60,sy:.08},100,`in`)))),K({...Z,y:0},110),vx(80)),slamdown:Y(K({y:8,uf:-90,ub:90},240),q(90),ix(K({y:0,tf:-80,sf:20,tb:-80,sb:20,sy:-.2},90,`in`)),q(90),K(Z,150))},cast:{push:yx({uf:50,lf:-30,ub:-30,lean:-14},{uf:-40,lf:97,ub:-150,lb:95,lean:14,glove:.3},80,200,260),smite:yx({uf:-100,lf:76,ub:100,lb:-78,y:1.2,lean:-8},{uf:-30,lf:80,ub:60,lb:-40,y:0,lean:16},90,240,220),breathe:yx({lean:-20,sx:.14},{lean:20,sx:-.04,uf:60,ub:-50},100,150,380),aim:yx({uf:-30,lf:60},{uf:-40,lf:97,lean:-7},60,200,260),ground:yx({uf:-120,lf:70,y:1.6},{uf:24,lf:30,sy:-.22,lean:26,y:0,glove:.5},90,180,240),pull:yx({uf:-40,lf:97,ub:-140,lb:90,lean:12},{uf:50,lf:-20,ub:-50,lb:20,lean:-22},120,200,200),wavefist:Y(ax(`orb`,Y(K({...Cx,x:0},130),wx(8))),K({...Sx,lean:16,sy:-.1,af:.14,ab:.14,glove:.25,x:0},70,`in`),ax(`surge`,ix(q(270))),q(190),K({...Z,...xx},150)),sunfall:Y(ax(`sunball`,Y(K({y:3.2,uf:-104,lf:60,ub:104,lb:-62,tf:10,tb:-14,sb:30,lean:-5},240,`both`),q(400))),K({uf:-30,lf:80,ub:-150,lb:80,lean:20},90,`in`),ax(`surge color=gold size=1.6`,ix(q(230))),K({...Z,y:0},220,`both`)),hurl:Y(X(Y(K({rot:360},260,`in`),J({rot:0})),K({uf:-40,lf:97},200)),ix(K({uf:-30,lf:90,lean:20},60)),q(200),K(Z,130)),bowl:Y(K({uf:88,lf:10,af:.3,ub:-60,lb:60,lean:-6,sy:-.08},210,`both`),ix(K({uf:-24,lf:87,af:.35,ub:50,lb:-30,lean:24,sy:-.2,tf:-44,sf:46,tb:46,sb:14},140,`in`)),q(260),K({...Z,...xx},170)),clap:Y(K({...hx,af:.3,ab:.3,lean:-14,sy:.05},220,`both`),ax(`ripple at=me`,ix(K({...Sx,af:.35,ab:.35,lean:14,sy:-.1},80,`in`))),q(240),K({...Z,...xx},150)),roar:Y(K({lean:-24,sx:.16,sy:.08,uf:60,ub:-60},300,`both`),ax(`heartbeat n=3`,ix(K({lean:22,sx:.06,sy:.1,uf:70,lf:20,ub:60,lb:-20},90,`in`))),wx(7),K({...Z,x:0},160)),flick:Y(K({...e5([0,110,0],[205,200,0]),lean:-3},200,`both`),q(240),ix(K({...e5([6,0,.2],[205,200,0]),lean:3,glove:.2},36,`in`)),q(300),K({...Z,...xx},140)),conduct:Y(K({...e5([60,90,.1],[120,90,.1]),lean:-4},150,`both`),K({...e5([0,40,.1],[175,130,.1]),lean:5},150,`both`),K({...e5([75,100,.2],[105,80,.2]),lean:-12,sy:.06},190,`both`),ix(K({...e5([-10,0,.3],[195,185,.3]),lean:18,sy:-.12},90,`in`)),q(260),K({...Z,...xx},150)),telescope:Y(K({uf:56,lf:-24,ub:-50,lb:40,lean:-16,sy:-.1},220,`both`),ix(K({uf:-40,lf:97,af:3.4,ub:50,lb:-20,lean:10,sy:0,glove:.6},130,`in`)),q(150),K({af:0,glove:0,lean:-5},190,`back`),K({...Z,...xx},140))},exit:{hopback:X(K({x:0},320,`out`),_x(2.4,320),K(Z,200)),backflip:Y(X(K({x:0},420,`out`),_x(5.5,420),Y(K(fx,130),q(140),K(Z,150)),Y(K({rot:-360},420,`flat`),J({rot:0}))),vx()),glide:X(K({x:0},300,`both`),K({...Z,lean:-10},200)),blinkback:Y(K({sx:-.92,sy:.3,fade:1},100,`in`),J({x:0}),q(50),K({...Z,fade:0},130,`back`)),flickerback:ax(`echoes`,Y(K({fade:1,lean:-14},60,`in`),J({x:.45}),K({fade:.35},60),K({fade:1},50,`in`),J({x:0}),K({...Z,fade:0},140))),swaggerback:Y(K({...mx,lean:-6},100),X(K({x:0},440,`flat`),lx(2,Y(K({tf:26,tb:-26},110),K({tf:-26,tb:26},110)))),K(Z,110)),cartwheel:Y(X(K({x:0},400,`both`),Y(K({rot:-360},400,`both`),J({rot:0})),K({...hx,tf:-30,tb:30},120)),K(Z,110)),rollback:X(K({x:0},360,`both`),Y(K({...fx,sx:-.14,sy:-.14,y:-1.2},90),q(170),K({...Z,y:0},100)),Y(K({rot:-360},360,`both`),J({rot:0}))),springback:Y(K({lean:24,sx:.3,sy:-.1,tf:-30,tb:30},170,`out`),q(50),X(K({x:-.05},130,`in`),K({lean:-14,sx:-.16,sy:.1},130)),K({sx:.16,sy:-.16,lean:4},60),K({...Z,x:0},170,`back`)),bunnyhops:Y(...[.64,.3,0].map(e=>Y(X(K({x:e},130,`flat`),_x(1.9,130),K({tf:-34,sf:46,tb:-30,sb:46,uf:-50,lf:-30},60)),K({tf:0,sf:0,tb:0,sb:0,sy:-.12},35),K({sy:0},30))),K(Z,80)),pirouette:Y(X(K({x:0},420,`both`),bx(-2,420),K({...e5([70,100,.2],[110,80,.2]),y:.5,tb:30,sb:70},110)),K({...Z,...xx,y:0},110)),rocketback:Y(K({sy:-.3,sx:.12,uf:40,ub:-40},90),X(Y(q(170),K({x:0},130,`flat`)),Y(K({y:13},230,`out`),K({y:0},210,`in`)),K({...hx,sy:.14,sx:-.08},90)),K({...Z,y:0},50),vx(90)),bowout:Y(K({uf:40,lf:-80,ub:-100,lb:20,lean:26},140,`both`),q(70),X(K({x:0},260,`both`),K({lean:-4},200)),K(Z,120))},defend:{block:Y(K(gx,90),q(120),K({x:-.06,lean:-12},60),q(180),K({...Z,x:0},150)),duck:Y(K({sy:-.46,sx:.14,uf:40,ub:-40},90),q(300),K(Z,150,`back`)),sway:Y(K({lean:-38,uf:30,ub:-40},110),q(260),K(Z,180,`back`)),parry:Y(K({uf:10,lf:-20},80),K({uf:-120,lf:60,lean:-8,glove:.4},70),q(180),K(Z,160)),sidestep:Y(X(K({x:-.16},160),_x(1.6,160)),q(220),K({x:0},220,`both`)),jumpover:X(_x(7.5,520),Y(K({tf:-80,sf:90,tb:-80,sb:90},160),q(200),K(Z,160))),matrix:Y(K({lean:-66,uf:-40,ub:40,tf:40,sf:30,tb:46,sb:20},170),q(330),K(Z,240,`back`)),kneeblock:Y(K({...gx,tf:-86,sf:70},90),q(280),K(Z,160)),spinaway:Y(X(K({x:-.14},260),Y(K({rot:-360},260,`both`),J({rot:0}))),q(120),K({x:0},220,`both`)),vanish:Y(K({fade:.85,sx:-.3},80),q(260),K({fade:0,sx:0},160,`back`))},hurt:{reel:Y(K({lean:-26,x:-.07,uf:-50,ub:40},80),q(120),K({...Z,x:0},300,`both`)),fold:Y(K({lean:34,x:-.1,uf:50,lf:-70,ub:-40,lb:60,y:.5},90),q(200),K({...Z,x:0,y:0},300,`both`)),launch:Y(X(K({x:-.16},520,`out`),_x(6,520),Y(K({rot:-360},520,`flat`),J({rot:0})),K({uf:-90,ub:90,tf:-30,tb:30},160)),vx(),K({...Z,x:0},260,`both`)),spinout:Y(X(K({x:-.12},420),K({uf:-80,ub:80},120),lx(2,Y(K({rot:-360},210,`flat`),J({rot:0})))),K({...Z,x:0},260,`both`)),skidback:Y(K({x:-.2,lean:12,tf:-30,tb:34},260,`out`),q(100),K({...Z,x:0},300,`both`)),flatten:Y(K({sy:-.68,sx:.4},70),q(200),K({sy:.18,sx:-.1,y:1},130),K({...Z,y:0},200,`back`)),wallbounce:Y(X(K({x:-.3},260,`out`),K({y:3.6},260,`out`),K({rot:-96,uf:-80,ub:80},240,`out`)),K({sx:-.26,sy:.1},50),q(90),X(K({x:-.06,sx:0,sy:0},260,`both`),Y(K({y:4.4},90,`out`),K({y:0},190,`in`)),K({rot:-360},280,`flat`)),J({rot:0}),vx(),K({...Z,x:0},220,`both`)),crumple:Y(K({lean:-9},60),q(150),K({lean:12,sy:-.3,uf:40,lf:-50,ub:-30,lb:40,x:-.04},260,`both`),q(160),K({...Z,x:0},280,`both`)),stagger:Y(K({lean:-20,x:-.05},80),K({lean:14,x:-.08,tf:-30},170,`both`),K({lean:-12,x:-.11,tb:30},170,`both`),K({...Z,x:0},260,`both`)),timber:Y(K({lean:-8},110,`both`),X(K({rot:-88,x:-.1,lean:0},280,`in`),K({y:-2.6},280,`in`)),K({y:-2.2},60),K({y:-2.6},60,`in`),q(170),X(Y(K({y:4},170,`out`),K({y:0},170,`in`)),K({rot:-360},340,`both`),K({tf:-50,sf:60,tb:-30,sb:60},120)),J({rot:0}),K({...Z,x:0},220,`both`)),bobble:Y(K({lean:-32,x:-.05,uf:-60,ub:50},70),...[22,-16,11,-6].map(e=>K({lean:e},120,`both`)),K({...Z,x:0},180,`both`)),accordion:Y(K({sy:-.56,sx:.3,x:-.06},60),K({sy:.28,sx:-.16},120,`both`),K({sy:-.36,sx:.2},100,`both`),K({sy:.16,sx:-.1},100,`both`),K({sy:-.14,sx:.08},90,`both`),K({...Z,x:0},220,`both`)),topspin:Y(X(K({x:-.16},620,`out`),K({uf:-80,lf:50,ub:80,lb:-50,lean:-8},100),Y(K({turn:-1440},620,`out`),J({turn:0}))),K({lean:10},130,`both`),K({...Z,x:0},260,`both`)),splits:Y(K({lean:-10,x:-.05},60),K({tf:-84,tb:84,lean:0,...hx},170,`in`),q(240),K({...Z,x:0},260,`both`)),rattled:Y(K({x:-.08,lean:-12,sx:.08},50),...[1,-1,1,-1,1,-1,1,-1].map(e=>K({x:-.08+e*.016,lean:-6+e*7,sx:e*.07,sy:-e*.07,uf:-40+e*26,ub:40+e*26},42,`flat`)),K({...Z,x:0},260,`both`))},idle:{shuffle:lx(2,X(_x(.5,170),K({lean:2},170))),jabair:Y(K({uf:20,lf:-10},90),K({uf:-30,lf:80,lean:5},80),K(Z,170)),lookback:Y(K({lean:-7},200,`both`),q(260),K({lean:0},220,`both`)),knuckles:Y(K({uf:30,lf:-110,ub:-30,lb:105},200),K({sy:-.04},90),K(Z,220)),armroll:Y(K({uf:-360},520,`both`),J({uf:0})),kickdust:Y(K({tf:24,sf:40},160),K({tf:-24,sf:0},120),K(Z,180)),wave:Y(K({uf:-110,lf:60},160),lx(2,Y(K({lf:95},110),K({lf:50},110))),K(Z,190)),yawn:Y(K({...hx,af:.25,ab:.25,lean:-12,sy:.1},420,`both`),q(280),K({uf:0,ub:0,lf:20,lb:-20,lean:0,af:0,ab:0,sy:-.06},320,`both`),K({lf:0,lb:0},100),K({sy:0},160)),dustoff:Y(K({...e5([100,190,.5],[200,190,0]),lean:-3},220,`both`),lx(3,Y(K({lf:20},70),K({lf:-30},70))),K({...Z,...xx},220)),toetap:Y(K({...mx,tf:-22,lean:-4},180),lx(4,Y(K({sf:-24},90),K({sf:6},90))),K(Z,180)),shadowbox:Y(K({...gx,lean:4},110),lx(3,Y(K({uf:-40,lf:90,lean:9},60),K({uf:-58,lf:-22,lean:2},90))),K(Z,170)),airguitar:Y(K({...e5([-20,60,.2],[-60,20,.5]),lean:-10,tf:-20,tb:20},180),lx(4,Y(K({lb:120,lean:-14},70),K({lb:70,lean:-8},70))),K({...Z,...xx},200)),squats:Y(K(Sx,140),lx(2,Y(K({sy:-.24,sx:.08},180,`both`),K({sy:0,sx:0},180,`both`))),K(Z,170))}};Object.assign({pause:q(140)},...Object.values(t5)),Y(J({y:24,uf:-99,ub:99}),ix(K({y:0},420,`in`)),K(Z,120),vx(200)),Y(J({x:-.8,lean:-34,tf:-60,tb:-20}),ix(K({x:.1},480,`out`)),K({x:0,...Z},220,`back`)),Y(J({sx:-1,sy:-1,rot:-720}),ix(K({sx:0,sy:0,rot:0},720,`back`))),Y(J({x:-.8,y:5,...fx}),X(K({x:0},560,`flat`),Y(K({y:10},260,`out`),ix(K({y:0},300,`in`))),Y(K({rot:1080},560,`flat`),J({rot:0}))),K(Z,90),vx(220)),Y(J({y:-18,...mx}),ix(K({y:0},900,`both`)),q(200),K(Z,220)),Y(J({sx:-.95,sy:.9,fade:1,y:3}),K({fade:0},260),ix(K({sx:0,sy:0,y:0},380,`back`))),Y(J({x:-.8,y:12,...fx}),X(K({x:0},900,`flat`),Y(K({rot:720},900,`flat`),J({rot:0})),Y(ix(K({y:0},260,`in`)),K({y:6},200,`out`),ix(K({y:0},200,`in`)),K({y:2},120,`out`),ix(K({y:0},120,`in`)))),K(Z,160)),Y(J({x:-.75}),X(K({x:0},1200,`flat`),lx(3,Ex(400))),ix(K(Z,180)),K({...mx,lean:-5},180),q(220),K(Z,180)),Y(J({sx:-.9,sy:-.9,uf:200,lf:120,ub:-200,lb:-120,tf:-160,sf:120,tb:160,sb:-120}),K({sx:0,sy:0},300,`back`),K({tf:0,sf:0},130,`back`),K({tb:0,sb:0},130,`back`),K({ub:0,lb:0},130,`back`),ix(K({uf:0,lf:0},150,`back`))),Y(J({x:-.85,...hx,tf:-34,tb:34,y:1.2}),X(K({x:0},820,`out`),Y(K({rot:720},820,`out`),J({rot:0}))),ix(K({...Z,y:0},140,`in`)),vx(150)),Y(J({x:-.75,turn:180,...mx}),X(K({x:0},1150,`flat`),lx(4,Y(K({tf:-30,tb:26,lean:4},145,`both`),K({tf:26,tb:-30,lean:1},142,`both`)))),K({tf:0,tb:0,lean:0},90),ix(K({turn:360},260,`back`)),J({turn:0}),q(120),K(Z,200)),Y(J({x:-.85,lean:-18,sy:-.14,tf:-50,sf:40,tb:40,sb:30,uf:-60,lf:50,ub:70,lb:-40}),X(K({x:.1},900,`out`),Y(K({lean:-4},220,`both`),K({lean:-20},240,`both`),K({lean:-8},220,`both`),K({lean:10},220,`both`))),X(K({x:0},300),_x(2.6,300),K(Z,240)),ix(q(0)),vx(140)),Y(J({sy:-.8,sx:.3,fade:1}),K({fade:0},120),lx(3,Y(K({sx:.38,lean:3},70),K({sx:.24,lean:-3},70))),K({sy:-.86,lean:0,sx:.36},130),X(K({sy:.4,sx:-.2},110),K({y:7},260,`out`),K(hx,140)),K({sy:.05,sx:0},40),ix(K({y:0},220,`in`)),K(Z,60),vx(220)),Y(J({y:22,uf:-52,lf:62,ub:54,lb:-66}),X(ix(K({y:0},1100,`out`)),Y(K({turn:2160},1100,`out`),J({turn:0}))),K(Z,200,`back`)),Y(J({sx:-.96,fade:1}),K({fade:0},90),...[-.5,-.9,-.2].map(e=>K({sx:e},150,`both`)),K({sx:-.96},110,`both`),ix(K({sx:.16,sy:-.06},150,`out`)),K({sx:0,sy:0},180,`back`));var n5=(e,t)=>({start:e,loop:t});K(hx,260,`back`),Y(K({lf:40,lb:-44,sy:.05},380,`both`),K({lf:74,lb:-77,sy:0},380,`both`)),K({uf:-108,lf:80,ub:-20,lb:117},220,`back`),Y(X(_x(2.4,380),K({uf:-70},190)),K({uf:-108},130),q(260)),K({uf:-76,lf:92,ub:16,lb:-96,lean:16},200,`back`),Y(q(900),K({lean:-16,uf:-10,ub:80},200,`back`),q(900),K({lean:16,uf:-76,ub:16},200,`back`)),K(mx,240),Y(K({lean:-7},520,`both`),K({lean:5},520,`both`)),K({uf:-40,lf:97,ub:-20,lb:117,lean:6},200),Y(lx(4,Y(K({y:.5,lean:2},90),K({y:0,lean:8},90))),q(500)),Y(X(_x(4,380),K({rot:180,tf:-34,tb:34,uf:-30,ub:30},380)),q(60)),Y(K({turn:360},560,`flat`),J({turn:0})),K({y:2.6,tf:-50,sf:118,tb:50,sb:-146,uf:6,lf:60,ub:-6,lb:-60},620,`both`),Y(K({y:3.5},1100,`both`),K({y:2.6},1100,`both`)),K(hx,160),Y(X(_x(4.2,460),Y(K({tf:-44,tb:44},200),K({tf:0,tb:0},220))),vx(120)),K({uf:40,lf:-80,ub:-100,lb:20},300),Y(K({lean:32,sy:-.05},520,`both`),q(520),K({lean:0,sy:0},460,`both`),q(700)),K({uf:-40,lf:7,ub:-20,lb:-63,lean:0},160,`flat`),Y(...[{uf:-40,lf:97,ub:-20,lb:117},{uf:-99,lf:74,turn:28},{uf:-40,lf:7,ub:39,lb:-12,turn:28},{uf:20,lf:-12,ub:-20,lb:-63,turn:-28},{uf:-40,lf:7,turn:0}].map(e=>Y(K(e,90,`flat`),q(230)))),K({uf:10,lf:20,ub:-10,lb:-20},160),lx(2,Y(K({x:.024,lean:-9,uf:60,lf:0,ub:50,lb:0},170,`both`),K({x:-.024,lean:9,uf:-60,lf:0,ub:-50,lb:0},170,`both`),K({x:.024,lean:-9,uf:60,ub:50},170,`both`),K({x:0,lean:0,uf:10,ub:-10},170,`both`))),K({...e5([-20,60,.2],[-60,20,.5]),lean:-16,tf:-40,sf:30,tb:34,sb:20,sy:-.06},240,`back`),Y(lx(6,Y(K({lb:120,lean:-18},70),K({lb:70,lean:-13},70))),X(_x(3,420),lx(3,Y(K({lb:120},70),K({lb:70},70)))),K({lean:-16},80)),K({sy:-.2,uf:40,ub:-40},160),Y(X(_x(5.6,480),K({sy:0},90),Y(K(fx,140),q(180),K(Z,140)),Y(K({rot:-360},480,`flat`),J({rot:0}))),vx(160),q(260),K({sy:-.2,uf:40,ub:-40},200)),K({...mx,lean:-6},300),Y(K({lean:14,sy:-.05},1300,`both`),K({lean:-9,sy:.05},130,`back`),q(260),K({lean:-2,sy:0},500,`both`),K({lean:-6},400,`both`)),Y(K({sy:-.24,sx:.1,...e5([20,120,0],[160,60,0])},260,`both`),q(140)),Y(K({sy:.04,sx:0,...e5([85,92,.3],[95,88,.3])},300,`back`),lx(6,Y(K({x:-.006},40),K({x:.006},40))),K({x:0},20),q(200),K({sy:-.24,sx:.1,...e5([20,120,0],[160,60,0])},320,`both`),q(160));function r5(e){let t={leg:.9,...e},n=t.lean??0;return n5(Y(K({sy:-.16,sx:.06,lean:-n*.6},140,`both`),K({sy:0,sx:0,...t,lean:n},150,`back`)),Y(K({lean:n+2.5},900,`both`),K({lean:n},900,`both`)))}var i5={tf:-34,sf:4,tb:34,sb:4};r5({...e5([-125,100,1.1],[215,200,.4]),...i5,lean:-5}),r5({...e5([-55,-100,.4],[178,168,.35]),lean:-14,y:-1.6,tf:-20,sf:8,tb:66,sb:-60}),r5({...e5([18,12,1.3],[105,35,1.7]),lean:-12,tf:-46,sf:6,tb:40,sb:4}),r5({...e5([-85,178,.6],[225,65,1.1]),lean:6,tf:-14,sf:4,tb:22,sb:4}),r5({...e5([75,165,1.7],[105,15,1.7]),lean:7,tf:-8,sf:6,tb:22,sb:10}),r5({...e5([-35,-150,.5],[215,-30,.5]),lean:-4,tf:-40,sf:2,tb:40,sb:2}),r5({...e5([15,-115,1],[-75,10,.6]),lean:-24,tf:-40,sf:2,tb:44,sb:-40}),r5({...e5([-75,-100,.4],[212,-35,.7]),lean:-7,tf:28,sf:2,tb:-28,sb:2}),r5({...e5([8,172,1.5],[140,25,1.7]),lean:5,y:2.4,tf:6,sf:4,tb:-4,sb:80}),r5({...e5([-95,-105,.1],[225,78,1]),lean:3,leg:.6,tf:-62,sf:56,tb:62,sb:-56}),r5({...e5([-80,120,.8],[235,50,1]),lean:-16,leg:1.9,tf:-92,sf:-6,tb:0,sb:2}),r5({...e5([28,155,1.7],[250,-95,.4]),lean:9,tf:-46,sf:60,tb:12,sb:2}),r5({...e5([-88,-94,.2],[205,-40,.8]),lean:8,tf:-4,sf:2,tb:34,sb:2}),r5({...e5([-75,85,1.1],[-80,5,.9]),lean:-4,tf:16,sf:6,tb:-12,sb:10}),r5({...e5([10,170,1.5],[150,30,1.7]),lean:8,tf:-10,sf:14,tb:16,sb:22}),r5({...e5([75,95,1.3],[200,20,1]),lean:-20,tf:-52,sf:66,tb:50,sb:2}),r5({...e5([-55,-140,.5],[175,-10,1]),...i5,tb:40,lean:-8}),r5({...e5([-80,-100,.4],[80,5,1.7]),lean:6,tf:4,sf:4,tb:-4,sb:4});var a5={uf:-60,lf:20,ub:40,lb:-20,tf:-26,sf:38,tb:16,sb:10},o5=X(K({x:-.12},640,`out`),Y(K({y:7},300,`out`),K({y:0},340,`in`)),K({uf:-90,ub:90,tf:-40,tb:40},200));Y(X(o5,K({rot:-450},640,`flat`)),K({...a5,y:-2.6,rot:-442},90),K({y:-1.8},90),K({y:-2.6},90,`in`)),Y(K({sf:20},260,`both`),K({sf:38},260,`both`),q(1500)),Y(K({lean:-14},260,`both`),K({lean:8},300,`both`),X(K({rot:88},260,`in`),K({y:-2.7,lean:0},260,`in`)),K({uf:90,ub:-60,tf:10,tb:-14},90)),Y(K({sf:-50},300,`both`),K({sf:0},220,`in`),q(1700)),Y(K({lean:-20,x:-.08},180),K({y:-2.4,tf:-78,sf:-20,tb:-66,sb:-14,lean:-6,uf:34,ub:-30,lf:40,lb:-40},260,`in`)),Y(K({lean:7},700,`both`),K({lean:-6},700,`both`)),Y(lx(2,Y(K({rot:-360},300,`flat`),J({rot:0}))),K({uf:20,ub:-20},90)),Y(K({lean:13,x:.02},460,`both`),K({lean:-13,x:-.03},460,`both`)),Y(K({y:-1.4,tf:-84,sf:84,tb:24,sb:60,sy:-.06},360,`both`),K({uf:-104,lf:78},240,`back`)),Y(K({uf:-84},340,`both`),K({uf:-120},340,`both`)),Y(X(o5,K({rot:-540},640,`flat`)),K({y:-1.3},70)),Y(K({tf:-40,tb:20,sf:50},190,`both`),K({tf:20,tb:-40,sf:0},190,`both`)),Y(lx(3,Y(K({sx:.06,lean:3},90),K({sx:-.04,lean:-3},90))),K({sy:-.7,sx:.5,uf:60,ub:-60,tf:-60,tb:60,lean:0},800,`both`)),Y(K({sy:-.66,sx:.45},800,`both`),K({sy:-.7,sx:.5},800,`both`)),Y(X(o5,K({rot:-90},640,`flat`)),K({...a5,y:-2.6},90)),Y(X(o5,K({rot:-90},640,`flat`)),K({y:-2.4},70)),Y(K({tf:-50,tb:10,uf:-70,ub:20},110,`both`),K({tf:0,tb:-40,uf:-10,ub:80},110,`both`)),Y(K({sx:.3,sy:.2},160,`back`),X(Y(...[[5,-.2,200],[8,.1,420],[4,-.16,610],[7,.02,860],[1,-.08,1080]].map(([e,t,n])=>K({y:e,x:t,rot:n},200,`both`))),K({sx:-.3,sy:-.3},1e3,`both`)),X(K({y:-.6,rot:1080,x:-.08},160,`in`),K({sy:-.72,sx:.24},160))),Y(K({sy:-.68},300,`both`),K({sy:-.72},300,`both`),q(900)),Y(K({uf:-58,lf:-22,ub:58,lb:22},90),q(330),K({lean:-7},300,`both`),X(K({rot:-88,lean:0},330,`in`),K({y:-2.6},330,`in`)),K({y:-2.1},70),K({y:-2.6},70,`in`)),Y(q(1300),K({tf:-16},120),K({tf:0},160),q(900)),Y(K({uf:40,ub:-40},120),K({tf:-84,tb:84,...hx},260,`in`),q(120)),Y(K({lean:6,uf:-80},420,`both`),K({lean:-6,uf:-99},420,`both`)),Y(K({turn:180},320,`both`),K({y:-2.4,tf:-78,sf:-20,tb:-66,sb:-14,lean:8,uf:34,ub:-30},320,`in`)),Y(lx(4,Y(K({sy:.03,lean:10},120),K({sy:-.03,lean:7},120))),q(800)),Y(X(K({turn:1800},1300,`in`),K({sx:-.6,sy:-.6,uf:-99,lf:74,ub:99,lb:-77},1300,`in`)),J({turn:0})),Y(X(K({turn:360},1400,`flat`),Y(K({sy:-.66},700,`both`),K({sy:-.6},700,`both`))),J({turn:0})),Y(X(o5,K({rot:-450},640,`flat`)),K({y:-2.6,rot:-448,uf:30,lf:20,ub:-30,lb:-20,tf:-8,tb:8},120)),Y(K({sx:.16},900,`both`),q(120),K({sx:0},700,`both`),lx(2,Y(K({tf:-12},60),K({tf:-8},60))),q(200));var s5=Math.PI*2,c5=(e,t)=>e+Math.random()*(t-e),l5=1200;function u5(e=()=>{}){let t=[],n=[],r=0;return{list:()=>t,busy:()=>t.length+n.length>0,add(n,r,i,a={}){t.length>l5||(t.push({shape:n,x:r.x,y:r.y,z:r.z??0,vx:0,vy:0,vz:0,g:0,drag:1,age:0,life:500,size:4,grow:0,turn:0,spin:0,flip:0,floor:1/0,bounce:0,color:i,text:``,points:[],lit:!0,...a}),e())},after(t,i){n.push({at:r+Math.max(0,t),act:i}),e()},clear(){t=[],n=[]},step(e){r+=e;let i=n.filter(e=>e.at<=r);n=n.filter(e=>e.at>r);for(let e of i)e.act();let a=e/1e3;for(let n of t){n.age+=e;let t=n.drag**(a*60);n.vx*=t,n.vz*=t,n.vy=n.vy*t+n.g*a,n.x+=n.vx*a,n.y+=n.vy*a,n.z+=n.vz*a,n.y>n.floor&&n.vy>0&&(n.y=n.floor,n.vy*=-n.bounce,n.vx*=.7,n.spin*=.5),n.shape!==`ring`&&(n.turn+=n.spin*a)}t=t.filter(e=>e.age<e.life)}}}var d5=e=>e.life<200?1:Math.min(1,e.age/90,(1-e.age/e.life)*6);function f5({add:e,after:t,clear:n}){let r=(e,t)=>{for(let n=0;n<e;n++)t(n)};return{add:e,after:t,clear:n,burst(t,n,i,a,o=0){r(i,()=>{let r=c5(0,s5),i=c5(.25,1)*a;e(`spark`,t,Math.random()<.3?`#fff3cf`:n,{vx:Math.cos(r)*i+o*a*.5,vy:Math.sin(r)*i,g:700,drag:.94,life:c5(280,700),size:c5(2,5)})})},shards(t,n,i,a){r(i,()=>e(`shard`,t,n,{vx:c5(-1,1)*a,vy:c5(-1.2,.2)*a,g:1500,drag:.98,life:c5(500,1100),size:c5(4,11),spin:c5(-14,14),lit:!1}))},ring:(t,n,r,i=420,a=1)=>e(`ring`,t,n,{size:8,grow:r,life:i,turn:a}),dust(t,n,i=1){r(n,()=>e(`smoke`,t,`#cfc4e6`,{vx:c5(-170,170)*i,vy:c5(-60,-5),drag:.93,life:c5(400,900),size:c5(12,24),grow:34,lit:!1}))},gather(n,i,a,o=34){r(o,r=>t(r/o*a*.7,()=>{let t=c5(0,s5),r=c5(80,170);e(`dot`,{x:n.x+Math.cos(t)*r,y:n.y+Math.sin(t)*r},i,{vx:-Math.cos(t)*r*2.8,vy:-Math.sin(t)*r*2.8,life:340,size:c5(2,5)})})),e(`glow`,n,i,{size:40,grow:90,life:a})},ray(t,n,r,i,a=420){e(`line`,t,r,{points:[t,n],size:i,life:a})},lightning(t,n,r){let i=Array.from({length:11},(e,r)=>({x:t.x+(n.x-t.x)*r/10+(r%10?c5(-26,26):0),y:t.y+(n.y-t.y)*r/10}));e(`path`,t,r,{points:i,size:6,life:520}),e(`path`,t,r,{points:i.slice(3,7).map((e,t)=>({x:e.x+t*c5(16,34)*(Math.random()<.5?-1:1),y:e.y})),size:3,life:400})},confetti(n,i){r(130,r=>t(r*14,()=>e(`paper`,{x:c5(0,n),y:-12},i[r%i.length],{vx:c5(-50,50),vy:c5(80,220),g:60,drag:.995,life:c5(2200,3800),size:c5(6,12),spin:c5(-5,5),turn:c5(0,6),lit:!1})))}}}var p5=2600,m5=14,h5={dot:0,soft:1,ring:2,streak:3,beam:4,glyph:5,shard:6,paper:7},[g5,_5]=[4,8];function v5(e){let t=u5(),n=new fh,r=new rp(2,2);n.index=r.index,n.setAttribute(`position`,r.attributes.position);let i=new Float32Array(p5*m5),a=[[`a`,3,0],[`b`,4,3],[`c`,4,7],[`d`,3,11]],o=a.map(([e,t])=>{let r=new il(new Float32Array(p5*t),t);return r.setUsage(Cn),n.setAttribute(e,r),r}),s=h4(2048,1024,()=>{}),c=s.image.getContext(`2d`),l=new Map,u=0;function d(e){let t=l.get(e);if(t!==void 0)return t;let n=u;u=(u+1)%(g5*_5);for(let[e,t]of l)t===n&&l.delete(e);l.set(e,n);let[r,i]=[n%g5*512,Math.floor(n/g5)*128];c.clearRect(r,i,512,128),c.save(),c.translate(r+256,i+64),c.font=`900 92px "Saira Variable", Saira, sans-serif`;let a=Math.min(1,470/c.measureText(e).width);return c.scale(a,a),c.textAlign=`center`,c.textBaseline=`middle`,c.lineJoin=`round`,c.lineWidth=15,c.strokeStyle=`#0b0812`,c.fillStyle=`#fff`,c.strokeText(e,0,4),c.fillText(e,0,4),c.restore(),s.needsUpdate=!0,n}let f=new vp({transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,uniforms:{page:{value:s}},vertexShader:`attribute vec3 a; attribute vec4 b,c; attribute vec3 d; varying vec2 v; varying vec4 tint; varying vec3 how;
      void main(){ v=position.xy; tint=vec4(c.rgb,d.x); how=vec3(b.w,d.y,d.z); float flat_=step(100.,b.w); how.x=b.w-flat_*100.;
        vec2 q=position.xy*b.xy; float s=sin(b.z),k=cos(b.z); q=vec2(q.x*k-q.y*s,q.x*s+q.y*k);
        vec3 p=a+(flat_>.5?vec3(q.x,0.,-q.y):vec3(q,0.)); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,fragmentShader:`varying vec2 v; varying vec4 tint; varying vec3 how; uniform sampler2D page;
      void main(){ float r=length(v),k=how.x,m=0.; vec3 col=tint.rgb;
        // Light is richer in colour than paint. Only its core is white.
        if(how.y>.5) col=max(vec3(0.),mix(vec3(dot(col,vec3(.3,.59,.11))),col,1.7));
        if(k<.5){ m=smoothstep(1.,.25,r); col=mix(col,vec3(1.),smoothstep(.4,0.,r)*.45*how.y); }
        else if(k<1.5){ m=exp(-r*r*3.2)*smoothstep(1.,.7,r); }
        else if(k<2.5){ float w=how.z; float e=abs(r-.86); m=smoothstep(w,w*.25,e)+.35*smoothstep(w*2.6,0.,e); col=mix(col,vec3(1.),smoothstep(w*.4,0.,e)*.28*how.y); }
        else if(k<3.5){ float w=(v.x*.5+.5); m=smoothstep(w,w*.2,abs(v.y))*w; col=mix(col,vec3(1.),smoothstep(.4,0.,abs(v.y))*w*.4); }
        else if(k<4.5){ float w=abs(v.y); float ends=smoothstep(1.,.985,abs(v.x)); m=(exp(-w*w*7.)*.75+smoothstep(.34,.2,w))*ends; col=mix(col,vec3(1.4),smoothstep(.32,.12,w)*how.y); }
        else if(k<5.5){ vec2 n=vec2(mod(how.z,${g5}.),floor(how.z/${g5}.)); vec2 uv=(n+vec2(v.x*.5+.5,.5-v.y*.5))/vec2(${g5}.,${_5}.); vec4 t=texture2D(page,vec2(uv.x,1.-uv.y)); m=t.a; col*=t.r; }
        else if(k<6.5){ float e=min(1.-v.x*.9-abs(v.y)*1.1,v.x+.75); m=smoothstep(0.,.05,e); col*=.55+.75*smoothstep(-.4,.6,v.y+how.z); }
        else m=1.;
        m*=tint.a; if(m<.004) discard; // Light adds up, but it also covers a little. So a hundred sparks in one spot are bright, and not just white.
        gl_FragColor=vec4(col*m,m*(1.-how.y*.62)); }`}),p=new W(n,f);p.frustumCulled=!1,p.renderOrder=5,e.add(p);let m=new Map,h=[],g=new Map;function _(e){let t=m.get(e);return t||((t=e3(e,{scale:1/24,depth:.2,bevel:.035,even:!0})).center(),m.set(e,t)),t}let v=new U,y=0,b={middle:0,floor:0,unit:1,width:0,height:0},x=e=>(e-b.middle)/b.unit,S=e=>(b.floor-e)/b.unit;function C(e,t,n,r,a,o,s,c,l,u={}){y>=p5||(v.set(u.color??t.color).multiplyScalar(u.gain??(t.lit?1.5:1)),i.set([n,r,a,o,s,c,h5[e]+(u.flat?100:0),v.r,v.g,v.b,0,Math.max(0,l),+!!t.lit,u.extra??0],y*m5),y++)}function w(t){let n=t.age/t.life,r=1-n,{unit:i}=b,a=Math.max(0,t.size+t.grow*n)/i,[o,s,c]=[x(t.x),S(t.y),(t.z||80)/i];if(t.shape===`veil`)return C(`paper`,t,0,3,-1.5,30,14,0,Math.min(1,n*6,r*4)*t.size,{gain:1});if(t.shape===`ring`){let e=t.turn>0&&t.turn<.5,n=Math.min(.5,Math.max(.5,7*r)/Math.max(1,a*i));return C(`ring`,t,o,e?Math.max(.02,s):s,e&&!t.z?0:c,a/.86,a/.86*(e?1:t.turn||1),0,r*.85,{flat:e,extra:n})}if(t.shape===`spark`){let[e,n]=[t.vx*.045/i,-t.vy*.045/i],a=Math.hypot(e,n)/2+t.size/i;return C(`streak`,t,o-e/2,s-n/2,c,a,t.size*1.5*r/i,Math.atan2(n,e),r)}if(t.shape===`line`||t.shape===`path`){let e=t.lit?2.4:1.1;t.points.slice(1).forEach((n,o)=>{let s=t.points[o],[c,l,u,d,f,p]=[x(s.x),S(s.y),(s.z??60)/i,x(n.x)-x(s.x),S(n.y)-S(s.y),((n.z??60)-(s.z??60))/i],m=Math.abs(p)>Math.hypot(d,f),h=m?Math.hypot(d,p):Math.hypot(d,f);C(`beam`,t,c+d/2,l+f/2,u+p/2,h/2+.01,a*e*(t.lit?r:.6)/2,Math.atan2(m?-p:f,d),t.lit?r:Math.min(1,r*4),{flat:m})});return}if(t.shape===`glow`||t.shape===`smoke`)return C(`soft`,t,o,s,t.shape===`glow`&&!t.z?.05:c,a*1.25,a*1.25,0,Math.sin(Math.PI*Math.min(1,n+.12))*(t.shape===`glow`?.6:.4));if(t.shape===`glyph`)return C(`glyph`,t,o,s,c,a*2.78,a*.695,-t.turn,Math.min(1,r*3),{extra:d(t.text)});if(t.shape===`shard`)return C(`shard`,t,o,s,c,a,a*Math.max(.2,Math.abs(Math.cos((t.flip||5)*t.age/1e3))),-t.turn,Math.min(1,r*3),{extra:Math.sin(t.turn)});if(t.shape===`paper`)return C(`paper`,t,o,s,c,a/2,a/2*Math.abs(Math.cos(t.age/90)),-t.turn,Math.min(1,r*3));if(t.shape===`dot`)return C(`dot`,t,o,s,c,a*(.4+r*.6)*1.3,a*(.4+r*.6)*1.3,0,Math.min(1,r*2));let l=g.get(t);l||(l=h.pop()??new W(void 0,f3.print(`#ffffff`,{roughness:.42,clearcoat:.4})),l.castShadow=!0,l.geometry=_(t.text),l.material.color.set(t.color).multiplyScalar(.75),l.material.emissive.set(t.color),g.set(t,l),e.add(l)),l.position.set(o,s,c),l.rotation.set(0,.35+t.flip*t.age/1e3,-t.turn),l.scale.setScalar(Math.max(.001,a*d5(t)))}return{show:f5({...t,clear:()=>t.clear()}),tick(e,r){b=r,t.step(e),y=0;let s=t.list();for(let e of s)e.shape===`veil`&&w(e);for(let e of s)e.shape!==`veil`&&w(e);let c=new Set(s);for(let[e,t]of g)c.has(e)||(t.removeFromParent(),h.push(t),g.delete(e));n.instanceCount=y,p.visible=y>0,y&&a.forEach(([,e,t],n)=>{let r=o[n],a=r.array;for(let n=0;n<y;n++)for(let r=0;r<e;r++)a[n*e+r]=i[n*m5+t+r];r.clearUpdateRanges(),r.addUpdateRange(0,y*e),r.needsUpdate=!0})},drop(){m.forEach(e=>e.dispose());for(let e of[...h,...g.values()])e.material.dispose();s.dispose(),f.dispose(),n.dispose(),r.dispose()}}}var y5=(e,t,n,r,i=1,a=1,o=1)=>new sp(e,14,10).scale(i,a,o).translate(t,n,r),b5=(e,t,n)=>new cp(e,t,6,18).rotateX(Math.PI/2).translate(0,n,0),x5=(e,t)=>[-1,1].map(n=>[e(n),t]),S5=`#17121f`;function C5(e,t,n,r){let i=[[new au(.2,.55,5,14).scale(1.28,1,.82).translate(0,-.06,0),e],[y5(.15,0,.34,0,1.95,.62,1),e],[new su(.07,.08,.14,10).translate(0,.47,0),t],[y5(.155,0,.66,.01,.92,1.12,.98),t],...x5(e=>new au(.066,.42,4,8).rotateZ(e*.24).translate(e*.33,.06,.04),e),...x5(e=>y5(.07,e*.39,-.2,.06),t)],a=y5(.172,0,.71,-.025,.98,1,1);return r===0&&i.push([a,n],[new su(.045,.1,.5,8).translate(0,.52,-.14),n]),r===1&&i.push([y5(.27,0,.78,-.04,1.05,.95,1),n]),r===2&&i.push([a,n],[new su(.19,.19,.03,16).scale(1,1,1.5).translate(0,.74,.1),n]),r===3&&i.push(...[0,1,2,3,4].map(e=>[new cu(.05,.2,6).rotateX(-.5+e*.26-.3).translate(0,.9-Math.abs(e-1.5)*.02,.1-e*.07),n])),r===4&&i.push([a,n],[y5(.1,0,.92,-.06),n],[new cp(.18,.025,6,20,Math.PI).translate(0,.68,0),`#22203a`],...x5(e=>y5(.06,e*.17,.66,0,.6,1,1),`#ff5cb0`)),r===5&&i.push([a,n],[new cu(.2,.3,14).scale(1.1,1,1.1).translate(0,.5,-.06),e]),i}var w5=(e,t)=>[[y5(.34,0,0,0,1,1.12,.85),e],[y5(.24,0,-.03,.13,.95,1.1,.75),`#fff6ea`],[y5(.29,0,.5,.02,1.16,.9,.9),e],[y5(.17,.14,.62,.06,1,.8,1),t],[y5(.19,-.2,-.05,-.04,1,1.2,1),t],[y5(.13,0,.42,.2,1.25,.75,.8),`#fff6ea`],...x5(e=>new cu(.11,.24,4).rotateZ(-e*.2).translate(e*.2,.77,0),t),...x5(e=>new cu(.058,.14,4).rotateZ(-e*.2).translate(e*.2,.765,.05),`#ff8f8f`),...x5(e=>new cp(.052,.014,5,10,Math.PI).translate(e*.125,.52,.275),S5),[y5(.028,0,.455,.315),`#ff6b7a`],[new su(.13,.13,.04,16).rotateX(Math.PI/2).translate(0,0,.32),`#ffc83d`],[new cp(.2,.05,7,16,3.6).rotateZ(-.4).translate(-.34,0,-.16),t]],T5=(e=[])=>[[y5(.38,0,0,-.04,1,.78,1.1),`#ffd21f`],[y5(.25,0,.46,.06),`#ffd21f`],[new cu(.13,.26,8).rotateX(-2.1).translate(0,.16,-.42),`#ffc400`],[y5(.13,0,.44,.31,1.2,.28,.95),`#ff8a2a`],[y5(.11,0,.395,.29,1.1,.24,.9),`#e65f12`],...x5(e=>y5(.046,e*.11,.53,.265),S5),...x5(e=>y5(.016,e*.11+.014,.548,.305),`#ffffff`),...e],E5=(e=[])=>[[y5(.33,0,0,0,.95,1.4,.85),`#1b2740`],[y5(.27,0,-.04,.09,.92,1.3,.8),`#f7fbff`],[y5(.23,0,.5,0),`#1b2740`],...x5(e=>y5(.11,e*.085,.5,.13,1,1.15,.8),`#f7fbff`),...x5(e=>y5(.035,e*.08,.53,.215),S5),...x5(e=>y5(.05,e*.15,.44,.17,1,.7,.5),`#ffb3a8`),[new cu(.055,.17,8).rotateX(Math.PI/2).translate(0,.45,.28),`#ff9a2e`],...e],e7=(e,t,n=[])=>[[y5(.38,0,0,0,1.05,.85,.9),e],[y5(.29,0,-.05,.13,1,.9,.8),t],[y5(.31,0,.4,.04,1.2,.72,.95),e],[new cp(.2,.014,5,16,Math.PI).rotateZ(Math.PI).translate(0,.42,.3),S5],...x5(e=>y5(.125,e*.2,.62,.08),e),...x5(e=>y5(.09,e*.2,.64,.15),`#fffbe0`),...x5(e=>y5(.045,e*.2,.645,.225),S5),...[0,1,2,3].map(e=>[y5(.05,-.26+e*.17,.2+e%2*.3,.2-Math.abs(e-1.5)*.05,1,1,.6),t]),...n],t7=(e,t,n,r,i)=>[[new su(e*1.55,e*1.55,.03,18).translate(0,n,0),r],[new su(e,e*.94,t,18).translate(0,n+t/2,0),r],[new su(e*1.02,e*1.02,t*.24,18).translate(0,n+t*.16,0),i]],n7=e=>[[y5(.235,0,.56,-.005,1.02,.95,1.02).translate(0,.03,-.02),e],[new cp(.215,.045,7,20).rotateX(1.45).translate(0,.6,0),`#ffffff`],[y5(.075,0,.84,-.02),`#ffffff`]],r7=(e,t)=>[[new cp(t,.03,6,20,Math.PI).translate(0,e,0),`#26324a`],...x5(n=>new su(.09,.09,.08,14).rotateZ(Math.PI/2).translate(n*t,e,.02),`#3ad0ff`)],i7={people:()=>({across:40,size:1.06,waving:.42,lit:`arm`,hand:[.38,.5],bodies:[C5(`#6a3fa8`,`#f0b890`,`#2a1626`,0),C5(`#22508a`,`#8a5638`,`#1a0f18`,1),C5(`#a83a5e`,`#e8a880`,`#ffd257`,2),C5(`#2c2a4a`,`#c98660`,`#ff4fa3`,3),C5(`#2f7a78`,`#ffd0a8`,`#5a2c20`,4),C5(`#4a4560`,`#6a3f2c`,`#120c14`,5)],badge:[],arm:[[new au(.03,.36,3,8).translate(0,.3,0),`#fff`],[new au(.055,.34,3,8).translate(0,-.08,0),`#3a2a5a`]]}),cats:()=>({across:25,size:1.35,waving:1,hand:[.27,.3],bodies:[w5(`#fff6ea`,`#fff6ea`),w5(`#fff0dc`,`#e8883a`),w5(`#3a2c3c`,`#3a2c3c`),w5(`#f0a050`,`#c86a2a`),w5(`#c8b8b4`,`#6a5a62`)],badge:[[b5(.24,.055,.27),`#fff`]],arm:[[new au(.085,.24,4,8).translate(0,.17,.06),`#fff6ea`],[y5(.105,0,.34,.07),`#fff6ea`],...[-1,0,1].map(e=>[y5(.026,e*.045,.37-Math.abs(e)*.015,.165),`#ff8f8f`])]}),ducks:()=>({across:21,size:1.5,waving:1,hand:[.31,.05],bodies:[T5(),T5(t7(.14,.24,.66,`#232a48`,`#ff5a5a`)),T5(r7(.48,.25)),T5([...x5(e=>new cp(.075,.014,6,18).translate(e*.1,.53,.285),`#1b2740`),[new iu(.06,.014,.014).translate(0,.54,.3),`#1b2740`]])],badge:[[b5(.2,.06,.26),`#fff`]],lit:`badge`,arm:[[y5(.15,.06,.1,0,.45,1,1.2),`#ffc400`]]}),penguins:()=>({across:27,size:1.3,waving:1,hand:[.27,.22],bodies:[E5(),E5(n7(`#ff5a5a`)),E5(n7(`#4a7dff`)),E5([...x5(e=>y5(.1,e*.23,.52,0,.7,1,1),`#ffb84d`),[new cp(.225,.024,6,20,Math.PI).translate(0,.52,0),`#ffb84d`]])],badge:[[b5(.22,.075,.32),`#fff`],[new iu(.12,.3,.05).rotateZ(.16).translate(.13,.12,.27),`#fff`]],arm:[[y5(.2,.02,.16,0,.32,1,.6),`#1b2740`]]}),frogs:()=>({across:23,size:1.4,waving:1,hand:[.3,.08],bodies:[e7(`#8fdc4c`,`#f7fbd0`),e7(`#3aa8e0`,`#ffd24a`),e7(`#ff7a3a`,`#fff0c0`),e7(`#5fbf4a`,`#e8f7b0`,[[new cu(.42,.2,7).translate(0,.82,0),`#2f8a3c`],[new su(.014,.014,.16,5).translate(0,.96,0),`#2f8a3c`]])],badge:[[b5(.27,.06,.22),`#fff`]],arm:[[new au(.06,.26,4,8).translate(0,.16,0),`#8fdc4c`],...[-1,0,1].map(e=>[y5(.05,e*.07,.36-Math.abs(e)*.03,0),`#b6f06a`])]})};function a7(e){for(let[t,n]of e){let e=new U(n);t.setAttribute(`color`,new cs(new Float32Array(Array.from({length:t.attributes.position.count},()=>e.toArray()).flat()),3))}let t=S2(e.map(([e])=>e));return e.forEach(([e])=>e.dispose()),t}function o7(e){let t=new H,n=_4(11),r=i7[e](),i=r.across*3,a=Array.from({length:i},(e,t)=>{let i=t%3;return{x:((Math.floor(t/3)+i%2*.5)/(r.across-1)-.5)*26+n(-.15,.15),y:-1.2+.25*r.size+i*(.24+.1*r.size),z:-7.4-i*1.2,size:n(.88,1.12)*r.size,beat:n(0,6.3),pep:n(.6,1.4),waves:n()<r.waving,corner:0,kind:Math.floor(n(0,r.bodies.length)),slot:0}}),o=r.bodies.map((e,t)=>a.filter(e=>e.kind===t).map((e,t)=>{e.slot=t}).length);for(let e of a)e.corner=e.x+n(-3,3)<0?0:1;let s=_6({vertexColors:!0,fog:!1,shine:0,rim:.7,haze:l6.back.haze}),c=(e,n,r=i)=>{if(!e.length)return null;let a=new fl(a7(e),n?new uc({vertexColors:!0,fog:!1}):s,r);return a.frustumCulled=!1,t.add(v6(a,l6.back.line)),a},l=r.bodies.map((e,t)=>c(e,!1,Math.max(1,o[t]))),u=c(r.badge,r.lit===`badge`),d=c(r.arm,r.lit===`arm`),f=u??d,p=new gi,m=new gi,h=new gi,g=new V,_=[0,0],v=null;return{root:t,dress(e,t){let n=t.clone().multiplyScalar(r.lit?1.4:1);a.forEach((t,r)=>{t.corner===e&&f.setColorAt(r,n)}),f.instanceColor&&(f.instanceColor.needsUpdate=!0)},end(e){v=e},cheer(e,t){_[e]=Math.max(_[e],t)},tick(e,t,n){for(let e of[0,1])_[e]=Math.max(v===null?n*.35:+(v===e),_[e]-t*.55);a.forEach((t,n)=>{let i=_[t.corner],a=v===1-t.corner,o=v===null?0:i,s=Math.abs(Math.sin(e*(2.4+i*4.5)*t.pep+t.beat))*(.04+i*.42)*(1-o*.5)+Math.max(0,Math.sin(e*3.4-t.x*.55))**3*.75*o;g.set(t.x,t.y+s-(a?.12:0),t.z),h.makeRotationZ(Math.sin(e*(1.6+i*3)*t.pep+t.beat)*(.05+i*.1)),p.makeRotationY(-t.x*.035).premultiply(h).multiply(m.makeScale(t.size,t.size,t.size)).setPosition(g),l[t.kind].setMatrixAt(t.slot,p),u?.setMatrixAt(n,p);let c=a?-2.5:Math.sin(e*(2+i*5)+t.beat)*(.3+i*.5),f=t.waves&&!(a&&r.lit===`arm`)?1:0;h.makeRotationZ(c-.15).multiply(m.makeScale(f,f,f)).setPosition(r.hand[0],r.hand[1]+i*.05,0),d.setMatrixAt(n,p.multiply(h))});for(let e of[...l,u,d])e&&(e.instanceMatrix.needsUpdate=!0)}}}var s7=[-1,1],c7=({logo:e},t,n)=>e?e3(e.path,{scale:t/24,depth:n,bevel:t*.012,curve:12,even:!0}).translate(-t/2,t/2,n/2):n3(t,t,t*.22,n,.05);function l7(e,t){e.visible=!0,e.geometry.dispose(),e.geometry=t}function u7(){let[e,t]=[4.9,2.5],n=new H,r=new uc({color:`#0d0920`,fog:!1}),i=[0,1].map(()=>new pi(320,326,{type:fe,samples:2})),a=new ih(30,e/2/t,.5,20),o=[new U,new U],s=new vp({uniforms:{a:{value:i[0].texture},b:{value:i[1].texture},ta:{value:o[0]},tb:{value:o[1]},t:{value:0}},vertexShader:`varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 v; uniform sampler2D a,b; uniform vec3 ta,tb; uniform float t;
      void main(){ float cut=v.x-.5-(v.y-.5)*.16; vec3 c=cut<0.?texture2D(a,vec2(v.x*2.-(v.y-.5)*.16+.04,v.y)).rgb+ta*(.12+.2*(1.-v.y)):texture2D(b,vec2(v.x*2.-1.-(v.y-.5)*.16-.04,v.y)).rgb+tb*(.12+.2*(1.-v.y));
        c=mix(vec3(2.2),c,smoothstep(.006,.011,abs(cut))); c*=.88+.12*sin(v.y*330.); c*=1.+.2*smoothstep(.06,0.,abs(fract(v.y+t*.17)-.5)); gl_FragColor=vec4(c*1.2,1.); }`}),c=new H;c.position.set(-4.3,2.95,-12.6),c.rotation.set(0,.2,.015),c.add(new W(new iu(e+.22,t+.22,.3),r));let l=new W(new rp(e,t),s);l.position.z=.16,c.add(l);for(let e of[-2,-.7,.7,2]){let n=new W(new iu(.1,5,.1),r);n.position.set(e,-t/2-2.4,-.1);let i=new W(new iu(.06,1.9,.06),r);i.position.set(e+.6,-t/2-.8,-.1),i.rotation.z=.85;let a=new W(new sp(.07,10,8),new uc({color:new U(`#ffd9a0`).multiplyScalar(2.6),fog:!1}));a.position.set(e,-t/2-.2,.4),c.add(n,i,a)}n.add(v6(c,.6)),v6(l,0);let u=0;return{root:n,dress(e,t,n){o[e].copy(n)},tick(e){s.uniforms.t.value=e},film(e,t,n,r,o){u=+!u;let s=n[u],c=u?-1:1;a.position.set(s.x+c*(1.5+Math.sin(o*.7)*.25),s.y+.25+Math.sin(o*1.3)*.06,4.4),a.lookAt(s.x,s.y-.1,0);let l=r.map(e=>e.visible);r.forEach(e=>{e.visible=!1});let d=e.shadowMap.autoUpdate;e.shadowMap.autoUpdate=!1,e.setRenderTarget(i[u]),e.render(t,a),e.shadowMap.autoUpdate=d,r.forEach((e,t)=>{e.visible=l[t]})},drop(){i.forEach(e=>e.dispose())}}}function d7(){let e=new H,[t,n]=[1.55,4.3],r=_6({color:`#8a5a34`,shine:0,rim:0,haze:.12}),i=s7.map(i=>{let a=new rp(t,n,10,26),o=new W(a,_6({side:2,fog:!1,shine:0,rim:0,haze:.12})),s=new W(new su(.06,.07,6.4,10),r);s.position.set(-t/2-.06,-.9,0);let c=new W(new su(.04,.04,t+.2,8),r);c.rotation.z=Math.PI/2,c.position.set(0,n/2+.03,0);let l=new H;return l.position.set(i*3.5+.1,2.5,-11.6),l.add(o,s,c),e.add(v6(l,.6)),{g:a,cloth:o,flat:Float32Array.from(a.attributes.position.array)}});return{root:e,dress(e,t,n){let r=p4(t),a=i[e].cloth.material;a.map?.dispose(),a.map=h4(256,710,e=>{let i=`#${n.getHexString()}`;e.fillStyle=r.tile,e.fillRect(0,0,256,710),e.fillStyle=i;for(let[t,n]of[[0,34],[44,8],[668,42],[650,8]])e.fillRect(0,t,256,n);if(t.logo){e.save(),e.translate(34,150),e.scale(188/24,188/24);for(let[n,r]of m4(t))e.fillStyle=n,e.fill(new Path2D(r),`evenodd`);e.restore()}else e.fillStyle=r.ink,e.font=`800 120px "Saira Variable", Saira, sans-serif`,e.textAlign=`center`,e.fillText(f4(t.name),128,290);e.fillStyle=i;for(let t=0;t<4;t++)e.fillRect(104-t%2*14,400+t*58,48+t%2*28,34)}),a.needsUpdate=!0},tick(e,r,a){i.forEach(({g:r,flat:i},o)=>{let s=r.attributes.position;for(let r=0;r<s.count;r++){let[c,l]=[i[r*3],i[r*3+1]],u=(c+t/2)/t*.8+(n/2-l)/n*.35;s.setZ(r,Math.sin(e*(2.4+a*2)+c*2.2-l*1.5+o*2)*.24*u),s.setX(r,c-Math.abs(Math.sin(e*1.3+o))*.05*u)}s.needsUpdate=!0,r.computeVertexNormals()})}}}function f7(){let e=new H,t=_6({color:`#28456a`,shine:0,rim:0,haze:.12}),n=s7.map(n=>{let r=new U,i={tint:{value:r},t:{value:0},wild:{value:0}},a=new vp({uniforms:i,transparent:!0,depthWrite:!1,blending:2,side:2,vertexShader:`varying vec3 n,e; varying float y; uniform float t,wild; void main(){ vec3 p=position; float band=step(.965,sin(p.y*3.+t*2.3)*sin(t*1.7)); p.x+=band*.22*(1.+wild*2.); vec4 w=modelMatrix*vec4(p,1.); y=w.y; vec4 q=viewMatrix*w; n=normalize(normalMatrix*normal); e=normalize(-q.xyz); gl_Position=projectionMatrix*q; }`,fragmentShader:`varying vec3 n,e; varying float y; uniform vec3 tint; uniform float t; void main(){ float rim=pow(1.-abs(dot(n,e)),1.5); float line=.72+.28*sin(y*46.-t*7.); vec3 c=(mix(tint,vec3(1.),.1)*.26+tint*rim*1.25)*line; gl_FragColor=vec4(c*(.93+.07*sin(t*37.)),1.); }`}),o=new W(new iu,a);o.visible=!1;let s=new H;s.position.set(n*3.6,2.95,-11.8);let c=new W(new cu(1.5,3.2,36,1,!0).rotateX(Math.PI),new uc({transparent:!0,opacity:.09,blending:2,depthWrite:!1,side:2,fog:!1}));c.position.y=-1.3;let l=new W(new su(.6,.8,.5,24),t);return l.position.y=-3,s.add(o,c,l),e.add(s),{logo:o,cone:c,uniforms:i,tint:r}});return{root:e,dress(e,t,r){let i=n[e];l7(i.logo,c7(t,2.5,.3)),i.tint.copy(r),i.cone.material.color.copy(r)},tick(e,t,r){n.forEach(({logo:t,uniforms:n},i)=>{t.rotation.y=Math.sin(e*.6+i*1.4)*.95,t.position.y=Math.sin(e*1.1+i)*.1,n.t.value=e+i*3,n.wild.value=r})}}}function p7(){let e=new H,t=_6({color:`#f2fbff`,shine:0,rim:0,haze:.12}),n=s7.map(n=>{let r=_6({color:`#a9e4f7`,flatShading:!0,haze:.08}),i=new W(new iu,r);i.visible=!1;let a=new H;a.position.set(n*3.6,2.7,-11.6),a.rotation.y=-n*.32,a.add(i);let o=new W(new su(1.35,1.6,1.5,7).translate(0,-2.5,0),_6({color:`#7fc4e4`,flatShading:!0,haze:.06}));o.scale.z=.7,a.add(o);for(let[e,n,r]of[[0,-1.76,1.12],[-.72,-1.8,.62],[.8,-1.8,.58]]){let i=new W(new sp(r,20,12),t);i.scale.set(1.2,.28,.8),i.position.set(e,n,0),a.add(i)}return e.add(v6(a,.6)),{logo:i,ice:r}});return{root:e,dress(e,t,r){l7(n[e].logo,c7(t,2.8,.55)),n[e].ice.emissive.copy(r),n[e].ice.color.set(`#a8e6fa`).lerp(r,.45)},tick(e,t,r){n.forEach(({ice:t},n)=>{t.emissiveIntensity=.14+Math.sin(e*(1.2+r*3)+n*3)*.07})}}}function m7(){let e=new H,t=_6({color:`#4b3826`,shine:0,rim:0,haze:.12}),n=_6({shine:0,rim:0,haze:.12,map:h4(256,256,e=>{e.fillStyle=`#d9a866`,e.fillRect(0,0,256,256),e.strokeStyle=`rgb(140 88 44/.55)`;for(let t=8;t<128;t+=9)e.lineWidth=1.5+t%4,e.beginPath(),e.ellipse(124,130,t,t*.95,.4,0,7),e.stroke()})}),r=_6({color:`#4fa83c`,flatShading:!0,shine:0,rim:0,haze:.12}),i=s7.map(i=>{let a=new uc({fog:!1}),o=new W(new iu,a);o.visible=!1,o.position.z=.3;let s=new W(new su(1.5,1.5,.42,26).rotateX(Math.PI/2),t),c=new W(new ou(1.34,32),n);c.position.z=.22;let l=new H;l.position.set(i*3.6,7.6,-11);let u=new H;u.position.y=-4.7,u.add(s,c,o);for(let e of[-.85,.85]){let t=new W(new su(.05,.05,4,6),r);t.position.set(e,3.1,0),u.add(t)}for(let[e,t,n]of[[-.95,1.2,.34],[-.45,1.42,.27],[.85,1.25,.36],[1.36,.7,.2],[-1.3,-.75,.22]]){let i=new W(new sp(n,8,6),r);i.scale.set(1.3,.7,1),i.position.set(e,t,.12),u.add(i)}return l.add(u),e.add(v6(l,.6)),{logo:o,glow:a,hold:l,tint:new U}});return{root:e,dress(e,t,n){l7(i[e].logo,c7(t,1.7,.08)),i[e].tint.copy(n)},tick(e,t,n){i.forEach(({hold:t,glow:r,tint:i},a)=>{t.rotation.z=Math.sin(e*.9+a*1.7)*(.02+n*.05),r.color.copy(i).multiplyScalar(1+n*.5+Math.sin(e*2.3+a*2)*.12)})}}}var h7=Math.PI*2,g7=new U,_7=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function v7(e,t){let[n,r]=[Math.floor(e),Math.floor(t)],[i,a]=[e-n,t-r].map(e=>e*e*(3-2*e));return(_7(n,r)*(1-i)+_7(n+1,r)*i)*(1-a)+(_7(n,r+1)*(1-i)+_7(n+1,r+1)*i)*a}var y7=(e,t,n=4)=>{let[r,i]=[0,.5];for(let a=0;a<n;a++)r+=i*v7(e,t),e=e*2.03+7.1,t=t*2.03+3.7,i*=.5;return r};function Q(e,t){let[n,r,i]=[new V,new V,new U],a=e.attributes.position,o=new Float32Array(a.count*3);typeof t==`string`&&i.set(t);for(let s=0;s<a.count;s++)typeof t!=`string`&&t(n.fromBufferAttribute(a,s),r.fromBufferAttribute(e.attributes.normal,s),i),i.toArray(o,s*3);return e.setAttribute(`color`,new cs(o,3)),e}function b7(e){let t=e.some(e=>!e.index)?e.map(e=>{let t=e.index?e.toNonIndexed():e;return t!==e&&e.dispose(),t}):e,n=S2(t);return t.forEach(e=>e.dispose()),n}var $=(e,t,n,r=0,i=0,a=0)=>new iu(e,t,n).translate(r,i,a),x7=(e,t,n=0,r=0,i=0,a=10,o=e)=>new su(o,e,t,a).translate(n,r,i);function S7(e,t,n,r=!1){let i=new Ts,a=new V,o=new Float32Array((e+1)*(t+1)*3),s=new Float32Array((e+1)*(t+1)*2),c=[];for(let i=0,l=0;i<=t;i++)for(let u=0;u<=e;u++,l++)if(n(r&&u===e?0:u/e,i/t,a),a.toArray(o,l*3),s.set([u/e,i/t],l*2),u<e&&i<t){let t=l,n=l+1,r=l+e+1,i=r+1;c.push(t,n,i,t,i,r)}return i.setAttribute(`position`,new cs(o,3)),i.setAttribute(`uv`,new cs(s,2)),i.setIndex(c),i.computeVertexNormals(),i}function C7(e,t){return h4(256,512,n=>{let r=t=>118*Math.sin(Math.PI*t**(e?.62:.74))**.9+3;n.beginPath();for(let e of[1,-1])for(let t=0;t<=60;t++){let i=e>0?t/60:1-t/60;n.lineTo(128+e*r(i),508-i*500)}n.closePath(),n.save(),n.clip();let i=n.createLinearGradient(0,512,0,0);i.addColorStop(0,`#4a5a50`),i.addColorStop(.35,`#9aa89a`),i.addColorStop(1,`#f4ffe8`),n.fillStyle=i,n.fillRect(0,0,256,512);for(let e=1;e<11;e++)for(let t of[1,-1]){let r=508-e*44,[i,a]=[128+t*128,r-74],o=n.createLinearGradient(128,r,128,r-44);o.addColorStop(0,`rgb(0 20 10/.34)`),o.addColorStop(1,`rgb(255 255 220/.2)`),n.fillStyle=o,n.beginPath(),n.moveTo(128,r),n.quadraticCurveTo(128+t*70,r-20,i,a),n.lineTo(i,a-44),n.quadraticCurveTo(128+t*70,r-64,128,r-44),n.fill(),n.strokeStyle=`rgb(240 255 220/.5)`,n.lineWidth=2.4,n.beginPath(),n.moveTo(128,r),n.quadraticCurveTo(128+t*70,r-20,i,a),n.stroke()}if(n.strokeStyle=`#eaf7d0`,n.lineWidth=6,n.beginPath(),n.moveTo(128,512),n.lineTo(128,14),n.stroke(),n.restore(),e){n.globalCompositeOperation=`destination-out`;for(let e=1;e<9;e++)for(let r of[1,-1]){let i=480-e*46+t(-6,6);n.beginPath(),n.moveTo(128+r*134,i-62),n.quadraticCurveTo(128+r*74,i-26,128+r*t(34,52),i-8),n.quadraticCurveTo(128+r*80,i-44,128+r*134,i-92),n.fill()}n.globalCompositeOperation=`source-over`}})}var w7=e=>S7(4,9,(t,n,r)=>{let i=(t-.5)*2;r.set(i*e,n-.2*n**3,n**2*.5-Math.abs(i)*e*.4*(1-n*.4))});function T7(e,t,n=18,r=12){let i=e.computeFrenetFrames(n,!1),a=new V;return S7(r,n,(r,o,s)=>{let c=Math.round(o*n),l=r*h7;e.getPointAt(o,a),s.copy(a).addScaledVector(i.normals[c],Math.cos(l)*t(o,l)).addScaledVector(i.binormals[c],Math.sin(l)*t(o,l))},!0)}function E7(e,t){return h4(256,256,n=>{let[r,i,a]=e===`broad`?[26,74,.3]:e===`petal`?[70,26,.72]:[60,40,.34];for(let o=0;o<r;o++){let[s,c]=[t(0,h7),Math.sqrt(t())*(e===`broad`?62:92)],l=i*t(.7,1.15);n.save(),n.translate(128+Math.cos(s)*c,128+Math.sin(s)*c),n.rotate(s+t(-.7,.7));let u=Math.round(150+o/r*105-t(0,30));n.fillStyle=`rgb(${u} ${u} ${u})`,n.beginPath(),n.moveTo(-l*.3,0),n.quadraticCurveTo(l*.1,-l*a,l*.5,0),n.quadraticCurveTo(l*.1,l*a,-l*.3,0),n.fill(),n.strokeStyle=`rgb(${u-46} ${u-46} ${u-46})`,n.lineWidth=1.6,n.beginPath(),n.moveTo(-l*.3,0),n.lineTo(l*.44,0),n.stroke(),n.restore()}})}function e9(e,{n:t,size:n,top:r,deep:i},a){let o=e.length*t,[s,c,l,u,d]=[new Float32Array(o*12),new Float32Array(o*12),new Float32Array(o*8),new Float32Array(o*12),[]],[f,p,m,h,g,_]=[new V,new V,new V,new U,new U(i),new U(r)],v=0;for(let{x:r,y:i,z:o,r:y,flat:b=.7}of e)for(let e=0;e<t;e++){let x=1-(e+.5)/t*1.7,S=e*2.39996+a(-.3,.3),C=Math.sqrt(Math.max(0,1-x*x));f.set(Math.cos(S)*C,x,Math.sin(S)*C),p.set(-f.z+a(-.5,.5),a(-.6,.6),f.x+a(-.5,.5)).normalize(),m.crossVectors(f,p).normalize();let w=y*a(.62,1),T=n*y*a(.7,1.2);h.lerpColors(g,_,Math.min(1,Math.max(0,.42+x*.5+a(-.16,.16))));for(let[e,[t,n]]of[[-1,-1],[1,-1],[1,1],[-1,1]].entries()){let a=(v*4+e)*3;s[a]=r+f.x*w+(p.x*t+m.x*n)*T,s[a+1]=i+(f.y*w+(p.y*t+m.y*n)*T)*b,s[a+2]=o+f.z*w+(p.z*t+m.z*n)*T,f.toArray(c,a),h.toArray(u,a),l.set([(t+1)/2,(n+1)/2],(v*4+e)*2)}d.push(v*4,v*4+1,v*4+2,v*4,v*4+2,v*4+3),v++}let y=new Ts;return y.setAttribute(`position`,new cs(s,3)),y.setAttribute(`normal`,new cs(c,3)),y.setAttribute(`uv`,new cs(l,2)),y.setAttribute(`color`,new cs(u,3)),y.setIndex(d),y}function t9(e,t,n=.05){return _6({map:e,vertexColors:!0,alphaTest:.5,side:2,shine:0,rim:0,name:`leafy${n}`,before:e=>{e.uniforms.wind=t,e.vertexShader=`uniform float wind;
${e.vertexShader}`.replace(`#include <begin_vertex>`,`#include <begin_vertex>
        transformed+=vec3(sin(wind*1.3+position.x*1.7+position.y),sin(wind*1.9+position.z*2.+position.x)*.6,cos(wind*1.1+position.y*2.))*${n.toFixed(3)};`),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,`vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;`)}})}function n9(e,t,n){let r=[Q(x7(.13,1.2,0,.5,0,7,.09),`#3b2a2a`)],[i,a]=[new U(t),new U(n)];for(let t=0;t<8;t++){let n=t/7,[o,s,c]=[1.3*(1-n)**.85+.16,.75+n*3.1,.95-n*.35],l=Array.from({length:18},(t,n)=>(n%2?.66:1)*e(.86,1.12)),u=(e,t)=>S7(18,4,(n,r,i)=>{let a=Math.round(n*18)%18,u=r*o*e*(1-r+r*l[a]);i.set(Math.cos(n*h7)*u,s+c*(1-r)-.34*r**3*(a%2?.4:1)+t,Math.sin(n*h7)*u)},!0);r.push(Q(u(1,0),(e,t,n)=>n.copy(i).multiplyScalar(.5+.75*Math.min(1,Math.hypot(e.x,e.z)/o)))),r.push(Q(u(e(.7,.86),.055),(e,t,n)=>n.copy(a).multiplyScalar(.8+.2*Math.min(1,Math.hypot(e.x,e.z)/o))))}return b7(r)}function r9({wide:e,deep:t,tall:n,seed:r,low:i=.25},a,o,s=150){let[c,l]=[new U(a),new U(o)],u=(e,t)=>{let n=1-Math.abs(y7(e*.055+r,t*.09+r,5)*2.1-1);return Math.max(0,n**2.2*(.6+.7*v7(e*.03+r*3,1))+.34*(y7(e*.5,t*.5+r,5)-.35)*n)};return Q(S7(s,44,(r,a,o)=>{let[s,c]=[(r-.5)*e,(.5-a)*t],l=Math.sin(Math.PI*Math.min(1,a*1.04))**.7;o.set(s,(i+u(s,c))*n*l,c)}),(e,t,r)=>{let i=Math.min(1,Math.max(0,(t.y-.42)*3.4+(e.y/n-.45)*1.5+(v7(e.x*.9,e.z*.9)-.5)*.9));r.copy(g7.copy(c).multiplyScalar(.75+.5*v7(e.x*.5,e.y*.8))).lerp(l,i)})}function i9(e,t,n=e,r=.16){let i=e=>{let t=Math.floor(e*4)%4,n=(e*4-Math.floor(e*4))*2-1,[r,i]=[[n,1],[1,-n],[-n,-1],[-1,n]][t];return[r,i,Math.abs(n)]};return b7([(a=>S7(64,7,(o,s,c)=>{let[l,u,d]=i(o),f=.34+.6599999999999999*(1-s),p=d**4*r*e*(1-s)**2.5;c.set(l*e*f/2*(1+d**6*.05*(1-s)),t*s**1.55+p-a,u*n*f/2*(1+d**6*.05*(1-s)))}))(0),$(e*.34*1.02,t*.16,n*.34*1.02,0,t*1.02)])}var a9=(e,t)=>h4(256,64,n=>{n.fillStyle=e,n.fillRect(0,0,256,64);for(let e=0;e<256;e+=8){let r=n.createLinearGradient(e,0,e+8,0);r.addColorStop(0,t),r.addColorStop(.5,`rgb(255 255 255/.16)`),r.addColorStop(1,t),n.fillStyle=r,n.fillRect(e,0,8,64)}n.fillStyle=t;for(let e=0;e<64;e+=9)n.fillRect(0,e,256,2);n.fillStyle=`#ffcf7a`,n.fillRect(0,62,256,2)},[1,1]);function o9(e,t=9){let[n,r]=[e(0,50),e(0,50)],i=new sp(1,t*2,t),a=i.attributes.position,o=new V;for(let e=0;e<a.count;e++){o.fromBufferAttribute(a,e);let t=.72+.62*y7(o.x*1.4+o.z*.8+n,o.y*1.4-o.z*.9+r,3);a.setXYZ(e,o.x*t,o.y*t,o.z*t)}let s=i.toNonIndexed();return s.computeVertexNormals(),s}function s9(e){let t=new pd;return e.forEach(([e,n],r)=>r?t.lineTo(e,n):t.moveTo(e,n)),new ap(t)}var c9=(e,t,n,r=0,i=1,a=i)=>new gi().makeRotationY(r).scale(new V(i,a,i)).setPosition(e,t,n);function l9(e,t,n=1.6){let r=new Ts;r.setAttribute(`position`,new cs(new Float32Array(e.flatMap(([e,t,n])=>[e,t,n])),3)),r.setAttribute(`wide`,new cs(new Float32Array(e.map(e=>e[3])),1));let i=new vp({transparent:!0,depthWrite:!1,blending:2,uniforms:{tint:{value:new U(t).multiplyScalar(n)},high:{value:800},t:{value:0},blink:{value:0}},vertexShader:`attribute float wide; uniform float high,t,blink; varying float on; void main(){ vec4 p=modelViewMatrix*vec4(position,1.); on=mix(1.,smoothstep(.1,.4,sin(t*2.2+position.x*3.)),blink); gl_PointSize=wide*high*projectionMatrix[1][1]/-p.z*.5; gl_Position=projectionMatrix*p; }`,fragmentShader:`uniform vec3 tint; varying float on; void main(){ float d=length(gl_PointCoord-.5)*2.; float a=exp(-d*d*9.)+.9*smoothstep(.2,.12,d); gl_FragColor=vec4(tint*a*on*smoothstep(1.,.7,d),1.); }`}),a=new wl(r,i);return a.frustumCulled=!1,a.onBeforeRender=e=>{i.uniforms.high.value=e.getRenderTarget()?.height??e.domElement.height},a}function u9(e,t,n,r,i,a,{bright:o=1,add:s=!0}={}){let c=new vp({transparent:!0,depthWrite:!s,side:2,...s?{blending:2}:{},uniforms:{t:a,tint:{value:new U(n).multiplyScalar(o)},deep:{value:new U(r).multiplyScalar(o)},much:{value:1}},vertexShader:`varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 v; uniform float t,much; uniform vec3 tint,deep; float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
  float n(vec2 p){ vec2 i=floor(p),k=fract(p); k=k*k*(3.-2.*k); return mix(mix(h(i),h(i+vec2(1,0)),k.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),k.x),k.y); }
  float fb(vec2 p){ return n(p)*.55+n(p*2.1+3.)*.3+n(p*4.3+9.)*.15; } void main(){ vec3 c=vec3(0.); float a=1.; ${i} gl_FragColor=vec4(${s?`c*a*much,1.`:`c,a*much`}); }`});return new W(new rp(e,t),c)}var d9=`float f=fb(vec2(v.x*5.+t*.02,v.y*3.)+fb(v*7.-t*.015)); a=smoothstep(.42,.85,f)*smoothstep(0.,.3,v.y)*smoothstep(1.,.6,v.y)*smoothstep(0.,.1,v.x)*smoothstep(1.,.9,v.x); c=mix(deep,tint,smoothstep(.45,.9,f));`,f9=`float q=v.x*26.; float lane=n(vec2(q,v.y*1.2+t*1.25))*.5+n(vec2(q*2.6,v.y*3.+t*2.1))*.32+n(vec2(q*6.,v.y*7.+t*3.1))*.18;
  float edge=smoothstep(0.,.14,v.x+(n(vec2(v.y*9.+t,1.))-.5)*.1)*smoothstep(1.,.86,v.x+(n(vec2(v.y*9.+t,7.))-.5)*.1); c=mix(deep,tint,smoothstep(.3,.75,lane)); c+=vec3(.8)*smoothstep(.66,.84,lane); c+=vec3(.55)*smoothstep(.22,0.,v.y); a=edge;`,p9=`float f=fb(vec2(v.x*4.+t*.05,v.y*2.-t*.04)); vec2 q=(v-.5)*2.; a=smoothstep(.25,.8,f)*pow(max(0.,1.-dot(q,q)),1.4); c=mix(deep,tint,f);`,m9=(e,t=1,n={})=>{let r=new uc({color:e,...n});return r.color.multiplyScalar(t),r},h9=(e,t,n,r=0,i=0,a=0)=>{let o=new W(t,n);return o.position.set(r,i,a),e.add(o),o},g9=(e,t)=>h9(e,new rp(110,44),new uc({map:h4(1024,410,t),fog:!1}),0,12,-70);function _9(e,t,n,r){let i=new fl(t,n,r.length);return r.forEach((e,t)=>i.setMatrixAt(t,e)),i.frustumCulled=!1,e.add(i),i}var v9=(e,t,n,r=1,i=r,a=r)=>new gi().makeScale(r,i,a).setPosition(e,t,n);function y9(e,t){e.strokeStyle=t;let[n,r]=[e.canvas.width/2,e.canvas.height/2];for(let[t,i]of[[190,9],[168,3]])e.lineWidth=i,e.beginPath(),e.arc(n,r,t,0,Math.PI*2),e.stroke()}function b9(e,t,n,r){let i=h4(64,64,e=>{let t=e.createLinearGradient(0,0,0,64);t.addColorStop(0,`#fff`),t.addColorStop(1,`#000`),e.fillStyle=t,e.fillRect(0,0,64,64);let n=e.createLinearGradient(0,0,64,0);for(let[e,t]of[[0,1],[.35,0],[.65,0],[1,1]])n.addColorStop(e,`rgb(0 0 0/${t})`);e.fillStyle=n,e.fillRect(0,0,64,64)});return new W(new rp(e,t),m9(n,r,{map:i,transparent:!0,blending:2,depthWrite:!1,side:2,fog:!1}))}function x9(e){let t=new pd;t.moveTo(0,0);let n=(n,r,i)=>{for(let a=1;a<=12;a++){let o=r+(i-r)*(a/12);t.lineTo(n*e*Math.sin(Math.PI*o**.72),o)}};n(1,0,1),n(-1,1,0);let r=new ap(t),i=r.attributes.position;for(let e=0;e<i.count;e++)i.setZ(e,i.getY(e)**2*.42-Math.abs(i.getX(e))*.35);return r.computeVertexNormals(),r}function S9(e,t,n,r,i,a){let o=(t,o,s)=>{let c=new iu(t,o,t/e*n),l=c.attributes.uv,[u,d]=[Math.floor(a(0,8))/8,Math.floor(a(0,16))/16];for(let e=0;e<l.count;e++){let n=e>=8&&e<16;l.setXY(e,n?.001:u+l.getX(e)*Math.max(1,Math.round(t*2.2))/8,n?.001:d+l.getY(e)*Math.max(1,Math.round(o*2))/16)}return c.translate(r,s+o/2,i)},s=[o(e,t,-6)],c=a();c<.45&&s.push(o(e*.68,t*.18,t-6)),c<.2&&s.push(o(e*.4,t*.14,t*1.18-6));let l=t*(c<.2?1.32:c<.45?1.18:1)-6,u=e=>{let t=e.attributes.uv;for(let e=0;e<t.count;e++)t.setXY(e,.001,.001);return e};return c>.3&&c<.75&&s.push(u(x7(e*.018,t*.22,r+e*a(-.2,.2),l+t*.11,i,5))),c>.6&&s.push(u($(e*.3,.5,n*.4,r+e*.2,l+.25,i)),u($(e*.16,.8,n*.3,r-e*.24,l+.4,i))),{g:b7(s),top:l}}var C9=[function(){let[e,t]=[new H,new H],n=_4(7),r={value:0};g9(e,e=>{v4(e,[`#070618`,`#15103e`,`#3a2180`,`#9a3f9e`,`#ff8a82`]),e.fillStyle=`#fff`;for(let t=0;t<260;t++){e.globalAlpha=n(.2,1);let t=n(.4,1.7);e.fillRect(n(0,1024),n(0,200),t,t)}e.globalAlpha=1}),h9(e,new ou(3.4,56),m9(`#ffffff`,1.35,{fog:!1,map:h4(256,256,e=>{e.fillStyle=`#ffeccf`,e.fillRect(0,0,256,256);for(let t=0;t<26;t++)e.fillStyle=`rgb(206 160 150/${n(.1,.34)})`,e.beginPath(),e.ellipse(n(20,236),n(20,236),n(6,44),n(6,34),n(0,3),0,7),e.fill()})}),15,19,-66),h9(e,new ou(8,48),m9(`#ffb9a0`,.14,{fog:!1,transparent:!0,blending:2}),15,19,-65);let i=u9(96,15,`#ff9fc0`,`#6a2f8e`,d9,r,{bright:.5});i.position.set(0,13,-64),e.add(i);let a=[];for(let[t,i,o,s,c,l]of[[-54,`#5a3fa0`,1.05,30,9,21],[-39,`#2c1f62`,1.35,22,7,15],[-27,`#150f36`,1.5,15,5,9.4]]){let u=h4(256,512,e=>{e.fillStyle=i,e.fillRect(0,0,256,512);for(let t=0;t<16;t++){let r=n()<.3;for(let a=0;a<8;a++){let o=n()<(r?.62:.2),s=e.createLinearGradient(0,t*32+6,0,t*32+27),c=o?[`#ffdc9a`,`#ffc46a`,`#ffe9c4`,`#9fdcff`,`#ff9ad2`][Math.floor(n(0,4.6))]:`#0c0824`;s.addColorStop(0,c),s.addColorStop(1,o?`#a05a50`:`#1c1444`),e.fillStyle=s,e.fillRect(a*32+5,t*32+6,22,21),e.fillStyle=i,e.fillRect(a*32+15,t*32+6,2,21),o&&n()<.3&&e.fillRect(a*32+5,t*32+6,22,n(3,12))}e.fillStyle=`rgb(255 255 255/.05)`,e.fillRect(0,t*32,256,2)}e.fillStyle=i,e.fillRect(0,510,2,2)});u.wrapS=u.wrapT=M,h9(e,Q(b7(Array.from({length:s},(e,r)=>{let i=(r/(s-1)-.5)*-t*1.62+n(-.8,.8),o=n(c,l)*(.62+Math.min(1,Math.abs(i)/(-t*.42))*.62),u=S9(n(1.7,3.3)*(-t/36),o,2.4,i,t+n(-3,3),n);return n()<.55&&a.push([i,u.top+(n()<.5?o*.2:.3),t+2,.5*(-t/30)]),u.g})),(e,t,n)=>n.setScalar(.72).lerp(new U(`#ff8ac0`),Math.max(0,.42-(e.y+6)*.055))),m9(`#ffffff`,o,{map:u,vertexColors:!0}));let d=u9(-t*2.4,9,`#ff7ab8`,`#7a3ad0`,p9,r,{bright:.2});d.position.set(0,.5,t+5),e.add(d)}let o=l9(a,`#ff3b4e`,2.2);o.material.uniforms.blink.value=1,e.add(o);let s=[-15,7].map(t=>{let n=b9(5,46,`#b9a8ff`,.34);return n.geometry.rotateZ(Math.PI).translate(0,23,0),n.position.set(t,-4,-44),e.add(n),n}),c=[[4.6,-33,1,`#fff0d8`],[5.3,-35,-1,`#ff4a5e`],[8.4,-47,1,`#bfe6ff`],[1.9,-24.5,-1,`#ff6a50`]].map(([t,r,i,a],o)=>{let s=new fl(new iu(.34,.07,.1),m9(a,2.6,{fog:!1}),18);return s.frustumCulled=!1,e.add(s),{mesh:s,y:t,z:r,way:i,wide:-r*.95,speed:1.6+o*.5,spots:Array.from({length:18},()=>n())}}),l=_6({color:`#241a4c`,shine:0,rim:0});h9(e,b7([$(60,.3,.9),...Array.from({length:9},(e,t)=>$(.34,9,.5,(t-4)*6.2,-4.6))]),l,0,2.5,-22);let u=h9(e,b7(Array.from({length:4},(e,t)=>$(4.5,1.05,.9,t*4.7))),m9(`#ffffff`,1.05,{fog:!1,map:h4(256,64,e=>{e.fillStyle=`#3c2f78`,e.fillRect(0,0,256,64),e.fillStyle=`#ff5cb0`,e.fillRect(0,50,256,4);for(let t=8;t<248;t+=30){e.fillStyle=`#ffe9b8`,e.fillRect(t,14,24,24),e.fillStyle=`#6a3a6a`;for(let r=0;r<3;r++)n()<.6&&(e.beginPath(),e.arc(t+5+r*7,34,4,0,7),e.fill())}})}),0,3.2,-22),d=(t,n,r,i,a,o,s=!1)=>{let c=s?[...t]:[t],l=h4(256,256*(s?c.length*.62:1),e=>{e.font=`700 150px "Chakra Petch", monospace`,e.textAlign=`center`,e.textBaseline=`middle`,e.lineJoin=`round`,e.shadowColor=`#fff`,e.shadowBlur=22,e.strokeStyle=`#fff`,e.lineWidth=7,c.forEach((t,n)=>{for(let r=0;r<2;r++)e.strokeText(t,128,s?84+n*158:132)}),s&&(e.lineWidth=9,e.strokeRect(24,10,208,e.canvas.height-20))});return h9(e,new rp(o,o*(s?c.length*.62:1)),m9(a,2.4,{map:l,transparent:!0,blending:2,depthWrite:!1,fog:!1}),n,r,i)},f=[d(`{ }`,3.6,4.9,-12.4,`#ff5cb0`,2.1),d(`;`,6.1,3.1,-12.4,`#5ce1ff`,1.8),d(`=>`,8.6,5.2,-20,`#ffd257`,2.4),d(`!=0`,11.4,3.4,-23,`#ff5c7a`,2.2,!0),d(`&&`,-9.6,5.9,-21,`#7dffd0`,2.2),d(`λ::`,-2.6,4.2,-24,`#b58cff`,1.9,!0)],p=0,m=_6({vertexColors:!0,shine:0,rim:0});h9(e,b7([Q(new su(1,1.06,2,40,12),(e,t,n)=>n.set(`#6b4a70`).multiplyScalar(.62+.5*(Math.floor(Math.atan2(e.z,e.x)*6.4)*7.3%1+1)%1*.6+(Math.abs(e.y%.62)<.05?-.3:0))),...[0,1,2].map(e=>Q(new cu(1.3-e*.36,.62,28,1,!0).translate(0,1.24+e*.25,0),e%2?`#4a3468`:`#3c2a58`)),...[-.72,.1,.8].map(e=>Q(x7(1.07,.06,0,e,0,40),`#241a3a`)),...[[-.7,.7],[.7,.7],[-.7,-.7],[.7,-.7]].map(([e,t])=>Q($(.13,3.2,.13,e,-2.5,t),`#2c2146`)),...[-1,1].map(e=>Q(new iu(.07,2.2,.07).rotateZ(e*.72).translate(0,-2.1,.72),`#2c2146`)),...Array.from({length:12},(e,t)=>Q($(.34,.035,.05,1.02,-3.4+t*.4,.3),`#8a78b8`))]),m,-7.6,3.5,-13);let h=[[5,.9,-11.6],[7.6,1.35,-12.4]].map(([t,n,r])=>(h9(e,b7([Q($(1.6,1.5,1.2),`#5a4a86`),...Array.from({length:7},(e,t)=>Q($(1.5,.04,.06,0,-.6+t*.07,.62),`#2b2150`)),Q(x7(.05,2.4,.6,-1.3,.4),`#3a2d66`)]),m,t,n,r),h9(e,new ou(.52,28),m9(`#0c0820`,1),t,n+.16,r+.606),h9(e,b7(Array.from({length:5},(e,t)=>new rp(.17,.44).translate(0,.25,0).rotateZ(t/5*Math.PI*2))),m9(`#a99ae0`,.9,{side:2}),t,n+.16,r+.63)));h9(e,b7([Q(x7(.05,6,0,0,0,6),`#2c2146`),...[.6,1.1,1.5,1.8].map((e,t)=>Q($(1.5-t*.3,.05,.05,0,e+.9),`#2c2146`)),Q(new sp(.62,20,8,0,Math.PI*2,0,1.1).rotateX(1.15).translate(.5,.3,.2),`#8e7fc4`)]),m,9.4,2.6,-13);let g=[];h9(e,b7([[-9,6.7,-2.4,5.9,1.1],[-2.4,5.9,4.4,6.1,1.2],[4.4,6.1,10,7,1]].map(([e,t,n,r,i])=>{let a=a=>new V(e+(n-e)*a,t+(r-t)*a-i*4*a*(1-a),-11.4);for(let e=1;e<11;e++){let t=a(e/11);g.push([t.x,t.y-.12,t.z,.62])}return new lp(new yu(Array.from({length:9},(e,t)=>a(t/8))),24,.018,4)})),m9(`#150e2c`));let _=l9(g,`#ffc98a`,1.5);e.add(_);let v=[-5.6,6.4].map(t=>{let n=u9(3,4.4,`#d8b8ff`,`#7a4ab8`,`vec2 p=vec2((v.x-.5)*2.,v.y); float f=fb(vec2(p.x*1.6,p.y*2.-t*.5)); a=smoothstep(.35,.8,f)*(1.-v.y)*smoothstep(0.,.15,v.y)*smoothstep(.2+p.y*.8,0.,abs(p.x)); c=mix(deep,tint,f);`,r,{bright:.5});return n.position.set(t,3.2,-11.8),e.add(n),n}),y=new dh(`#ff8ac8`,1.3);y.position.set(3,1.5,-2);let b=new dh(`#8fb4ff`,1);b.position.set(-4,6,5),e.add(new ym(`#8f7bff`,`#ff8fb0`,1.3),y,b);let x=new gi;return{far:e,near:t,fog:new Ea(`#7a3f9e`,26,112),edge:`#a970ff`,light:{key:{color:`#ffeee2`,power:104,at:[-3,6.6,6.6],wide:.84,soft:.6},sky:`#7a74ff`,ground:`#7a2a86`,ambient:.34,pool:{color:`#ff7fb4`,power:.1,at:[.5,.5],wide:.3,tall:.46,dark:.46,lamp:120},edges:[`#ff2f9a`,`#25b8ff`],mist:.5,lamps:[{color:`#ff2f9a`,power:3,at:[-5.6,1.7,-.6]},{color:`#22b4ff`,power:3,at:[5.6,1.7,-.6]}],beams:.1,rays:.5,grade:{low:`#1c0a4a`,high:`#ffd9c8`}},show:u7(),fans:`people`,floor:{mirror:.42,map:h4(1024,512,e=>{e.fillStyle=`#1c1538`,e.fillRect(0,0,1024,512);for(let t=0;t<1024;t+=64)for(let r=0;r<512;r+=64){let i=n(0,16);e.fillStyle=`rgb(${30+i} ${24+i*.6} ${68+i*1.5})`,e.fillRect(t+1.5,r+1.5,61,61),e.fillStyle=`rgb(190 170 255/.07)`,e.fillRect(t+1.5,r+1.5,61,2);for(let i=0;i<3;i++)e.fillStyle=`rgb(8 4 24/${n(.06,.2)})`,e.beginPath(),e.ellipse(t+n(8,56),r+n(8,56),n(3,20),n(2,12),n(0,3),0,7),e.fill()}y9(e,`rgb(190 150 255/.5)`)})},weather:{kind:`ember`,color:`#ffb98a`,n:110,size:.05,fall:-.18,drift:.2,lit:!0},tick(e,t,{lamps:n}){r.value=e,p=Math.max(0,p-t*1.6);let i=t=>Math.sin(e*(t+2)*1.3)+Math.sin(e*11+t*5)>-1.75&&!(p>.15&&Math.sin(e*18+t*2)>.1);f.forEach((e,t)=>{e.visible=i(t)}),_.material.uniforms.tint.value.set(`#ffc98a`).multiplyScalar(p>.3?.35:1.5),o.material.uniforms.t.value=e,n.forEach((e,t)=>{e.intensity=3*(i(t+6)?1:.15)}),s.forEach((t,n)=>{t.rotation.z=Math.sin(e*.31+n*2.4)*.5}),h.forEach((t,n)=>{t.rotation.z=-e*(7+n*2)}),v.forEach((t,n)=>{t.position.x=[-5.6,6.4][n]+Math.sin(e*.3+n)*.2}),u.position.x=e*9%150-60;for(let{mesh:t,y:n,z:r,way:i,wide:a,speed:o,spots:s}of c)s.forEach((s,c)=>t.setMatrixAt(c,x.makeTranslation(((s+e*o/a/2)%1-.5)*2*a*i,n+Math.sin(s*40)*.16,r))),t.instanceMatrix.needsUpdate=!0},react(e){p=Math.max(p,e)}}},function(){let[e,t]=[new H,new H],n=_4(21),r={value:0};g9(e,e=>v4(e,[`#3c1450`,`#8e2a62`,`#e65a50`,`#ff9f5c`,`#ffdca0`])),h9(e,new ou(5.4,64),m9(`#ffe2a6`,1.9,{fog:!1}),0,9.4,-68);for(let[t,n]of[[8,.2],[14,.16],[24,.1]])h9(e,new ou(t,56),m9(`#ff9d4c`,n,{fog:!1,transparent:!0,blending:2,depthWrite:!1}),0,9.4,-67);let i=u9(100,17,`#ffcf8a`,`#d0405c`,d9,r,{bright:.55});i.position.set(0,14,-66),e.add(i);for(let[t,n,i,a]of[[-62,`#c96a78`,13,1.3],[-53,`#a04468`,9,4.1],[-44,`#74305e`,6.4,7.7],[-36,`#4c1e4c`,4.4,11.2]]){let o=[[-62,-10]];for(let e=-62;e<=62;e+=.5){let n=Math.max(0,1-Math.abs(e+13)/19)**1.35*(t===-62?1.25:0),r=t>-50?Math.abs(Math.sin(e*5.1+a))*.34*y7(e,a)*2:0;o.push([e,i*(.16+.95*y7(e*.075+a,a,5)*(t===-62?.6:1))+n*12+r-2])}o.push([62,-10]),h9(e,s9(o),m9(n),0,0,t);let s=u9(-t*2.3,7,`#ffc890`,`#ff7a58`,p9,r,{bright:.5});s.position.set(Math.sin(a)*6,1.2,t+3),e.add(s)}h9(e,s9([[-3.1,0],[-1.8,2],[-1,3.1],[-.3,3.6],[.4,3.45],[1,3],[2.1,1.7],[3.3,0],[2,.7],[1.2,.4],[.5,1.1],[-.3,.5],[-1.2,1.1],[-2,.5]]),m9(`#ffe0c4`,1.05),-13,15.2,-61.9);let a=_6({vertexColors:!0,shine:0,rim:0}),[o,s]=[`#d0392f`,`#34102a`],c=(e,t,n,r)=>b7(Array.from({length:24},(i,a)=>{let o=(a+.5)/24*2-1;return $(e/24+.01,t*(1+Math.abs(o)**3*.3),n,o*e/2,Math.abs(o)**2.4*r)}));h9(e,b7([...[-3.5,3.5].flatMap(e=>[Q(x7(.4,8,e*1.02,2.4,0,24,.31),o),Q(x7(.47,.9,e*1.05,-1.2,0,24),s),Q(x7(.4,.14,e,5.5,0,24),s),Q($(.24,.5,.9,e*1.13,4.55),`#a82630`)]),Q(c(9,.46,.44,.02),o).translate(0,4.55,0),Q(c(10.6,.44,.72,.34),o).translate(0,5.8,0),Q(c(11.4,.26,1.05,.44),s).translate(0,6.14,0),Q($(.9,.95,.2,0,5.2,.2),s),Q($(.7,.75,.04,0,5.2,.32),`#ffcf6a`)]),a,0,0,-17);let l=new yu(Array.from({length:9},(e,t)=>{let n=t/8;return new V(-3.3+n*6.6,4.3-2.6*n*(1-n),.35)}));h9(e,T7(l,(e,t)=>(.07+.1*Math.sin(Math.PI*e))*(1+.16*Math.sin(t*3+e*90)),90,9),_6({color:`#e0b466`,shine:0,rim:0}),0,0,-17);let u=_9(e,s9([[0,0],[.16,0],[.16,-.2],[.28,-.2],[.28,-.42],[.4,-.42],[.4,-.66],[.2,-.66],[.2,-.48],[.08,-.48],[.08,-.26],[0,-.26]]),m9(`#fff4e0`,1.1,{side:2}),[.18,.38,.62,.82].map(e=>{let t=l.getPoint(e);return c9(t.x-.1,t.y-.1,-16.6,0,1.15)})),d=_6({map:a9(`#4a2044`,`rgb(20 4 24/.55)`),side:2,shine:0,rim:0}),f=[],p=(t,n,r,i,o)=>{let s=[],c=[];for(let e=0;e<r;e++){let r=i*(1-e*.13),a=e*o;s.push(Q($(r*.56,o*.72,r*.56,0,a+o*.32),`#8f2230`),Q($(r*.62,.1,r*.62,0,a+.1),`#e8a04a`));for(let e=-2;e<=2;e++)s.push(Q($(.09,o*.72,.09,e/2*r*.27,a+o*.32,r*.29),`#4a1226`));for(let e=-1;e<=1;e+=2)s.push(Q($(r*.1,o*.3,.03,e*r*.135,a+o*.36,r*.285),`#ffd98a`)),f.push([t+e*r*.135,a+o*.36-1.4,n+r*.33,1]);c.push(i9(r*1.16,o*.34,r*1.16,.1).translate(0,a+o*.72,0))}let l=r*o;for(let e=0;e<6;e++)s.push(Q(x7(.2-e*.022,.07,0,l+.35+e*.2,0,14),`#ffc760`));s.push(Q(x7(.035,1.9,0,l+.9,0,8),`#ffc760`));for(let[r,i]of[[s,a],[c,d]])h9(e,b7(r),i,t,-1.4,n).rotation.y=t<0?.32:-.34};p(-12.4,-25,5,6.4,2),p(12.6,-26,2,8.6,2.6),e.add(l9(f,`#ffb45c`,.7));let m=_6({color:`#4a2636`,shine:0,rim:0}),h=[],g=[],_=(e,t)=>g.push(T7(new yu(e.map(e=>new V(...e))),(e,n)=>t*(1-e*.72)*(1+.14*Math.sin(n*3+e*7)+.1*Math.sin(n*7-e*19)),20,10));for(let[e,t,n,r]of[[-7.4,-13.6,1.05,1],[7.7,-14,1.1,-1],[-5.6,-20,.8,1],[5.9,-20.5,.85,-1]]){let i=(i,a,o)=>[e+i*n*r,a*n-1.5,t+o*n];_([i(-.4,0,0),i(.1,1.5,0),i(-.3,2.8,.2),i(.5,4.2,0)],.42*n),_([i(-.2,2.4,.1),i(-1.3,3.5,.3),i(-2.4,4.2,.2)],.22*n),_([i(.1,3,.1),i(1.5,3.9,.4),i(2.9,4.1,.5)],.2*n),_([i(.4,3.9,0),i(1.1,5.1,-.2),i(1.5,6,0)],.16*n);for(let[e,t,r,a]of[[-2.4,4.6,.2,1.15],[-1.2,5.2,.3,1.3],[.2,5.7,0,1.45],[1.6,6.1,0,1.2],[1.5,4.9,.5,1.2],[2.9,4.5,.5,1.15],[3.7,3.9,.7,.8],[-3.2,3.9,.3,.75],[.6,4.6,.9,.9]]){let[o,s,c]=i(e,t,r);h.push({x:o,y:s,z:c,r:a*n,flat:.62})}}h9(e,b7(g),m),h9(e,e9(h,{n:46,size:.44,top:`#ffd2de`,deep:`#c23f78`},n),t9(E7(`petal`,n),r,.045));let v=[Q($(.7,.16,.7,0,.08),`#8a6a7c`),Q(x7(.15,1,0,.66,0,12,.12),`#9a7a8a`),Q($(.56,.12,.56,0,1.2),`#8a6a7c`),...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([e,t])=>Q($(.08,.4,.08,e*.18,1.45,t*.18),`#8a6a7c`)),Q(i9(.92,.34,.92,.12).translate(0,1.64,0),`#6a4a60`),Q($(.3,.34,.3,0,1.45),`#ffe2a0`),Q(new sp(.1,12,8).translate(0,2.06,0),`#8a6a7c`)],y=[[-3.9,-12.6],[3.9,-12.6],[-2.6,-22],[2.6,-22],[-10.5,-17],[10.5,-17]];_9(e,b7(v),a,y.map(([e,t])=>c9(e,-.5,t,0,1.25)));let b=l9(y.map(([e,t])=>[e,1.3,t+.3,1.9]),`#ffae52`,1.1);e.add(b),_9(e,o9(n),_6({color:`#6a3f58`,flatShading:!0,shine:0,rim:0}),Array.from({length:16},()=>c9(n(4.6,13)*(n()<.5?-1:1),-.7,n(-20,-14),n(0,6),n(.3,.9),n(.25,.6))));let x=new dh(`#ffb060`,1.5);x.position.set(0,4,-3);let S=new dh(`#ff9ac0`,.9);S.position.set(-3,5,6),e.add(new ym(`#ffc08a`,`#7a2a58`,1.15),x,S);let C=[-5.6,-2.6,.6,3.6].map((e,n)=>{let r=b9(1.5+n%2,8,`#ffb768`,.07);return r.position.set(e,2.4,-3.6-n*.2),r.rotation.z=-.62,t.add(r),r}),w=0,T=new uc({map:h4(256,128,e=>{v4(e,[`#d8502a`,`#ffb45e`,`#fff0c0`,`#ffc873`,`#e06a34`]),e.fillStyle=`rgb(170 50 20/.42)`;for(let t=6;t<128;t+=10)e.fillRect(0,t,256,1.6);e.strokeStyle=`rgb(120 20 20/.8)`,e.lineCap=`round`;for(let t of[64,192])e.lineWidth=7,e.beginPath(),e.arc(t,64,22,.4,5.6),e.stroke()})}),E=_6({color:`#3a1026`,shine:.4}),D=_6({color:`#d0392f`,shine:0}),O=[-6.4,-4.9,4.9,6.4].map((e,n)=>{let r=new H;r.position.set(e,5.4,-5.2);let i=-2.5-n%2*.35;h9(r,new su(.012,.012,2.2,6),E,0,-1.1);let a=h9(r,new sp(.36,32,24),T,0,i);return a.scale.y=1.16,a.rotation.y=-Math.PI/2,h9(r,b7([x7(.17,.08,0,i+.41,0,18),x7(.17,.08,0,i-.41,0,18)]),E),h9(r,b7([x7(.022,.2,0,i-.54,0,8),x7(.03,.26,0,i-.76,0,8,.05)]),D),t.add(r),r});return{far:e,near:t,fog:new Ea(`#e8705a`,32,130),edge:`#ff8a4c`,light:{key:{color:`#ffdcb4`,power:110,at:[-4.6,5.4,6.2],wide:.84,soft:.6},sky:`#c06a9a`,ground:`#6a2048`,ambient:.32,pool:{color:`#ffb04a`,power:.34,at:[.5,.56],wide:.26,tall:.5,dark:.5,lamp:210},edges:[`#ff9a3c`,`#a24dff`],mist:.8,lamps:[{color:`#ff8a3c`,power:9,at:[-5,2.9,-3.4]},{color:`#ff8a3c`,power:9,at:[5,2.9,-3.4]}],beams:0,rays:.95,grade:{low:`#3a0a3c`,high:`#ffe0a8`}},show:d7(),fans:`cats`,floor:{mirror:.24,map:h4(1024,512,e=>{for(let t=0;t<512;t+=32){let r=-n(0,200);for(;r<1024;){let i=n(180,340),a=n(0,26);e.fillStyle=`rgb(${104+a} ${50+a*.6} ${42+a*.5})`,e.fillRect(r,t,i-2,30),e.strokeStyle=`rgb(40 12 20/.2)`,e.lineWidth=1;let o=n()<.35?r+n(30,i-30):-999;for(let n=0;n<6;n++){e.beginPath();for(let a=r;a<r+i-2;a+=8){let r=Math.exp(-(((a-o)/18)**2))*(n-2.5)*3;e.lineTo(a,t+3+n*4.8+r+Math.sin(a*.03+n)*.8)}e.stroke()}e.fillStyle=`rgb(255 200 150/.07)`,e.fillRect(r,t,i-2,2),r+=i}}y9(e,`rgb(255 190 120/.42)`)})},weather:{kind:`petal`,color:`#ffc0d4`,n:150,size:.11,fall:.42,drift:.7,lit:!1},tick(e,t,{lamps:n}){r.value=e+w*2,w=Math.max(0,w-t*.6),O.forEach((t,n)=>{t.rotation.z=Math.sin(e*1.1+n*1.9)*.07+Math.sin(e*7+n)*.42*w**2}),n.forEach((t,n)=>{t.intensity=9+Math.sin(e*5+n*3)*1.5}),C.forEach((t,n)=>{t.material.opacity=.75+Math.sin(e*.5+n*1.7)*.25}),u.position.z=Math.sin(e*1.6)*.05,b.material.uniforms.tint.value.set(`#ffae52`).multiplyScalar(1+Math.sin(e*6)*.12)},react(e){w=Math.max(w,e)}}},function(){let[e,t]=[new H,new H],n=_4(33),r={value:0};g9(e,e=>v4(e,[`#030a16`,`#072040`,`#0a3460`,`#135a90`,`#08243f`]));let i=h4(256,512,e=>{e.fillStyle=`#0c1a2c`,e.fillRect(0,0,256,512);for(let t=6;t<506;){let r=[14,14,22,30][Math.floor(n(0,4))],i=e.createLinearGradient(0,t,0,t+r);i.addColorStop(0,`#35567a`),i.addColorStop(.2,`#1e3652`),i.addColorStop(1,`#101f34`),e.fillStyle=i,e.fillRect(16,t,224,r-2);let a=n();if(e.fillStyle=`#081222`,a<.45)for(let n=60;n<200;n+=14)e.fillRect(n,t+3,11,r-8);else if(a<.8)for(let n=60;n<220;n+=5)for(let i=3;i<r-4;i+=5)e.fillRect(n,t+i,3,3);else{e.fillStyle=`#0b3a5a`,e.fillRect(70,t+3,90,r-8),e.fillStyle=`#5ae0ff`;for(let i=0;i<7;i++)e.fillRect(74+i*12,t+r-7-n(1,r-12),8,2)}e.fillStyle=`#6f8fb0`,e.fillRect(22,t+3,4,r-8),e.fillRect(230,t+3,4,r-8),t+=r}e.fillStyle=`#48688c`,e.fillRect(0,0,10,512),e.fillRect(246,0,10,512)}),a=[],o=[],s=[];for(let e of[-1,1])for(let t=0;t<11;t++){let[r,i]=[e*(6.3+t*.1),-9.4-t*3.7];a.push(new rp(3.2,9).rotateY(-e*Math.PI/2).translate(r,3.1,i)),s.push($(.2,9.3,.16,r-e*.06,3.1,i+1.72),$(.34,.2,3.5,r-e*.1,7.7,i));for(let t=-1.2;t<7.3;t+=.27)for(let a of[-1.28,-1.16,-1.04,1.12,1.26])n()<.42&&o.push(v9(r-e*.03,t,i+a,.03,.055,.075))}h9(e,b7(a),m9(`#ffffff`,1.35,{map:i})),h9(e,b7(s),_6({color:`#5a80a8`,shine:0,rim:0}));let c=_9(e,new iu(1,1,1),new uc,o),l=[`#53ffb0`,`#53ffb0`,`#4fc3ff`,`#4fc3ff`,`#ffb84d`,`#0c2238`].map(e=>new U(e).multiplyScalar(2.2));o.forEach((e,t)=>c.setColorAt(t,l[Math.floor(n(0,l.length))]));let u=b7([$(.09,10,.1,-5.9,3),$(.09,10,.1,5.9,3),$(11.9,.09,.1,0,8)]),d=Array.from({length:6},(t,n)=>h9(e,u.clone(),m9(`#63d6ff`,1.6),0,0,-11-n*7));u.dispose();let f=_6({vertexColors:!0,shine:0,rim:0});h9(e,b7([...[-3.4,3.4].flatMap(e=>[Q($(1.5,.06,46,e,6.9,-30),`#33587e`),Q($(.06,.3,46,e-.75,7,-30),`#4a78a8`),Q($(.06,.3,46,e+.75,7,-30),`#4a78a8`)]),...Array.from({length:14},(e,t)=>Q($(12,.14,.14,0,8.3,-9-t*3.4),`#22405f`))]),f),h9(e,b7([`#ff9b3d`,`#38d6ff`,`#7dffb4`,`#b48cff`].flatMap((e,t)=>[0,1,2].map(r=>{let i=r%2?1:-1,[a,o]=[i*(2.9+t*.28),-9.6-r*4.4-t*.5],s=n(.5,1.7);return Q(new lp(new yu([new V(a,7,o+2),new V(a+i*.4,7-s,o+.6),new V(a+i*1.3,6.3-s,o),new V(a+i*2.9,5.4,o-.4)]),26,.045,6),e)}))),f);let p=u9(5.6,24,`#c8f6ff`,`#1a8ce0`,`vec2 p=vec2((v.x-.5)*2.,v.y); float w=sqrt(max(0.,1.-p.x*p.x)); float a1=asin(clamp(p.x,-1.,1.))*1.6;
    float f=fb(vec2(a1*1.5,p.y*7.-t*.9))*.7+fb(vec2(a1*3.-t*.3,p.y*16.-t*2.6))*.5; float helix=smoothstep(.09,0.,abs(p.x-sin(p.y*26.-t*2.2)*.62))+smoothstep(.09,0.,abs(p.x+sin(p.y*26.-t*2.2)*.62));
    c=mix(deep,tint,smoothstep(.35,.95,f))+vec3(.7,1.,1.)*helix*.9; a=(.3+f*.9)*w+smoothstep(.9,1.,abs(p.x))*step(abs(p.x),1.)*.7;`,r,{bright:.62});p.position.set(0,6,-50),e.add(p),h9(e,new rp(26,30),m9(`#3aa8ff`,.13,{transparent:!0,blending:2,depthWrite:!1,fog:!1,map:h4(64,64,e=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,`#fff`),t.addColorStop(1,`#000`),e.fillStyle=t,e.fillRect(0,0,64,64)})}),0,6,-49);let m=[0,1,2,3].map(t=>{let n=3.7+t%2*.7,r=[new cp(n,.13,10,64).rotateX(Math.PI/2),...Array.from({length:8},(e,t)=>$(.5,.5,.9,Math.cos(t*.785)*n,0,Math.sin(t*.785)*n))];return h9(e,b7(r),m9(t%2?`#7dffcf`:`#9fe0ff`,1.5),0,1+t*3.4,-48)});h9(e,b7([Q(x7(3.6,.9,0,-3.4,-50,32,3),`#2a4c70`),Q(x7(3,1.2,0,15,-50,32,3.8),`#2a4c70`),...[-1,1].flatMap(e=>[Q(x7(.4,18,e*6.6,6,-47,14),`#35608c`),Q(x7(.22,18,e*7.6,6,-46,12),`#26486c`)])]),f);let h=h4(256,512,e=>{e.fillStyle=`#02101f`,e.fillRect(0,0,256,512);for(let t=8;t<512;t+=16){let r=12+Math.floor(n(0,4))*14;for(e.fillStyle=`#24618a`,e.fillRect(2,t,6,7);r<230;){let i=n(10,52);if(n()<.24)break;e.fillStyle=[`#63e0ff`,`#7dffb4`,`#ffc06a`,`#9fb8ff`,`#5f86a8`][Math.floor(n(0,5))],e.fillRect(r,t,i,7),r+=i+7}}});h.wrapT=M;let g=[[-4.3,4.6,-18,.5],[4.5,5.2,-21,-.5],[-4.4,3.5,-30,.5],[4.4,3.2,-33,-.5]].map(([t,n,r,i])=>{let a=h9(e,new rp(2.1,2.9),m9(`#ffffff`,1.1,{map:h,transparent:!0,opacity:.86}),t,n,r);return a.rotation.y=i,a}),_=[[-3,-12],[3.2,-16],[0,-24]].map(([t,n],i)=>{let a=u9(9,3.4,`#9fe6ff`,`#1f6ab0`,p9,r,{bright:.34});return a.position.set(t,.4+i*.1,n),e.add(a),a}),v=_9(e,new iu(.08,.08,.7),m9(`#8ff0ff`,3),Array.from({length:30},()=>new gi)),y=Array.from({length:30},(e,t)=>({x:(t%2?1:-1)*(3.4+n(-.6,.6)),y:7.1+n(0,.3),at:n(),v:n(8,20)*(t%3?1:-1)})),b=l9(Array.from({length:12},(e,t)=>[(t%2?1:-1)*5.75,7.9,-11-Math.floor(t/2)*7,1.5]),`#6fdcff`,.9);e.add(b);let x=h9(t,new rp(.03,4.6),m9(`#5af0ff`,1.6,{transparent:!0,opacity:.55,blending:2,depthWrite:!1}),0,2.3,-1.2),S=h9(t,new rp(.05,7.4),m9(`#5af0ff`,1.8,{transparent:!0,blending:2,depthWrite:!1}),0,.008,-1);S.rotation.x=-Math.PI/2;let C=_6({color:`#3a6088`,shine:.6});for(let e of[-6.1,6.1])h9(t,b7([new su(.1,.14,1.1,14).translate(0,.55,0),new su(.16,.16,.06,14).translate(0,1.12,0)]),C,e,0,-4.2);let w=[-6.1,6.1].map(e=>h9(t,new su(.1,.12,.2,14),m9(`#53ffb0`,2),e,1.26,-4.2)),T=0,E=new U(`#ff2a2a`).multiplyScalar(2),D=new U(`#53ffb0`).multiplyScalar(2),O=new dh(`#7fd0ff`,1.5);O.position.set(0,3,-4),e.add(new ym(`#f2f4ff`,`#3a5a88`,1.9),O);let k=new gi;return{far:e,near:t,fog:new Ea(`#0c3a66`,22,90),edge:`#4fc3ff`,light:{key:{color:`#eef6ff`,power:128,at:[2.2,7.6,5.6],wide:.8,soft:.55},sky:`#3d86d8`,ground:`#0a2f58`,ambient:.3,pool:{color:`#3fb4ff`,power:.1,at:[.5,.55],wide:.26,tall:.55,dark:.55,lamp:150},edges:[`#18e0ff`,`#5a5cff`],mist:.45,lamps:[{color:`#37e0ff`,power:1.4,at:[0,1,1.2]},{color:`#ff2a2a`,power:0,at:[0,3.4,3]}],beams:0,rays:.35,grade:{low:`#02143a`,high:`#d8f6ff`}},show:f7(),fans:`ducks`,floor:{mirror:.5,map:h4(1024,512,e=>{e.fillStyle=`#0d1c30`,e.fillRect(0,0,1024,512);for(let t=0;t<1024;t+=64)for(let r=0;r<512;r+=64){let i=n(0,12);if(e.fillStyle=`rgb(${12+i} ${26+i*1.3} ${44+i*1.8})`,e.fillRect(t+3,r+3,58,58),n()<.3){e.fillStyle=`#050c18`;for(let n=10;n<56;n+=8)for(let i=10;i<56;i+=8)e.beginPath(),e.arc(t+n,r+i,2.2,0,7),e.fill()}e.fillStyle=`#5a88b0`;for(let[n,i]of[[8,8],[56,8],[8,56],[56,56]])e.fillRect(t+n-1,r+i-1,2,2)}e.strokeStyle=`#2f7fb8`,e.lineWidth=2,e.beginPath();for(let t=0;t<=1024;t+=64)e.moveTo(t,0),e.lineTo(t,512);for(let t=0;t<=512;t+=64)e.moveTo(0,t),e.lineTo(1024,t);e.stroke(),y9(e,`rgb(125 220 255/.75)`)})},weather:{kind:`bit`,color:`#7dd8ff`,n:120,size:.05,fall:-.45,drift:.05,lit:!0},tick(e,t,{lamps:n}){r.value=e,T=Math.max(0,T-t*1.3);let i=Math.sin(e*.55)*5.6;x.position.x=S.position.x=n[0].position.x=i;let a=.5+.5*Math.sin(e*15);n[1].intensity=T>0?46*T*a:0,w.forEach(e=>e.material&&e.material.color.copy(D).lerp(E,Math.min(1,T*2))),m.forEach((t,n)=>{t.position.y=1+(n*3.4+e*1.6)%13.6,t.rotation.y=e*(n%2?.5:-.4)}),d.forEach((t,n)=>t.material.color.set(`#63d6ff`).multiplyScalar(.55+1.9*Math.max(0,Math.sin(e*2.4-n*.9))**6).lerp(E,Math.min(.9,T))),g.forEach((t,n)=>{t.position.y+=Math.sin(e*.8+n*2)*.0015}),h.offset.y=-(e*.04)%1,_.forEach((t,n)=>{t.position.y=.4+Math.sin(e*.5+n)*.15}),y.forEach((t,n)=>v.setMatrixAt(n,k.makeTranslation(t.x,t.y,-52+((t.at*44+e*t.v)%44+44)%44))),v.instanceMatrix.needsUpdate=!0;for(let e=0;e<(T>.5?90:26);e++)c.setColorAt(Math.floor(Math.random()*o.length),T>.5?E:l[Math.floor(Math.random()*l.length)]);c.instanceColor.needsUpdate=!0},react(e){T=Math.max(T,e*1.3)}}},function(){let[e,t]=[new H,new H],n=_4(54),r={value:0};g9(e,e=>{v4(e,[`#02060f`,`#06142e`,`#0b2c4c`,`#17566a`,`#3f9c98`]),e.fillStyle=`#fff`;for(let t=0;t<300;t++){e.globalAlpha=n(.25,1);let t=n(.4,1.8);e.fillRect(n(0,1024),n(0,200),t,t)}e.globalAlpha=1});for(let[t,n,i,a,o,s,c]of[[104,20,0,12,-64,`#4dffb0`,`#7a5cff`],[86,18,9,15,-65,`#3df0d8`,`#c05cff`]]){let l=u9(t,n,s,c,`float x=v.x*6.; float fold=fb(vec2(x*.7+t*.05,t*.07))*1.6+x; float hem=.16+.2*fb(vec2(x*.9-t*.06,2.)); float y=(v.y-hem)/(1.-hem);
  float ray=.35+.65*n(vec2(fold*9.,t*.35))*(.6+.8*n(vec2(fold*27.,t*.6))); a=smoothstep(0.,.05,y)*exp(-max(y,0.)*3.4)*ray*(.35+1.1*n(vec2(x*.8+t*.1,5.)))*smoothstep(0.,.12,v.x)*smoothstep(1.,.88,v.x)*smoothstep(1.,.7,v.y);
  c=mix(tint,deep,smoothstep(.05,.6,y))*1.7;`,r,{bright:.95});l.position.set(i,a,o),e.add(l)}let i=_6({vertexColors:!0,shine:0,rim:0});h9(e,r9({wide:120,deep:22,tall:16,seed:3.7,low:.02},`#22456c`,`#e6f4ff`,260),i,0,-6,-56).updateMatrix(),h9(e,r9({wide:96,deep:14,tall:7,seed:9.2,low:.1},`#1d4260`,`#c9e6f6`,200),i,0,-4.6,-43);for(let[t,n,i]of[[-50,2,1],[-38,.2,.8]]){let a=u9(110*i,9,`#a8ffe8`,`#2f8fb0`,p9,r,{bright:.2});a.position.set(t===-50?-8:10,n,t),e.add(a)}let a=_6({vertexColors:!0,shine:0,rim:0,side:2}),o=[[],[],[]];for(let e=0;e<84;e++){let t=n(-36,-12.6),r=n(-1,1)*-t*.72;if(Math.abs(r)<3.4&&t>-26)continue;let i=n(.72,1.42)*(Math.abs(r)<5?.66:1);o[e%3].push(c9(r,-1.5,t,n(0,6),i,i*n(.95,1.3)))}o.forEach((t,r)=>_9(e,n9(n,[`#1f5c5c`,`#1a4f58`,`#286a5c`][r],`#eefaff`),a,t));let s=_6({vertexColors:!0,shine:0,rim:0}),c=h9(e,b7([...Array.from({length:9},(e,t)=>Q(new su(.17,.17,4.3,10).rotateZ(Math.PI/2).translate(0,.1+t*.3,1.3),t%2?`#7a4a34`:`#8a5638`)),...[-2,2].flatMap(e=>Array.from({length:9},(t,n)=>Q(new su(.17,.17,3,10).rotateX(Math.PI/2).translate(e,.25+n*.3,0),`#6d4230`))),Q($(4,2.8,2.5,0,1.3,0),`#5a3628`),...[-1,1].map(e=>Q($(2.9,.16,3.6).rotateZ(e*-.62).translate(e*1.13,3.55,0),`#4a2c26`)),...[-1,1].map(e=>Q($(2.96,.3,3.7).rotateZ(e*-.62).translate(e*1.15,3.77,0),`#f2fbff`)),Q($(.55,1.5,.55,1.2,4.4,-.3),`#7d6a70`),Q($(.66,.16,.66,1.2,5.2,-.3),`#f2fbff`),...[-1.15,1.15].flatMap(e=>[Q($(.9,.9,.08,e,1.6,1.46),`#ffd88a`),Q($(.06,.9,.12,e,1.6,1.48),`#4a2c26`),Q($(.9,.06,.12,e,1.6,1.48),`#4a2c26`),Q($(1.1,.12,.3,e,1.1,1.52),`#f2fbff`)]),Q($(.74,1.5,.1,0,.9,1.47),`#3a2420`)]),s,-6.1,-.9,-15.2);c.rotation.y=.42,e.add(l9([[-6.6,.8,-13.4,2.6],[-4.7,.8,-14.3,2.6]],`#ffb04c`,.75));let l=u9(2.6,6,`#cfeee8`,`#5fa0a8`,`vec2 p=vec2((v.x-.5)*2.,v.y); p.x+=sin(p.y*4.-t*.5)*.22*p.y; float f=fb(vec2(p.x*2.,p.y*2.6-t*.45)); a=smoothstep(.3,.75,f)*(1.-v.y)*smoothstep(0.,.08,v.y)*smoothstep(.14+p.y*.6,0.,abs(p.x)); c=mix(deep,tint,f);`,r,{bright:.55});l.position.set(-5.1,7.2,-15.2),e.add(l);let u=[[5.1,-12.6],[7.6,-15],[4,-18.5],[6,-24]];_9(e,b7([Q(x7(.07,2.6,0,1.3,0,8),`#4a3030`),Q($(.34,.1,.34,0,2.62),`#f2fbff`),Q($(.24,.3,.24,0,2.38),`#ffe0a0`)]),s,u.map(([e,t])=>c9(e,-1,t)));let d=l9(u.map(([e,t])=>[e,1.4,t+.3,1.6]),`#ffc46a`,.9);e.add(d);let f=_6({color:`#e8f7ff`,shine:0,rim:0});_9(e,new sp(1,24,12),f,Array.from({length:26},()=>{let e=n(-26,-12);return c9(n(-1,1)*-e*.7,-1.7,e,0,n(1.6,4),n(.25,.6))}));let p=new dh(`#9fd4ff`,.75);p.position.set(-4,7,6);let m=new dh(`#6affc8`,.8);m.position.set(2,6,-5),e.add(new ym(`#6f9fe0`,`#16305c`,.62),p,m),_9(t,new sp(1,28,14),_6({color:`#dceefa`,shine:.15,rim:.5}),Array.from({length:13},(e,t)=>c9((t-6)*1.05+n(-.3,.3),-.06,-4.5+n(-.15,.1),n(0,3),n(.5,.95),n(.1,.3)))),_9(t,o9(n),_6({color:`#6f93ac`,flatShading:!0,shine:.3}),[c9(-6.2,.05,-3.9,1,.42,.34),c9(6.3,.05,-4,2,.5,.38),c9(-3.9,.02,-4.4,4,.2,.18),c9(3.8,.02,-4.4,0,.24,.2)]);let h=[-5.1,5.1].map((e,i)=>{let a=_6({vertexColors:!0,shine:0,rim:.4}),o=Array.from({length:6},(e,t)=>Q(T7(new yu([new V(-.34,0,0),new V(0,.03,0),new V(.34,.2,0)]),(e,t)=>.055*(1+.14*Math.sin(t*4)),8,8).rotateY(t*1.05),(e,t,n)=>n.set(`#5b3a2a`).lerp(new U(`#ff6a1f`),Math.max(0,.75-Math.hypot(e.x,e.z)*3))));h9(t,b7(o),a,e,.05,-3.4),_9(t,o9(n,6),_6({color:`#6a7f92`,flatShading:!0,shine:0}),Array.from({length:9},(t,n)=>new gi().copy(c9(e+Math.cos(n*.7)*.46,.04,-3.4+Math.sin(n*.7)*.34,n,.11,.09))));let s=u9(1.15,1.5,`#ffb03c`,`#ff3c10`,`vec2 p=vec2((v.x-.5)*2.,v.y); float f=fb(vec2(p.x*2.2,p.y*2.-t*2.4))*.9+.1; p.x+=(fb(vec2(p.y*3.,t*1.7))-.5)*.7*p.y; float s=1.-abs(p.x)*(1.1+p.y*1.6)-p.y*.95+f*.55-.25; a=smoothstep(.0,.35,s)*smoothstep(0.,.06,v.y); c=mix(deep,tint,smoothstep(.15,.7,s))+vec3(1.,.8,.4)*smoothstep(.55,.95,s);`,r,{bright:1.15});s.position.set(e,.72,-3.34),t.add(s);let c=l9([[e,.5,-3.3,3]],`#ff7a2a`,.32);return t.add(c),{flame:s,halo:c,n:i}}),[g,_]=[new U(`#5dffb4`),new U(`#9a7bff`)],v=0;return{far:e,near:t,fog:new Ea(`#1b5a7c`,20,120),edge:`#7dffcf`,light:{key:{color:`#f3f0ff`,power:110,at:[-2.4,7.4,6.4],wide:.88,soft:.7},sky:`#5a9ad8`,ground:`#1f4a78`,ambient:.4,pool:{color:`#59f0c0`,power:.06,at:[.5,.62],wide:.32,tall:.46,dark:.56,lamp:120},edges:[`#ff7a2c`,`#4dffcf`],mist:.4,lamps:[{color:`#6dffc0`,power:9,at:[0,4.6,-3.6]},{color:`#ff7a2a`,power:9,at:[-5.1,.8,-2.2]}],beams:0,rays:.3,grade:{low:`#04204a`,high:`#e0fff4`}},show:p7(),fans:`penguins`,floor:{mirror:.36,map:h4(1024,512,e=>{v4(e,[`#5f93b4`,`#3c6c94`,`#5286a8`]);for(let t=0;t<60;t++)e.fillStyle=`rgb(20 60 100/${n(.05,.18)})`,e.beginPath(),e.ellipse(n(0,1024),n(0,512),n(30,120),n(10,50),n(-.5,.5),0,7),e.fill();for(let t=0;t<260;t++)e.fillStyle=`rgb(235 250 255/${n(.1,.5)})`,e.beginPath(),e.arc(n(0,1024),n(0,512),n(.6,3),0,7),e.fill();let t=(r,i,a,o,s)=>{e.strokeStyle=`rgb(255 255 255/${.24+s*.12})`,e.lineWidth=s,e.beginPath(),e.moveTo(r,i);for(let c=0;c<o;c++)a+=(y7(r*.05,i*.05)-.47)*1.4,e.lineTo(r+=Math.cos(a)*14,i+=Math.sin(a)*9),s>.8&&n()<.16&&(e.stroke(),t(r,i,a+n(-1.2,1.2),o*.5,s*.55),e.beginPath(),e.moveTo(r,i),e.lineWidth=s,e.strokeStyle=`rgb(255 255 255/${.24+s*.12})`);e.stroke()};for(let e=0;e<15;e++)t(n(0,1024),n(0,512),n(0,6),n(12,30),n(1,2.6));y9(e,`rgb(18 92 112/.55)`)})},weather:{kind:`snow`,color:`#ffffff`,n:460,size:.045,fall:.75,drift:.35,lit:!1},tick(e,t,{lamps:n}){r.value=e,v=Math.max(0,v-t),n[0].color.copy(g).lerp(_,.5+.5*Math.sin(e*.45)),n[1].intensity=(9+Math.sin(e*13)*1.2+Math.sin(e*7.3)*1.2)*(1-v*.5);for(let{flame:t,halo:n,n:r}of h)t.scale.set(1+v*.3,1-v*.5+Math.sin(e*9+r*2)*.05,1),t.rotation.z=v*.7,n.material.uniforms.tint.value.set(`#ff7a2a`).multiplyScalar(.3+Math.sin(e*11+r)*.04-v*.15)},react(e){v=Math.max(v,e*.8)}}},function(){let[e,t]=[new H,new H],n=_4(68);g9(e,e=>{v4(e,[`#031219`,`#0a3a44`,`#2a8a86`,`#a8dca0`,`#12403a`]);for(let[t,r,i,a]of[[`#4a9f90`,46,250,40],[`#267068`,42,285,46],[`#12484a`,38,325,52]]){e.fillStyle=t;for(let t=0;t<r;t++){let r=n(0,1024);e.beginPath(),e.ellipse(r,i+n(-30,24),a*n(.7,1.4),a*n(.5,1),0,0,7),e.fill(),t%4==0&&e.fillRect(r,0,n(5,15),330)}}});let r={value:0},i=u9(1,26,`#dff6f4`,`#2a7f92`,f9,r,{bright:.66,add:!1}),a=i.geometry.attributes.position;for(let e=0;e<a.count;e++)a.setX(e,a.getX(e)*(a.getY(e)>0?5:9));i.position.set(.2,8.5,-40),e.add(i);let o=u9(4.2,22,`#c2e6ea`,`#1f6478`,f9,r,{bright:.5,add:!1});o.position.set(-12.4,9,-44),e.add(o);let s=(e,t)=>(n,r,i)=>i.set(e).multiplyScalar(.7+.6*v7(n.x*3,n.y*3+n.z)).lerp(new U(t),Math.min(1,Math.max(0,(r.y-.15)*2.2))),c=_6({vertexColors:!0,flatShading:!0,shine:0,rim:0}),l=[[],[]];for(let e of[-1,1])for(let t=0;t<26;t++)l[t%2].push(c9(e*(4.9-t%13*.13+n(0,6.5)*(t%2)),-2+t%13*1.75,-37+n(-2,1.5),n(0,6),n(1.5,3.1),n(1.4,2.6)));for(let e=0;e<16;e++)l[e%2].push(c9(n(-5.6,5.6),-2.7,-33+n(-1,1),n(0,6),n(.5,1.2)));for(let t of l)_9(e,Q(o9(n),s(`#4a5f58`,`#3f8a3c`)),c,t);let u=[-2.4,.4,3].map((t,n)=>{let i=u9(13,7,`#e8fff6`,`#4fb89a`,p9,r,{bright:.26});return i.position.set(t,.8+n*.3,-32.5+n*2),e.add(i),i}),d=_6({vertexColors:!0,shine:0,rim:0}),f=[[-5.9,-13,1.05],[6.2,-12.6,1.15],[-9.6,-16,1.5],[10,-17,1.4],[-4.3,-23,.9],[4.9,-24,.95],[-13,-24,1.6],[13.5,-25,1.6]],p=[],m=(e,t,n,r)=>T7(new yu(e.map(e=>new V(...e))),(e,i)=>t*(1-e*(1-n))*(1+.13*Math.sin(i*r+e*5)+.07*Math.sin(i*r*2.3-e*13)),26,20);for(let[e,t,r]of f){let i=n(-.5,.5);p.push(m([[e,-2,t],[e+i*.3,2,t],[e+i,7,t+.2],[e+i*.4,16,t]],r*.86,.7,7));for(let i=0;i<7;i++){let a=i*.9+e,[o,s]=[Math.cos(a),Math.sin(a)],c=n(1.6,3.2)*r;p.push(T7(new yu([new V(e+o*r*.55,c,t+s*r*.55),new V(e+o*r*1.05,c*.42,t+s*r*1.05),new V(e+o*r*1.9,-.5,t+s*r*1.9),new V(e+o*r*2.7,-1.3,t+s*r*2.7)]),e=>r*(.24-e*.14),12,7))}for(let n of[-1,1])p.push(m([[e+i*.8,5.2+n*.5,t],[e+n*r*1.7,6.8,t+.3],[e+n*r*3.4,7.6,t+.4]],r*.3,.3,4))}h9(e,Q(b7(p),(e,t,n)=>n.set(`#5a4028`).multiplyScalar(.55+.8*v7(e.x*5,e.y*.9)).lerp(new U(`#4f8a34`),Math.min(.85,Math.max(0,t.y*.9+.35*v7(e.x*2,e.y*1.3)+.25-e.y*.05)))),d);let h=[0,1,2,3,4,5].map(t=>{let[n,r,i]=f[t%2],a=h9(e,new sp(.34,20,10,0,Math.PI*2,0,Math.PI/2),m9(t%2?`#ffb35c`:`#6dffd0`,1.5),n+(n<0?1:-1)*i*.72,1.1+t*.62,r+.72);return a.scale.set(1.25,.5,1),a});e.add(l9(h.map(e=>[e.position.x,e.position.y,e.position.z+.4,1.5]),`#8dffb8`,.3));let g=[$(2.5,2.7,1.5,0,1.3),$(2.9,.5,1.8,0,2.9),$(2.2,.4,1.5,0,3.3),$(.52,1.3,.5,0,1.25,.85),$(2.2,.34,.4,0,2.1,.75),$(1.3,.22,.3,0,.42,.8),$(1.3,.16,.3,0,.12,.8),$(.5,1.3,1.1,-1.45,1.1),$(.5,1.3,1.1,1.45,1.1),$(3.4,.5,2.2,0,-.3)],_=new H;for(let[e,t,n,r,i]of[[-2.9,-15.5,.95,.35,.09],[3.5,-19,1.05,-.4,-.06]]){let a=h9(_,Q(b7(g.map(e=>e.clone())),s(`#8b9a86`,`#4c9a3e`)),c,e,-.7,t);a.scale.setScalar(n),a.rotation.set(0,r,i)}g.forEach(e=>e.dispose());let v=l9([[-3.15,1.15,-14.4,.5],[-2.25,1.1,-14.7,.5],[3.1,1.35,-17.7,.5],[4,1.35,-18.1,.5]],`#7dffc0`,1.6);_.add(v),e.add(_);let y=(t,i,a,o,s,c)=>h9(e,e9(Array.from({length:a},c),{n:s,size:o,top:t,deep:i},n),t9(b,r,.07)),b=E7(`broad`,n),x=(e,t,r)=>(n()<.5?-1:1)*n(t,r)*(-e/20+.3),S=()=>{let e=n(-31,-11.5),t=x(e,2.9,9);return{x:t,y:4.9-e*.15+n(-.7,1.1)-Math.abs(t)*.06,z:e,r:n(1.2,2.1),flat:.6}},C=()=>{let e=n(-30,-12);return{x:x(e,3.4,11),y:n(.3,1.9),z:e,r:n(.9,1.8),flat:.75}};y(`#2c8a52`,`#04222a`,26,.5,44,S),y(`#c2dc4a`,`#1c6a3a`,12,.46,40,S),y(`#2f9a62`,`#062c34`,22,.5,40,C),y(`#c8e052`,`#23703a`,10,.44,34,C);let w=()=>{let e=3.7+9*n()**1.5;return{x:(n()<.5?-1:1)*e,y:n(-1,13),z:-31.5-n(0,1.6),r:n(1.3,2.7),flat:.8}};y(`#5fd07a`,`#07343a`,44,.42,34,w),y(`#e0f07a`,`#2c8a4c`,18,.38,30,w),y(`#37a060`,`#083838`,20,.44,40,()=>{let e=n(-28,-17);return{x:x(e,4,11),y:n(2,7)-e*.05,z:e,r:n(1.4,2.5),flat:.7}}),y(`#ff6aa0`,`#8a1f5a`,7,.3,26,()=>({...C(),r:n(.45,.8)})),y(`#ffb03a`,`#a8431c`,5,.3,26,()=>({...S(),r:n(.45,.8)}));let[T,E,D]=[w7(.3),w7(.46),x9(.1)],[O,k]=[C7(!1,n),C7(!0,n)],A=new br,j=(e,t,r,i)=>{let a=i.flatMap(([e,t,r,i,a,o])=>Array.from({length:a},(s,c)=>{A.setFromEuler(new Ei(o+c%3*.2+n(-.1,.1),c/a*Math.PI*2+n(-.2,.2),0,`YXZ`));let l=i*n(.8,1.2);return new gi().compose(new V(e,t,r),A,new V(l,l,l))}));return _9(e,t,_6({color:r,side:2,shine:0,rim:0,...t===D?{}:{alphaTest:.5,map:t===E?k:O}}),a)};j(e,E,`#2fa060`,[[-4.1,-.3,-11.6,2.7,9,.5],[4.4,-.3,-11.4,2.8,9,.5],[-8.4,0,-12.4,3.6,9,.5],[8.8,0,-12.2,3.6,9,.5],[-2.2,-.6,-17,2.4,8,.6],[2.5,-.6,-18,2.4,8,.6]]),j(e,T,`#8fd04a`,[[-6.6,-.4,-10.6,2.8,10,.55],[6.9,-.4,-10.4,2.8,10,.55],[-3,-.5,-14,2.2,8,.5],[3.3,-.5,-14,2.2,8,.5]]),j(e,T,`#3f9a5a`,[-7.4,-5,-2.9,2.7,5.1,7.6].map((e,t)=>[e,5.4+t%2*.5,-11.5,1.9,8,2.1])),j(t,E,`#4fc060`,[[-4.5,-.05,-4.3,1.75,9,.5],[4.6,-.05,-4.3,1.75,9,.5],[-6.4,-.05,-3.6,1.8,9,.55],[6.5,-.05,-3.6,1.8,9,.55]]);let M=[-3.7,3.8].map(e=>{let n=new H;return n.position.set(e,0,-3.8),j(n,D,`#86d84f`,[[0,0,0,1,13,.3],[e<0?-.7:.7,0,.5,.8,11,.35]]),t.add(n),n});j(t,D,`#4fae45`,Array.from({length:24},(e,t)=>[(t-11.5)*.62+n(-.2,.2),-.04,-4.5+n(-.2,.2),n(.3,.62),7,.35]));let N=_6({color:`#5b8f3a`,shine:0,rim:0});for(let[t,n,r,i,a,o]of[[-5.9,5.6,6.2,5.9,2.1,-12],[-9.5,6.2,-5.5,4.4,1.6,-11.6],[5.7,4.7,9.8,6.2,1.5,-11.6],[-6,4.2,1.5,7.2,1.1,-13.4]])h9(e,new lp(new yu([0,.25,.5,.75,1].map(e=>new V(t+(r-t)*e,n+(i-n)*e-a*4*e*(1-e),o))),28,.07,6),N);let P=D.clone().scale(1.5,.42,1).rotateX(Math.PI*.8),F=[-7.8,-6.7,-4.8,-2.1,-1.3,1.5,2.3,4.7,6.9,8].map((t,r)=>{let i=n(2.6,4.8),a=new H;return a.position.set(t,7.6,-10.9+r%3*.5),h9(a,new su(.035,.05,i,5),N,0,-i/2),_9(a,P,N,Array.from({length:Math.round(i*3.4)},(e,t)=>new gi().makeRotationY(t*2.4).setPosition(0,-.2-t*.29,0))),e.add(a),a}),ee=e=>Q(new ap(new pd([[0,.1],[.5,.22],[.95,.06],[.55,-.12],[0,-.12]].map(([e,t])=>({x:e,y:t})))).scale(e,1,1).rotateX(-Math.PI/2),(e,t,n)=>n.set(`#ff3b30`).lerp(new U(`#2f7dff`),Math.min(1,Math.abs(e.x)*1.2))),te=m9(`#ffffff`,1.15,{vertexColors:!0,side:2}),ne=[-1,1,0].map(t=>{let n=new fl(t?ee(t):b7([Q(new sp(.12,12,8).scale(1,1,2.6),`#ff3b30`),Q($(.1,.03,.7,0,0,-.55),`#ffb12e`)]),te,5);return n.frustumCulled=!1,e.add(n),{mesh:n,side:t}}),[re,ie]=[new gi,new gi],ae=Array.from({length:130},()=>({x:n(-8,8),y:n(0,7),z:n(-5.5,2.2),v:n(9,13)})),oe=_9(t,new iu(.011,.34,.011),m9(`#d4fff4`,1,{transparent:!0,opacity:.34,depthWrite:!1}),ae.map(e=>v9(e.x,e.y,e.z))),se=[-4.6,.8,4.4].map((e,n)=>{let r=b9(1.5+n%2*.8,9,`#a6ffc0`,.07);return r.position.set(e,2.8,-4.1-n*.2),r.rotation.z=-.3,t.add(r),r}),ce=new gi,le=0,ue=new dh(`#fff0b0`,1.7);ue.position.set(.5,6,-4);let de=new dh(`#c8e8ff`,.5);return de.position.set(-3,5,6),e.add(new ym(`#b8e8c8`,`#1a3a34`,.72),ue,de),{far:e,near:t,fog:new Ea(`#2f8a86`,17,78),edge:`#b8e86a`,light:{key:{color:`#f0ffe6`,power:112,at:[2.8,7.4,6.2],wide:.86,soft:.62},sky:`#6fc0c0`,ground:`#2a4a2c`,ambient:.36,pool:{color:`#9dffd8`,power:.07,at:[.5,.58],wide:.24,tall:.5,dark:.66,lamp:130},edges:[`#ffe06a`,`#3de0ff`],mist:.6,lamps:[{color:`#6dffb0`,power:6,at:[-4.8,2.4,-3]},{color:`#ffb35c`,power:6,at:[4.8,1.6,-3]}],beams:0,rays:.55,grade:{low:`#032a3a`,high:`#fff2c0`}},show:m7(),fans:`frogs`,floor:{mirror:.34,map:h4(1024,512,e=>{v4(e,[`#3a4a38`,`#4a4a30`,`#3a3a2c`]);let t=(t,r,i,a)=>{e.fillStyle=r;for(let r=0;r<t;r++)e.beginPath(),e.ellipse(n(0,1024),n(0,512),n(...i),n(...a),n(-.4,.4),0,7),e.fill()};t(60,`rgb(74 52 32/.5)`,[20,90],[8,26]),t(130,`rgb(96 168 62/.36)`,[10,60],[5,18]),t(12,`rgb(150 230 215/.3)`,[26,70],[8,18]),e.strokeStyle=`rgb(66 44 28/.75)`;for(let t=0;t<9;t++){e.lineWidth=n(4,11),e.beginPath();let[r,i]=[t%2?0:1024,n(20,500)];e.moveTo(r,i);for(let a=0;a<4;a++)e.lineTo(r+=(t%2?1:-1)*n(30,90),i+=n(-34,34));e.stroke()}t(90,`rgb(214 168 70/.5)`,[4,9],[2,4]),y9(e,`rgb(190 255 150/.42)`)})},weather:{kind:`firefly`,color:`#c8ff7a`,n:70,size:.06,fall:-.08,drift:.6,lit:!0},tick(e,t,{lamps:n}){le=Math.max(0,le-t*.7),r.value=e+le*1.5,u.forEach((t,n)=>{t.scale.setScalar(1+Math.sin(e*.9+n*2)*.12)}),v.material.uniforms.tint.value.set(`#7dffc0`).multiplyScalar(.7+.5*Math.sin(e*.8)**2+le*2);for(let{mesh:t,side:n}of ne){for(let r=0;r<5;r++){let i=(e*1.7+r*1.3)%46-23;re.makeRotationY(Math.PI/2).scale(new V(.8,.8,.8)).setPosition(i,6.1+Math.sin(e*.7+r)*.5+r%2*.6,-19-r*.7),n&&re.multiply(ie.makeRotationZ(n*Math.sin(e*9+r*1.4)*.8)),t.setMatrixAt(r,re)}t.instanceMatrix.needsUpdate=!0}F.forEach((t,n)=>{t.rotation.z=Math.sin(e*.9+n*1.3)*.06+Math.sin(e*8+n)*.3*le**2}),M.forEach((t,n)=>{t.rotation.z=Math.sin(e*1.5+n*2)*.05+Math.sin(e*11+n)*.2*le}),se.forEach((t,n)=>{t.material.opacity=.7+Math.sin(e*.6+n*1.9)*.3}),h.forEach((t,n)=>{t.scale.y=.5+Math.sin(e*2+n)*.04+le*.25}),n.forEach((t,n)=>{t.intensity=6+Math.sin(e*1.4+n*3)*1.4}),ae.forEach((e,n)=>{e.y-=e.v*t,e.y<0&&(e.y+=7),oe.setMatrixAt(n,ce.makeTranslation(e.x,e.y,e.z))}),oe.instanceMatrix.needsUpdate=!0},react(e){le=Math.max(le,e)}}}],w9={name:`FXAAShader`,uniforms:{tDiffuse:{value:null},resolution:{value:new B(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[ EDGE_STEP_COUNT ] = float[ EDGE_STEP_COUNT ]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D tex2D, vec2 uv ) {

			return textureLod( tex2D, uv, 0.0 );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2( uOffset, vOffset );
			return SampleLuminance( tex2D, uv );

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv, 0.0, 1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv, 1.0, 0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv, 0.0, - 1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, - 1.0, 0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv, 1.0, 1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, - 1.0, 1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv, 1.0, - 1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, - 1.0, - 1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if ( pGradient < nGradient ) {

				e.pixelStep = - e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if ( e.isHorizontal ) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[ 0 ];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && ! pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[ i ];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( ! pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[ 0 ];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && ! nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[ i ];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( ! nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );

			if ( ! ShouldSkipPixel( luminance ) ) {

				float pixelBlend = DeterminePixelBlendFactor( luminance );
				EdgeData edge = DetermineEdge( texSize, luminance );
				float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
				float finalBlend = max( pixelBlend, edgeBlend );

				if ( edge.isHorizontal ) {

					uv.y += edge.pixelStep * finalBlend;

				} else {

					uv.x += edge.pixelStep * finalBlend;

				}

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`},T9=`float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
  float ns(vec2 p){ vec2 i=floor(p),k=fract(p); k=k*k*(3.-2.*k); return mix(mix(h21(i),h21(i+vec2(1,0)),k.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),k.x),k.y); }`,{line:E9,picture:eS,impact:tS}=l6,nS=e=>{let t=new U(e).convertLinearToSRGB();return`vec3(${u6(t.r)},${u6(t.g)},${u6(t.b)})`};function rS(e){let t=new pi(8,8,{type:fe,samples:4}),n=new pi(8,8,{type:de,minFilter:F,magFilter:F}),r=new vp({side:2,uniforms:{id:{value:0},line:{value:1}},vertexShader:`uniform float id; varying float z; varying float i; void main(){ mat4 m=modelViewMatrix; i=id;
      #ifdef USE_INSTANCING
        m=m*instanceMatrix; i=fract(id+float(gl_InstanceID)*.61803);
      #endif
      vec4 p=m*vec4(position,1.); z=-p.z; gl_Position=projectionMatrix*p; }`,fragmentShader:`uniform float line; varying float z; varying float i; void main(){ gl_FragColor=vec4(i,z/40.,line,1.); }`});r.onBeforeRender=(e,t,n,i,a)=>{let o=a.userData;r.uniforms.id.value=(o.group?o.group+5e3:a.id)*.61803%1,r.uniforms.line.value=o.line??1,r.uniformsNeedUpdate=!0};let i=[0,1].map(()=>new pi(8,8,{type:fe,depthBuffer:!1})),a=new vp({depthTest:!1,depthWrite:!1,uniforms:{s:{value:t.texture},step_:{value:new B},first:{value:1}},vertexShader:`varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`varying vec2 v; uniform sampler2D s; uniform vec2 step_; uniform float first;
      void main(){ vec3 c=vec3(0.); float n=0.; for(int i=-7;i<=7;i++){ float a=float(i); float k=exp(-a*a/20.); vec3 t=texture2D(s,v+step_*a).rgb; if(first>.5){ t=max(t-.85,0.); t*=min(1.,1.3/max(.001,max(t.r,max(t.g,t.b)))); } c+=t*k; n+=k; } gl_FragColor=vec4(c/n,1.); }`}),o=[0,1].map(()=>new pi(8,8,{type:fe,depthBuffer:!1})),s=[0,1].map(()=>new pi(8,8,{type:fe,depthBuffer:!1})),c=new vp({depthTest:!1,depthWrite:!1,uniforms:{s:{value:t.texture},w:{value:n.texture},sun:{value:new B(.5,.5)},first:{value:1},long:{value:.5}},vertexShader:`varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`varying vec2 v; uniform sampler2D s,w; uniform vec2 sun; uniform float first,long;
      void main(){ vec3 c=vec3(0.); float n=0.; vec2 d=(sun-v)*long/10.; for(int i=0;i<10;i++){ vec2 p=v+d*float(i); vec3 k=texture2D(s,p).rgb;
        if(first>.5){ k=min(max(k-.3,0.),vec3(1.2))*(1.-texture2D(w,p).a)*smoothstep(.9,.1,length((p-sun)*vec2(1.3,1.))); } float q=1.-float(i)*.055; c+=k*q; n+=q; } gl_FragColor=vec4(c/n,1.); }`}),l={c:{value:t.texture},w:{value:n.texture},s:{value:i[0].texture},px:{value:new B},dpr:{value:1},t:{value:0},wide:{value:2},bang:{value:0},at:{value:new B(.5,.5)},far:{value:o[0].texture},beam:{value:s[1].texture},rays:{value:0},low:{value:new V},high:{value:new V(1,1,1)},shock:{value:[0,1].map(()=>new di(0,0,1,0))}},u=new vp({depthTest:!1,depthWrite:!1,uniforms:l,vertexShader:`varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`varying vec2 v; uniform sampler2D c,w,s,far,beam; uniform vec2 px,at; uniform float dpr,t,wide,bang,rays; uniform vec3 low,high; uniform vec4 shock[2];
      ${T9}
      // Very bright things keep their colour. Only the brightest heart of them turns white.
      vec3 tex(vec2 p){ vec3 k=min(texture2D(c,p).rgb,vec3(12.)); float m=max(k.r,max(k.g,k.b)); if(m>1.) k=mix(k/m,vec3(1.),smoothstep(1.5,11.,m)*.9)*(1.+.55*log(m)); vec3 film=(k*(2.51*k+.03))/(k*(2.43*k+.59)+.14); return pow(clamp(mix(k,film,${u6(eS.film)}),0.,1.),vec3(1./2.2)); }
      float lum(vec3 k){ return dot(k,vec3(.3,.59,.11)); }
      void main(){
        vec2 fp=gl_FragCoord.xy/dpr,u=v; float bent=0.;
        // A shock runs outwards and bends everything it passes, each colour a little differently.
        for(int i=0;i<2;i++){ vec4 k=shock[i]; if(k.z>=1.) continue; vec2 d=(v-k.xy)*vec2(wide,1.); float r=length(d)+1e-4; float e=(r-(1.-pow(1.-k.z,2.))*.95)*11.; float b=exp(-e*e)*k.w*pow(1.-k.z,1.4); u-=d/r/vec2(wide,1.)*b*.045; bent+=b; }
        vec3 o=tex(u); if(bent>.01){ vec2 q=(u-.5)*bent*.014; o.r=tex(u+q).r; o.b=tex(u-q).b; o+=bent*.05; }
        vec4 me=texture2D(w,u);
        ${eS.glow?`vec3 g=texture2D(s,u).rgb+texture2D(far,u).rgb*1.1+texture2D(beam,u).rgb*rays; o+=(1.-o)*(1.-exp(-g*${u6(eS.glow)}));`:``}
        ${eS.touch?`float zz=me.g*40.; if(me.a>.5&&zz<16.5){ float occ=0.; float turn=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*3.1416;
          // Two spots on opposite sides. Only a dent has both of them nearer than the middle, so round things stay clean.
          for(int i=0;i<14;i++){ float a=turn+float(i)*2.4; vec2 q=vec2(cos(a),sin(a))*sqrt((float(i)+.5)/14.)*22.*px*dpr; vec4 k=texture2D(w,v+q),l=texture2D(w,v-q);
            float d1=k.a>.5?zz-k.g*40.:-1.,d2=l.a>.5?zz-l.g*40.:-1.; d1=d1>.8?0.:max(d1,-.25); d2=d2>.8?0.:max(d2,-.25); occ+=smoothstep(.015,.16,d1+d2); }
          o*=1.-occ/14.*${u6(eS.touch)}*smoothstep(16.5,15.,zz); }`:``}
        ${E9.wide?`float cover=0.; vec2 near=v; float best=me.a>.5?me.g:9.;
        float pen=${u6(E9.wide)}*${E9.rough?`mix(1.,.35+1.3*ns(fp*.045+floor(t*8.)*3.7),${u6(E9.rough)})`:`1.`};
        for(int i=0;i<16;i++){ float a=float(i)*.3927; float ring=i%2==0?1.:.5; vec2 q=v+vec2(cos(a),sin(a))*pen*ring*px*dpr; vec4 k=texture2D(w,q);
          float s=max(me.b*me.a,k.b*k.a); if(s<=.01) continue; if(ring>s) continue;
          bool other=abs(k.r-me.r)>.003||k.a!=me.a; float gap=abs(k.g-me.g)*40.; bool outer=k.a<.5||me.a<.5||gap>.9;
          if(other||gap>.45){ cover+=(outer?1.:${u6(E9.inner)})*(s<.99?.8:1.); float z=k.a>.5?k.g:9.; if(z<best){ best=z; near=q; } } }
        cover=smoothstep(.0,.36,cover/16.);
        vec3 own=tex(near); vec3 ink=mix(${nS(E9.color)},own*own*.5,${u6(E9.own)}); o=mix(o,ink,cover);`:``}
        o=mix(vec3(lum(o)),o,${u6(eS.color)}); o=(o-.5)*${u6(eS.contrast)}+.5;
        float L=lum(o); o+=low*(1.-smoothstep(0.,.42,L))*.3; o*=mix(vec3(1.),high,smoothstep(.35,.95,L)*.45);
        o*=1.-${u6(eS.edge)}*2.*smoothstep(.4,.95,length((v-.5)*vec2(1.1,1.)));
        ${eS.grain?`o+=(h21(fp+floor(t*24.)*7.)-.5)*${u6(eS.grain)}*2.;`:``}
        if(bang>.5){ vec2 q=(v-at)*vec2(wide,1.); float a=atan(q.y,q.x),r=length(q); float rays=step(.55,ns(vec2(a*34.,7.)))*smoothstep(.12,.5,r);
          float k=step(.5,me.a)*step(.34,lum(o)); k=me.a>.5&&me.b>.9?k:rays; o=mix(${nS(tS.ink)},${nS(tS.paper)},bang>1.5?1.-k:k); }
        gl_FragColor=vec4(o,1.); }`}),d=new pi(8,8,{depthBuffer:!1}),f=new vp({...w9,vertexShader:`varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,depthTest:!1,depthWrite:!1,uniforms:{tDiffuse:{value:d.texture},resolution:{value:l.px.value}}}),p=new W(new rp(2,2),u);p.frustumCulled=!1;let m=new eo;m.add(p);let h=new lh;function g(t,n,i){let a=[];t.traverseVisible(e=>{let t=e.material;if(!t)return;let n=e.userData;(!(e instanceof W)||n.line===0||!i&&!n.line||t.transparent&&!t.depthWrite||e.layers.mask!==1)&&a.push(e)}),a.forEach(e=>{e.layers.disableAll()});let o=n.layers.mask;n.layers.set(0);let s=t.fog;return t.fog=null,t.overrideMaterial=r,e.render(t,n),t.overrideMaterial=null,t.fog=s,n.layers.mask=o,a}let _=new Map,v=p.geometry;return{samples:{tags:new H().add(...a8(r)),inks:new H().add(new W(v,a),new W(v,c),new W(v,u)),last:new W(v,f),page:m},dress({pool:e,rays:t,grade:n}){l.rays.value=t,c.uniforms.sun.value.set(...e.at);let r=new U(n.low).convertLinearToSRGB();l.low.value.set(r.r,r.g,r.b),r.set(n.high).convertLinearToSRGB(),l.high.value.set(r.r,r.g,r.b).divideScalar(r.r*.3+r.g*.59+r.b*.11)},ripple(e,t,n){l.shock.value.reduce((e,t)=>t.z>e.z?t:e).set(e,t,0,n)},size(e,r,a){t.setSize(e*a,r*a),n.setSize(e*a,r*a),d.setSize(e*a,r*a),i.forEach(t=>t.setSize(Math.ceil(e/4),Math.ceil(r/4))),o.forEach(t=>t.setSize(Math.ceil(e/12),Math.ceil(r/12))),s.forEach(t=>t.setSize(Math.ceil(e/4),Math.ceil(r/4))),l.px.value.set(1/(e*a),1/(r*a)),l.dpr.value=a,l.wide.value=e/r},draw(r,v,y,b,x,S,C,w,T){for(let e of l.shock.value)e.z=Math.min(1,e.z+w*1.7);l.t.value=x,l.bang.value=S,l.at.value.copy(C),b.visible=!1,e.setRenderTarget(t),e.render(r,y);let E=e.shadowMap.autoUpdate;e.shadowMap.autoUpdate=!1,e.setRenderTarget(n),e.setClearColor(0,0),e.clear(),e.autoClear=!1;for(let[t,n]of[[v,!1],[r,!0]])t.traverse(e=>_.set(e,e.layers.mask)),g(t,y,n).forEach(e=>{e.layers.mask=_.get(e)}),_.clear(),e.clearDepth();p.material=a;let D=a.uniforms;for(let[n,r,a,o]of[[1,t,1,0],[0,i[1],0,1],[1,i[0],2.2,0],[0,i[1],0,2.2]])D.first.value=+(r===t),D.s.value=r.texture,D.step_.value.set(a/i[0].width,o/i[0].height),e.setRenderTarget(i[n]),e.render(m,h);for(let[t,n,r,a]of[[1,i[0],1,0],[0,o[1],0,1]])D.first.value=0,D.s.value=n.texture,D.step_.value.set(r*1.5/o[0].width,a*1.5/o[0].height),e.setRenderTarget(o[t]),e.render(m,h);if(T&&l.rays.value){p.material=c;let n=c.uniforms;for(let[r,i,a]of[[0,t,.7],[1,s[0],.09]])n.first.value=+!r,n.s.value=i.texture,n.long.value=a,e.setRenderTarget(s[r]),e.render(m,h)}else e.setRenderTarget(s[1]),e.clear();p.material=u,e.setRenderTarget(d),e.render(m,h),p.material=f,e.setRenderTarget(null),e.render(m,h),b.visible=!0,b.children.some(e=>e.visible)&&(e.clearDepth(),e.render(b,y)),e.autoClear=!0,e.shadowMap.autoUpdate=E},drop(){t.dispose(),n.dispose();for(let e of[...i,...o,...s])e.dispose();c.dispose(),a.dispose(),u.dispose(),d.dispose(),f.dispose(),r.dispose(),p.geometry.dispose()}}}var iS=[`ember`,`petal`,`bit`,`snow`,`firefly`],aS=6.8,oS=5.6;function sS(e,t){let n=null,r={value:0};return{make(e){let n=new Ts;n.setAttribute(`position`,new cs(new Float32Array(Array.from({length:e.n},()=>[g4(-6.8,aS),g4(0,oS),g4(t,5)]).flat()),3)),n.setAttribute(`luck`,new cs(new Float32Array(Array.from({length:e.n*2},()=>Math.random())),2));let i=new vp({transparent:!0,depthWrite:!1,blending:e.lit?2:1,uniforms:{t:r,high:{value:800},size:{value:e.size},fall:{value:e.fall},drift:{value:e.drift},tint:{value:new U(e.color).multiplyScalar(e.lit?1.7:1)},kind:{value:iS.indexOf(e.kind)}},vertexShader:`attribute vec2 luck; uniform float t,high,size,fall,drift; uniform int kind; varying vec2 k; varying float a,spin;
          void main(){ vec3 p=position; float pace=.6+luck.x*.8; p.y=mod(p.y-fall*t*pace,${oS.toFixed(1)}); p.x+=sin(t*.9*pace+luck.y*6.3)*drift*(kind==3?.5:1.)+(kind==1?sin(t*.37+luck.x*6.)*.5:0.);
            if(kind==4){ p.x+=sin(t*.5+luck.y*20.)*.7; p.y+=sin(t*.8+luck.x*20.)*.5; p.z+=cos(t*.4+luck.y*9.)*.5; }
            if(kind==1) p.z+=sin(t*.6+luck.y*9.)*.3; p.x=mod(p.x+${aS.toFixed(1)},${(aS*2).toFixed(1)})-${aS.toFixed(1)};
            vec4 q=modelViewMatrix*vec4(p,1.); k=luck; spin=t*pace; float near=smoothstep(2.2,5.,p.z);
            // What passes close to the camera is big and soft.
            a=mix(1.,.16,near)*smoothstep(0.,.3,p.y)*smoothstep(${oS.toFixed(1)},${5 .toFixed(1)},p.y);
            gl_PointSize=size*(.6+luck.x*.9)*(1.+near*1.3)*1.9*high*projectionMatrix[1][1]/-q.z*.5; gl_Position=projectionMatrix*q; }`,fragmentShader:`uniform vec3 tint; uniform float t; uniform int kind; varying vec2 k; varying float a,spin;
          void main(){ vec2 p=(gl_PointCoord-.5)*2.; float s=0.; vec3 c=tint;
            if(kind==0){ float d=length(p); s=(exp(-d*d*7.)+smoothstep(.3,.1,d))*(.5+.5*sin(spin*7.+k.y*20.)); c=mix(tint,vec3(1.,.35,.1),k.x*.6); }
            else if(kind==1){ float r=spin*1.3+k.y*6.3; p=mat2(cos(r),-sin(r),sin(r),cos(r))*p; p.y/=.25+.75*abs(cos(spin*2.1+k.x*6.)); p.x+=.25; float d=length(vec2(p.x*.9,p.y*(1.5-p.x*.5))); s=smoothstep(.72,.62,d)*step(0.,1.-smoothstep(.0,.14,p.x-.42)*smoothstep(.16,.0,abs(p.y))); c=tint*(.72+.36*k.x+.2*p.x); }
            else if(kind==2){ vec2 q=abs(p); float one=step(q.x,.16)*step(q.y,.62), zero=step(max(q.x*1.35,q.y),.62)-step(max(q.x*1.35,q.y),.36); s=(mod(floor(spin*.7+k.y*9.),2.)<1.?one:zero)+exp(-dot(p,p)*5.)*.28; }
            else if(kind==3){ float d=length(p); s=mix(smoothstep(1.,.1,d),smoothstep(.95,.7,d)*.8,step(a,.6)); }
            else { float d=length(p); s=(exp(-d*d*6.)+smoothstep(.26,.1,d)*1.4)*pow(.5+.5*sin(spin*2.4+k.y*30.),3.); }
            if(s<.01) discard; gl_FragColor=vec4(c,min(1.,s*a)); }`}),a=new wl(n,i);return a.frustumCulled=!1,a.onBeforeRender=e=>{i.uniforms.high.value=e.getRenderTarget()?.height??e.domElement.height},a},dress(t){n&&(n.removeFromParent(),n.geometry.dispose(),n.material.dispose()),n=t,e.add(n)},tick(e){r.value=e}}}var cS=420;function lS(e){let t=[0,1,2].map(()=>{let t=new fh;t.setAttribute(`position`,new cs(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0]),3)),t.setAttribute(`luck`,new il(new Float32Array(Array.from({length:cS*4},()=>Math.random())),4)),t.instanceCount=cS;let n=new vp({transparent:!0,depthWrite:!1,blending:2,uniforms:{age:{value:9},from:{value:new V},tint:{value:new U},power:{value:1},way:{value:1}},vertexShader:`attribute vec4 luck; uniform float age,power,way; uniform vec3 from; varying vec2 v; varying float hot;
        vec3 place(float u,vec3 s){ vec3 p=from+s*u*exp(-u*.55); float g=5.4; p.y-=g*u*u;
          // Down to the floor, and up again with what is left.
          float fall=(s.y+sqrt(s.y*s.y+4.*g*from.y))/(2.*g); if(u>fall){ float w=u-fall; p.y=max(0.,s.y*.42*w+1.3*w-g*w*w); } p.y=abs(p.y)+.012; return p; }
        void main(){ float a=luck.x*6.2832, e=luck.y*2.-1., f=(1.2+5.4*luck.z*luck.z)*(.5+.75*power); float d=sqrt(1.-e*e*.8); vec3 s=vec3(cos(a)*d+way*.55,abs(e)*1.15+.15,sin(a)*d*.8)*f;
          float life=.35+luck.w*.95*power+.2; float u=age; vec3 p=place(u,s), q=place(max(0.,u-.022),s); vec4 P=modelViewMatrix*vec4(p,1.), Q=modelViewMatrix*vec4(q,1.);
          vec2 dir=P.xy-Q.xy; float l=length(dir); dir=l>1e-5?dir/l:vec2(1.,0.); hot=u<life?1.-u/life:0.; float w=(.009+.012*luck.y)*(.4+.6*hot);
          P.xy+=dir*position.x*(l*.5+w)+vec2(-dir.y,dir.x)*position.y*w; v=position.xy; gl_Position=hot>0.?projectionMatrix*P:vec4(9.); }`,fragmentShader:`uniform vec3 tint; varying vec2 v; varying float hot; void main(){ float s=(1.-v.y*v.y)*smoothstep(1.,.5,abs(v.x)); gl_FragColor=vec4(mix(tint,vec3(1.,.93,.78),hot*hot)*s*(1.2+2.6*hot),s*min(1.,hot*3.)); }`}),r=new W(t,n);return r.frustumCulled=!1,r.visible=!1,e.add(r),{mesh:r,u:n.uniforms}}),n=0;return{burst(e,r,i,a){let{mesh:o,u:s}=t[n];n=(n+1)%t.length,s.age.value=0,s.from.value.copy(e),s.tint.value.copy(r),s.power.value=i,s.way.value=a,o.geometry.instanceCount=Math.round(cS*(.25+.75*i)),o.visible=!0},tick(e){for(let{mesh:n,u:r}of t)n.visible&&(r.age.value+=e,r.age.value>1.7&&(n.visible=!1))}}}var uS=16;function dS(e,t){let n=Array.from({length:t},()=>{let t=new Ts,n=new cs(new Float32Array(96),3),r=new Float32Array(64),i=[];for(let e=0;e<uS;e++)r.set([e/15,-1,e/15,1],e*4),e&&i.push(e*2-2,e*2-1,e*2,e*2-1,e*2+1,e*2);t.setAttribute(`position`,n),t.setAttribute(`uv`,new cs(r,2)),t.setIndex(i);let a=new W(t,new vp({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{tint:{value:new U},much:{value:0}},vertexShader:`varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 v; uniform vec3 tint; uniform float much; void main(){ float e=1.-v.y*v.y; float tail=pow(1.-v.x,1.6); gl_FragColor=vec4((tint*e+vec3(1.)*pow(e,6.)*.5)*tail*much,1.); }`}));return a.frustumCulled=!1,e.add(a),{mesh:a,spots:n,past:Array.from({length:uS},()=>new V),much:0,fresh:!0}}),[r,i]=[new V,new V];return{color(e,t){n[e].mesh.material.uniforms.tint.value.copy(t)},move(e,t,a,o){let s=n[e];s.fresh&&=(s.past.forEach(e=>e.copy(t)),!1);let c=a>0?s.past[0].distanceTo(t)/a:0;if(c>90?(s.past.forEach(e=>e.copy(t)),s.much=0):a>0&&(s.past.unshift(s.past.pop().copy(t)),s.much+=(Math.min(1,Math.max(0,(c-4.5)/9))-s.much)*Math.min(1,a*16)),s.mesh.visible=s.much>.02,s.mesh.visible){s.mesh.material.uniforms.much.value=s.much*.75;for(let e=0;e<uS;e++){let[t,n]=[s.past[Math.max(0,e-1)],s.past[Math.min(15,e+1)]];i.subVectors(t,n),r.set(-i.y,i.x,0),r.lengthSq()<1e-8?r.set(0,0,0):r.normalize().multiplyScalar(o*(1-e/uS));let a=s.past[e];s.spots.setXYZ(e*2,a.x-r.x,a.y-r.y,a.z),s.spots.setXYZ(e*2+1,a.x+r.x,a.y+r.y,a.z)}s.spots.needsUpdate=!0}}}}var fS=`#14101f`,pS=`#fbfaf5`,mS=.017,[hS,gS]=[.06,.16],_S=230,vS=(e,t)=>new B(e,t),yS={plain:{font:`700 # "Saira Variable", Saira, sans-serif`,size:.235,wide:18},loud:{font:`italic 900 # "Saira Variable", Saira, sans-serif`,size:.262,wide:14,loud:!0},quiet:{font:`italic 500 # "Saira Variable", Saira, sans-serif`,size:.22,wide:18},code:{font:`600 # "Chakra Petch", monospace`,size:.215,wide:19}};function bS(e,t=17){let n=/\s/.test(e.trim())?` `:``,r=e.trim().split(n?/\s+/:``),i=Math.max(1,Math.ceil(e.length/t)),a=e.length/i,o=[``];for(let e of r){let t=o.at(-1);t&&t.length+e.length/2>a&&o.length<i+1?o.push(e):o[o.length-1]=t?`${t}${n}${e}`:e}return o}var xS=(e,t,n,r,i=1)=>{let[a,o]=[Math.cos(r),Math.sin(r)],s=(Math.abs(a)**n+Math.abs(o)**n)**(-1/n)*i;return vS(a*s*e,o*s*t)},SS=(e,t)=>Array.from({length:e},(n,r)=>t(r/e*Math.PI*2-Math.PI/2,r));function CS(e,t,n,r){return Array.from({length:r},(i,a)=>{let o=a/r;return vS((1-o)**2*e.x+2*o*(1-o)*t.x+o*o*n.x,(1-o)**2*e.y+2*o*(1-o)*t.y+o*o*n.y)})}function wS(e,t,n,r,i){let a=SS(n,(n,i)=>xS(e,t,2.4,n+.12,r(i)));return a.flatMap((r,o)=>{let s=a[(o+1)%n];return CS(r,xS(e,t,2.4,(o+.5)/n*Math.PI*2-Math.PI/2+.12,i),s,9)})}var TS=e=>Math.sin(e*2.7)*.5+Math.sin(e*1.3+1)*.5,ES={oval:(e,t)=>SS(90,n=>xS(e*1.24,t*1.36,2.3,n)),round:(e,t)=>SS(90,n=>xS(Math.max(e*1.2,t*1.25),Math.max(t*1.42,e*.62),2.15,n)),box:(e,t)=>SS(120,n=>xS(e*1.07+.06,t*1.12+.06,14,n)),cloud:(e,t)=>wS(e*1.16,t*1.3,Math.round(8+e*3),()=>1,1.36),puff:(e,t)=>wS(e*1.14,t*1.28,7,e=>1+TS(e)*.05,1.62),burst:(e,t)=>wS(e*1.2,t*1.4,13,e=>1.24+TS(e)*.09,.86),jag:(e,t)=>SS(2*Math.round(9+e*3),(n,r)=>xS(e*1.16,t*1.32,2.6,n,r%2?1:1.27+TS(r)*.1)),flash:(e,t)=>wS(e*1.22,t*1.42,15,e=>1.34+TS(e*1.7)*.26,.8),wobble:(e,t)=>SS(150,n=>xS(e*1.24,t*1.38,2.4,n,1+.035*Math.sin(n*17)+.02*Math.sin(n*31))),dashed:(e,t)=>SS(120,n=>xS(e*1.22,t*1.36,2.3,n))},eC={none:()=>[],point:(e,t,n,r)=>[[vS(e-.11,t),vS(n,r),vS(e+.13,t)]],curl:(e,t,n,r)=>[[...CS(vS(e-.15,t),vS(e+(n-e)*.1-.02,r+.12),vS(n,r),10),...CS(vS(n,r),vS(e+(n-e)*.6+.12,r+.18),vS(e+.17,t),10),vS(e+.17,t)]],spike:(e,t,n,r)=>[[vS(e-.17,t),vS(n+(n-e)*.5,r-.12),vS(e+.16,t)]],bolt:(e,t,n,r)=>{let i=Math.sign(n-e)||1,a=(t+r)/2,o=[vS(e-i*.09,t),vS(e-i*.02,a-.02),vS(e-i*.12,a-.03),vS(n,r-.04),vS(e+i*.09,a+.03),vS(e+i*.01,a+.05),vS(e+i*.12,t)];return[i>0?o:o.reverse()]},dots:(e,t,n,r)=>[[.092,.2,.62],[.052,.75,1]].map(([t,i,a])=>SS(28,o=>vS(e+(n-e)*i*1.4+Math.cos(o)*t*1.25,r+.4-.4*a+Math.sin(o)*t)))};function tC(e,t){let n=0;e.forEach((t,r)=>{n+=t.cross(e[(r+1)%e.length])});let r=n>0?1:-1;return e.map((n,i)=>{let a=n.clone().sub(e[(i-1+e.length)%e.length]).normalize(),o=e[(i+1)%e.length].clone().sub(n).normalize(),s=vS(a.y+o.y,-a.x-o.x);return s.lengthSq()<1e-6&&s.set(a.x,a.y),s.normalize(),s.multiplyScalar(t*r/Math.max(.3,Math.abs(s.x*a.y-s.y*a.x))).add(n)})}var nC=e=>new ap(new pd(e));function rC(e,t,n=!1){let r=e.map((r,i)=>{let a=(e[i+1]??r).clone().sub(e[i-1]??r).normalize();return vS(-a.y,a.x).multiplyScalar(t*(n?Math.sin(Math.PI*Math.min(.85,.3+i/e.length)):1))});return nC([...e.map((e,t)=>e.clone().add(r[t])),...e.map((e,t)=>e.clone().sub(r[t])).reverse()])}var iC={dashes:(e,t)=>({strokes:[[1,.62,.95],[1,.7,.86],[-1,.62,.95],[-1,.7,.86]].map(([n,r,i],a)=>rC(Array.from({length:8},(o,s)=>{let c=xS(e,t,2.3,r+(i-r)*s/7,1.1+a%2*.075);return vS(c.x*n,c.y)}),.011,!0))}),ticks:(e,t,n)=>({strokes:[.55,.78,1.02].map((r,i)=>rC([1.12,1.18,1.3+(i===1?.07:0)].map(i=>{let a=xS(e,t,2.2,r,i);return vS(a.x*n,a.y)}),.013,!0))}),rays:(e,t)=>({strokes:Array.from({length:9},(n,r)=>{let i=-.35+r/8*(Math.PI+.7);return rC([1.04,1.12,1.2+r%2*.07].map(n=>xS(e,t,2.2,i,n)),.012,!0)})}),star:(e,t,n)=>({bits:[SS(10,(r,i)=>vS(n*e*.93,t*.98).add(vS(Math.cos(r+.35),Math.sin(r+.35)).multiplyScalar(i%2?.17:.075)))],strokes:[rC(CS(vS(n*e*.62,t*1.08),vS(n*e*.7,t*1.22),vS(n*e*.8,t*1.17),7),.012,!0)]}),bang:(e,t,n)=>({letters:[{text:`!`,x:n*e*.94,y:t*.86,size:.56,turn:-n*.3}]}),what:(e,t,n)=>({letters:[{text:`?`,x:n*e*.96,y:t*.8,size:.5,turn:-n*.22}]}),sweat:(e,t,n)=>({bits:[[.92,.95,.075,.5],[1.1,.62,.06,.85],[.7,1.16,.055,.25]].map(([r,i,a,o])=>{let s=-n*o;return SS(24,o=>{let c=1+Math.max(0,Math.sin(o))**5*1.1;return vS(Math.cos(o)*a*(Math.sin(o)>0?1-Math.sin(o)*.4:1),Math.sin(o)*a*c).rotateAround(vS(0,0),s).add(vS(n*e*r,t*i))})})}),puffs:(e,t,n)=>({bits:[[.86,1.06,.11],[1.1,.78,.065]].map(([r,i,a])=>wS(a*1.15,a*.85,5,()=>1,1.5).map(a=>a.add(vS(n*e*r,t*i))))})};function aC(e){return new uc({map:h4(64,64,t=>{t.fillStyle=`#${e.getHexString()}`;for(let[e,n]of[[16,16],[48,48]])t.beginPath(),t.arc(e,n,11.5,0,7),t.fill()},[14,14]),transparent:!0,opacity:.9,depthWrite:!1})}function oC(e,t,n,r,i){let a=yS[n.letters],o=bS(a.loud?t.toUpperCase():t,a.wide),s=e=>a.font.replace(`#`,`${e}px`),c=0;h4(8,8,e=>{e.font=s(100),c=Math.max(...o.map(t=>e.measureText(t).width))*a.size*.0082}).dispose();let[l,u]=[Math.max(.36,c/2+.07),o.length*a.size/2+.05],d=ES[n.shape](l,u),f={w:Math.max(...d.map(e=>Math.abs(e.x))),h:Math.max(...d.map(e=>Math.abs(e.y)))},p=i*f.w*.22,m=Math.max(...d.filter(e=>e.y<0&&Math.abs(e.x-p)<.12).map(e=>-e.y),u),h={strokes:[],bits:[],letters:[]};for(let e of n.marks){let{strokes:t=[],bits:n=[],letters:r=[]}=iC[e](f.w,f.h,-i);h.strokes.push(...t),h.bits.push(...n),h.letters.push(...r)}let g=[d,...eC[n.tail](p,-m+.12,p+i*.2,-m-.36),...h.bits],_=g.map(e=>tC(e,mS)),v=10,y=(t,n,r,i=0,a=0)=>{if(!t.length)return;let o=S2(t);t.forEach(e=>e.dispose());let s=new W(o,n);s.position.set(i,a,r),s.renderOrder=v++,e.add(s)},b=()=>new uc({color:fS}),x=n.shape===`dashed`;if(y(g.map(nC),aC(r),-.05,gS,-gS),x||(y([.25,.5,.75,1].flatMap(e=>_.map(t=>nC(t).translate(hS*e,-hS*e,0))),b(),-.03),y(_.map(nC),b(),-.012)),y(g.map(nC),new uc({color:pS}),0),x)for(let e=0;e+6<=d.length;e+=6)h.strokes.push(rC(d.slice(e,e+6-2),mS*.75));y(h.strokes,b(),.012);let S=(t,n,r,i,a,o=0)=>{let s=h4(Math.ceil(t*_S),Math.ceil(n*_S),e=>{e.textAlign=`center`,e.textBaseline=`middle`,e.lineJoin=`round`,r(e)}),c=new W(new rp(t,n),new uc({map:s,transparent:!0,depthWrite:!1}));c.position.set(i,a,.02),c.rotation.z=o,c.renderOrder=v++,e.add(c)};S(l*2.2,u*2.2,e=>{let{width:t,height:n}=e.canvas;e.fillStyle=fS,e.font=s(a.size*_S*.82),o.forEach((r,i)=>e.fillText(r,t/2,n/2+(i-(o.length-1)/2)*a.size*_S))},0,0);for(let e of h.letters)S(e.size,e.size,t=>{let n=t.canvas.width;t.font=`italic 900 ${n*.82}px "Saira Variable", Saira, sans-serif`,t.strokeStyle=t.fillStyle=fS,t.lineWidth=n*.07;for(let r=0;r<=5;r++)t.fillText(e.text,n/2+r*n*.014,n/2+r*n*.014),t.strokeText(e.text,n/2+r*n*.014,n/2+r*n*.014);t.fillStyle=pS,t.fillText(e.text,n/2,n/2)},e.x,e.y,e.turn);return{w:f.w*2,h:f.h*2}}var sC=.68;function cC(e,t){let n=[0,1].map(()=>({root:new H,live:!1,grow:0,v:0,x:0,y:0,vx:0,vy:0,turn:0,vt:0,h:0,w:0,shake:0})),r=new H().add(...n.map(e=>e.root));e.add(r);let i=new rp,a=new H().add(new W(i,new uc),new W(i,new uc({map:t,transparent:!0,depthWrite:!1}))),o=0;function s(e){for(let t of[...e.children])t.geometry.dispose(),t.material.map?.dispose(),t.material.dispose(),t.removeFromParent()}return{root:r,samples:a,say(e,t,r,i){let a=n[e];if(a.live=!!t&&!!r,!t||!r)return;s(a.root);let o=e?1:-1,{w:c,h:l}=oC(a.root,t,r,i,o);Object.assign(a,{w:c*sC,h:l*sC,grow:0,v:0,turn:-o*.5,vt:0,x:NaN,shake:+(r.move===`shake`)})},knock(e,t){n[e].vt+=(e?-1:1)*t*9,n[e].vy+=t*2},tick(e,t,r,i,a){o+=e,n.forEach((n,s)=>{let c=+!!n.live,l=Math.min(e,.033);if(a?n.grow=c:(n.v+=((c-n.grow)*(n.live?330:500)-n.v*(n.live?17:40))*l,n.grow+=n.v*l),n.root.visible=n.grow>.02,!n.root.visible)return;let u=t[s],d=s?-1:1,f=Math.max(-i+n.w/2+.12,Math.min(i-n.w/2-.12,u.x+d*n.w*.17)),p=Math.min(r-n.h/2-.08,Math.max(1.2,u.y)+.93+n.h/2);(Number.isNaN(n.x)||a)&&Object.assign(n,{x:f,y:p,vx:0,vy:0,turn:a?0:n.turn}),n.vx+=((f-n.x)*70-n.vx*11)*l,n.vy+=((p-n.y)*70-n.vy*11)*l,n.x+=n.vx*l,n.y+=n.vy*l,n.vt+=((d*.045-n.turn)*120-n.vt*9)*l,n.turn+=n.vt*l;let m=a?0:n.shake*.012;n.root.position.set(n.x+Math.sin(o*61)*m,n.y+Math.sin(o*47+1)*m,.62),n.root.rotation.set(0,d*.16+n.vx*.05,n.turn+Math.sin(o*53)*m),n.root.scale.setScalar(Math.max(.01,n.grow)*sC)})},drop(){for(let e of n)s(e.root)}}}var[lC,uC,dC]=[36,18,.5],fC=5,pC=new V(0,1,0);function mC(e){let t=_6({shine:0,rim:0,floor:!0,before(t){t.vertexShader=t.vertexShader.replace(`#include <uv_vertex>`,`#include <uv_vertex>
        #ifdef USE_MAP
          vec2 flat_ = vec2(instanceMatrix[3].x + position.x, instanceMatrix[3].z + position.z);
          vMapUv = vec2(flat_.x / ${(lC*dC).toFixed(1)} + .5, 1. - (flat_.y - ${e.toFixed(2)}) / ${(uC*dC).toFixed(1)});
        #endif`)}}),n=new fl(new iu(dC-.006,.3,dC-.006).translate(0,-.15,0),t,lC*uC);n.receiveShadow=!0,v6(n,.005),n.frustumCulled=!1;let r=Array.from({length:lC*uC},(t,n)=>new V((n%lC-lC/2+.5)*dC,0,e+(Math.floor(n/lC)+.5)*dC)),i=Array.from({length:fC},()=>({x:0,z:0,age:9,power:0})),a=new gi,o=new V,s=new br,c=new V(1,1,1),l=new V;r.forEach((e,t)=>n.setMatrixAt(t,a.makeTranslation(e)));let u=0,d=!0;return{mesh:n,dress(e){Object.assign(t,{map:e,needsUpdate:!0})},wave(e,t,n){Object.assign(i[u],{x:e,z:t,power:n,age:0}),u=(u+1)%fC,d=!1},tick(e){if(!d){for(let t of i)t.age+=e;d=i.every(e=>e.age>2),r.forEach((e,t)=>{o.copy(e),l.set(0,0,0);for(let t of d?[]:i){if(t.age>2)continue;let[n,r]=[e.x-t.x,e.z-t.z],i=Math.hypot(n,r)||.001,a=(i-t.age*6.5)/.55,s=t.power*.62*Math.exp(-a*a-t.age*1.9);o.y+=s,l.x+=r/i*s*a*1.5,l.z-=n/i*s*a*1.5}let r=l.length();s.setFromAxisAngle(r?l.divideScalar(r):pC,r),n.setMatrixAt(t,a.compose(o,s,c))}),n.instanceMatrix.needsUpdate=!0}}}}var hC=[0,1],gC=-4.7,_C=.9,vC=90,yC=26,bC=Symbol(`gone`),xC=2.5;function SC(){let e=[0,1].map(()=>new pi(8,8,{type:fe,samples:2})),t=new vp({depthTest:!1,depthWrite:!1,uniforms:{from:{value:e[0].texture},to:{value:e[1].texture},wipe:{value:1},px:{value:new B},dim:{value:1},tint:{value:new U},pool:{value:new di(.5,.5,.3,.4)},dark:{value:.3}},vertexShader:`varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,1.,1.); }`,fragmentShader:`varying vec2 v; uniform sampler2D from,to; uniform float wipe,dim,dark; uniform vec2 px; uniform vec3 tint; uniform vec4 pool;
      vec3 soft(sampler2D s){ vec3 c=vec3(0.); for(int i=0;i<28;i++){ float a=float(i)*2.4; c+=texture2D(s,v+vec2(cos(a),sin(a))*sqrt(float(i)+.5)*.28*px).rgb; } return c/28.; }
      void main(){ float line=v.x+v.y*.35-wipe*1.45; vec3 c=line<0.?soft(to):soft(from);
        // One bright place in the middle of the picture. Everything else steps back into the dark.
        vec2 q=(v-pool.xy)/pool.zw; float near=exp(-dot(q,q)); c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,.86)*mix(dark,1.,near)+tint*near*near; c+=vec3(.9,.8,1.)*smoothstep(.03,0.,abs(line))*step(wipe,.999); gl_FragColor=vec4(c*dim,1.); }`}),n=new W(new rp(2,2),t);n.frustumCulled=!1,n.renderOrder=-10,n.layers.set(1);let r=1;return{quad:n,material:t,get target(){return e[r]},size(n,r){for(let t of e)t.setSize(Math.ceil(n),Math.ceil(r));t.uniforms.px.value.set(l6.back.blur*1.6/n,l6.back.blur*1.6/r)},swap(){r=+!r,t.uniforms.to.value=e[r].texture,t.uniforms.from.value=e[+!r].texture},drop(){e.forEach(e=>e.dispose())}}}function CC(e){let t=new fl(new iu(1,1,1),_6({color:`#ffffff`}),vC);t.castShadow=!0,t.frustumCulled=!1,e.add(t);let n=Array.from({length:vC},()=>({p:new V(0,-9,0),v:new V,q:new br,axis:new V(0,1,0),spin:0,size:0,left:0})),r=new gi,i=new V,a=new br;n.forEach((e,n)=>{t.setMatrixAt(n,r.makeScale(0,0,0)),t.setColorAt(n,new U(`#fff`))});let o=0;return{burst(e,r,i,a,s){for(let c=0;c<i;c++){let i=n[o];i.p.copy(e),i.v.set(g4(-1.4,2.6)*s,g4(.8,4.4),g4(-1.6,1.8)).multiplyScalar(.5+a*.8),i.axis.set(g4(-1,1),g4(-1,1),g4(-1,1)).normalize(),i.spin=g4(4,16),i.size=g4(.025,.08)*(.7+a*.6),i.left=g4(1.2,2.4),t.setColorAt(o,c%3?r:new U(`#fff4dc`)),o=(o+1)%vC}t.instanceColor.needsUpdate=!0},tick(e){n.forEach((n,o)=>{n.left<=0||(n.left-=e,n.v.y-=11*e,n.p.addScaledVector(n.v,e),n.p.y<n.size/2&&n.p.z>gC&&(n.p.y=n.size/2,n.v.set(n.v.x*.6,-n.v.y*.42,n.v.z*.6),n.spin*=.55),n.q.premultiply(a.setFromAxisAngle(n.axis,n.spin*e)),t.setMatrixAt(o,r.compose(n.p,n.q,i.setScalar(n.size*Math.min(1,Math.max(0,n.left)*4)))))}),t.instanceMatrix.needsUpdate=!0}}}window.CompilerBench3D={createRing:(e,{speed:t,still:n,tell:r})=>{let i=new x2({canvas:e,antialias:!0,powerPreference:`high-performance`});i.debug.checkShaderErrors=!1,i.shadowMap.enabled=!0,i.shadowMap.type=1;let a=Math.min(window.devicePixelRatio||1,2),o=[[a,!0],[a,!1],...[1.5,1].filter(e=>e<a).map(e=>[e,!1])],s=0,c=a,l=new eo,u=new eo,d=nx(),{camera:f}=d,p=new ym,m=new oh(`#fff`,150,30,.62,.6);m.position.set(-1.6,7.6,6.4),m.target.position.set(0,.6,0),m.castShadow=!0,m.shadow.mapSize.set(2048,2048),m.shadow.radius=5,m.shadow.bias=-4e-4,m.shadow.normalBias=.02,m.shadow.camera.near=4,m.shadow.camera.far=16;let h=hC.map(e=>{let t=new oh(`#fff`,90,14,.8,.8);return t.position.set(e?4.6:-4.6,3.6,-3.4),t.target.position.set(e?1.8:-1.8,.9,0),l.add(t,t.target),t}),g=new oh(`#fff`,100,26,.85,.9);g.position.set(0,5.6,-8.4),g.target.position.set(0,0,1),g.castShadow=!0,g.shadow.mapSize.set(1024,1024),g.shadow.radius=6,g.shadow.bias=-6e-4,g.shadow.normalBias=.03,g.shadow.camera.near=3,g.shadow.camera.far=20;let _=new ch(`#fff`,0,9,1.6),v=[0,1].map(()=>new ch(`#fff`,0,14,1.7));l.add(p,m,m.target,g,g.target,_,...v);let y={lamps:v,key:m},b=mC(gC),x=new u8(new rp(18,9),{textureWidth:640,textureHeight:360,multisample:0,clipBias:.002,shader:{name:`WetFloor`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},much:{value:.5},far:{value:null},size:{value:new B(1,1)},brim:{value:.3},dark:{value:.3},pool:{value:new di(.5,.5,.3,.4)}},vertexShader:`uniform mat4 textureMatrix; varying vec4 u; varying vec3 at; void main(){ u=textureMatrix*vec4(position,1.); at=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform sampler2D tDiffuse,far; uniform float much,brim,dark; uniform vec2 size; uniform vec4 pool; varying vec4 u; varying vec3 at;
        float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
        float n(vec2 p){ vec2 i=floor(p),k=fract(p); k=k*k*(3.-2.*k); return mix(mix(h(i),h(i+vec2(1,0)),k.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),k.x),k.y); }
        void main(){ vec2 p=u.xy/u.w; vec3 c=vec3(0.); for(int i=-3;i<=3;i++) c+=texture2D(tDiffuse,p+vec2(float(i)*.0011,float(i)*.0042)).rgb; // Wet in some spots, dry in others.
          float wet=smoothstep(.35,.7,n(at.xz*.9)*.7+n(at.xz*3.1)*.3); c=c/7.*(.3+.9*wet);
          // The mirror only knows what stands on the stage. The place behind it is turned over at the back edge, and it runs the way light does on wet ground.
          vec2 s=gl_FragCoord.xy/size; float deep=max(0.,brim-s.y); vec2 q=vec2(s.x+(n(at.xz*vec2(5.,14.))-.5)*.02,brim+deep*1.5); vec3 b=vec3(0.); for(int i=-4;i<=4;i++) b+=texture2D(far,q+vec2(float(i)*.0015,float(i)*.011)).rgb;
          vec2 g=(q-pool.xy)/pool.zw; b=b/9.*mix(dark,1.,exp(-dot(g,g)))*exp(-deep*3.4)*(.45+.75*wet); gl_FragColor=vec4((c+b)*much,1.); }`}}),S=x.material;S.transparent=!0,S.blending=2,S.depthWrite=!1,x.rotation.x=-Math.PI/2,x.position.set(0,.003,-.20000000000000018);let C=new uc,w=new W(new iu(18,.035,.04),C);w.position.set(0,.02,gC);let T=new W(new rp(40,14).translate(0,-7,0),new vp({uniforms:{tint:{value:new U}},vertexShader:`varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec3 p; uniform vec3 tint; void main(){ float d=-p.y; float seam=smoothstep(.03,.0,abs(fract(p.x/1.5)-.5)*1.5); gl_FragColor=vec4(tint*(.05+.3*exp(-d*1.5)+.9*exp(-d*22.))*(1.-seam*.35),1.); }`}));T.position.set(0,0,4.31),l.add(b.mesh,x,w,T);let E=[-1,1].map(e=>{let t=new vp({transparent:!0,depthWrite:!1,blending:2,side:2,uniforms:{tint:{value:new U},much:{value:.12}},vertexShader:`varying float h; varying vec3 n,e; void main(){ h=uv.y; vec4 p=modelViewMatrix*vec4(position,1.); n=normalize(normalMatrix*normal); e=normalize(-p.xyz); gl_Position=projectionMatrix*p; }`,fragmentShader:`varying float h; varying vec3 n,e; uniform vec3 tint; uniform float much; void main(){ float edge=pow(abs(dot(normalize(n),normalize(e))),2.2); gl_FragColor=vec4(tint*much*edge*h*h,1.); }`}),n=new W(new su(.12,1.5,8,40,1,!0).translate(0,-4,0),t);return n.position.set(e*3.4,7,-2.6),l.add(n),{cone:n,m:t,s:e}}),D=[-4.4,-1.9].map((e,t)=>{let n=new vp({transparent:!0,depthWrite:!1,blending:2,uniforms:{t:{value:0},tint:{value:new U},much:{value:0}},vertexShader:`varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 v; uniform float t,much; uniform vec3 tint;
        float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
        float n(vec2 p){ vec2 i=floor(p),k=fract(p); k=k*k*(3.-2.*k); return mix(mix(h(i),h(i+vec2(1,0)),k.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),k.x),k.y); }
        void main(){ vec2 p=vec2(v.x*9.,v.y*2.2); float a=n(p+vec2(t*.16,-t*.05))*.6+n(p*2.3-vec2(t*.1,t*.04))*.4; a=smoothstep(.25,.95,a)*pow(max(1.-v.y,0.),1.7)*smoothstep(0.,.05,v.y);
          float mid=exp(-pow((v.x-.5)*3.4,2.)); gl_FragColor=vec4(tint*a*much*(.25+mid),1.); }`}),r=new W(new rp(18,t?1.1:2.4),n);return r.position.set(0,t?.55:1.2,e),l.add(r),n}),O=y4(),k=Array.from({length:yC},(e,t)=>{let n=new W(new rp(1,1),new uc({map:O,transparent:!0,opacity:0,depthWrite:!1}));return n.position.set(g4(-6,6),g4(0,.6),g4(-4.5,-1.8)),n.userData={age:t/yC,pace:g4(.05,.11)},l.add(n),n}),A=Array.from({length:4},()=>{let e=new W(new ip(.86,1,72),new uc({transparent:!0,blending:2,depthWrite:!1}));return e.rotation.x=-Math.PI/2,e.visible=!1,l.add(e),{m:e,age:1,size:1}}),j=new W(new ip(.62,.7,64),new uc({transparent:!0,opacity:.8,blending:2,depthWrite:!1}));j.rotation.x=-Math.PI/2,j.position.y=.006,l.add(j);let M=SC();l.add(M.quad);let N=CC(l),P=cC(l,O),F=sS(l,gC),ee=lS(l),te=dS(l,8),ne=v5(l),re=new W(new rp(40,24),new vp({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},much:{value:0},tint:{value:new U},at:{value:new B},way:{value:1}},vertexShader:`varying vec2 p; void main(){ p=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 p; uniform float t,much,way; uniform vec3 tint; uniform vec2 at;
      float h(float n){ return fract(sin(n*91.7)*4375.5); }
      void main(){ vec2 q=p-at; float lane=floor(q.y*7.+q.x*way*.9); float x=q.x*way*.32-t*(2.2+h(lane)*3.); float s=smoothstep(.72,1.,h(lane+floor(x)*17.))*smoothstep(0.,.25,fract(x))*smoothstep(1.,.3,fract(x));
        float near=exp(-dot(q,q)*.45); vec3 c=tint*(.05+.5*near)+mix(tint,vec3(1.),.35)*s*.75; gl_FragColor=vec4(c,much); }`}));re.position.set(0,0,-1.35),re.layers.set(1),re.visible=!1,l.add(re);let ie=tx(l),ae=rS(i),oe=!0,se=0,ce=null,le=new B,ue=[null,null],de=[null,null],fe=hC.map(()=>({pose:{},far:0,flag:!1})),pe=[-3,3],me=[new U,new U],he=119,ge=0,_e=0,ve=null,ye={uKey:{value:new V(0,1,1)},uGain:{value:1},uLeft:{value:new U},uRight:{value:new U},uHaze:{value:new U}},be=null,xe=[null,null],Se={w:0,h:0},Ce=0,we=0,Te=0,Ee=1,et=0,tt=0,nt=0,rt=0,it=0,at=0,ot=!0,I=0,st=0,ct=0,lt=6,L=0,ut=0,dt=null,ft=0,pt=0,mt=1,ht=0,gt=new V,_t=[new V,new V];function vt(){i.setPixelRatio(c),i.setSize(Se.w,Se.h,!1),ae.size(Se.w,Se.h,c),S.uniforms.size.value.set(Se.w*c,Se.h*c),M.size(Se.w*1.2,Se.h*1.2)}let yt=()=>({middle:Se.w/2,floor:(d.half.h*2-ge)*he,unit:he,width:Se.w,height:Se.h});function*bt(e,t=e){if(!ve||!Se.w)return;for(let e of Object.keys(m6))m6[e].value=ye[e].value;Ce+=e,tt+=(et-tt)*Math.min(1,e*2);for(let e of hC)ue[e]?.chest(_t[e]);let r=(_t[0].x+_t[1].x)/2;L=Math.max(0,L-t/2.6);let a=Math.sin((1-L)*Math.PI*2)*(L>0?3.4:0)*mt,o=nt*1.3+r*.35+Math.sin(Ce*.23)*.22+a;rt+=(o-rt)*(n?1:Math.min(1,t*(L>0?7:3.2))),ut=n?0:Math.max(0,Math.min(1,ut+(dt===null?-t/.22:t/.3)));let s=ut*ut*(3-2*ut);if(ht*=Math.exp(-t*9),d.aim(rt+ht+s*(ft?1.6:-1.6),.55-Math.sin(L*Math.PI)*.75-s*.5,1-s*.5,s*(pt+(ft?-1:1)*d.half.w*.16),s*(1.12-d.middle)),re.visible=ut>0,re.visible){let e=re.material.uniforms;e.much.value=s,e.t.value+=t,e.way.value=ft?-1:1,e.at.value.set(pt,1.2),e.tint.value.copy(me[ft])}ie.tick(t,s,n),ne.tick(e*1e3,yt()),ve.tick(Ce,e,y),ve.show.tick(Ce,e,tt),be?.tick(Ce,e,tt),F.tick(Ce),ee.tick(e),D.forEach((e,t)=>{e.uniforms.t.value=Ce*(t?1.4:1)}),N.tick(e),b.tick(e),P.tick(t,_t,f.position.y-.55+d.half.h-_e/he,d.half.w,n);for(let t of hC)ue[t]?.tick(Ce,e),ue[t]?.limbs.forEach((n,r)=>te.move(t*4+r,gt.setFromMatrixPosition(n.matrixWorld),e,r<2?.17:.13));let c=S.uniforms;gt.set(0,0,gC).project(f),c.brim.value=gt.y*.5+.5,c.far.value=M.target.texture,E.forEach(({cone:e,m:t,s:n},r)=>{e.rotation.z=n*(.34+Math.sin(Ce*.5+r*2)*.13)*-1,e.visible=ve.light.beams>0,t.uniforms.much.value=ve.light.beams*(1+tt*1.2+at*1.2)});for(let t of k){let n=t.userData;n.age+=e*n.pace,n.age>1&&(n.age=0,t.position.set(g4(-6,6),g4(0,.5),g4(-4.5,-1.8))),t.position.y+=e*.1,t.position.x+=e*.12,t.scale.setScalar(1.4+n.age*2.2),t.material.opacity=Math.sin(n.age*Math.PI)*.06}for(let t of A)t.age>=1||(t.age=Math.min(1,t.age+e*1.9),t.m.visible=t.age<1,t.m.scale.setScalar(.3+(1-(1-t.age)**3)*t.size),t.m.material.opacity=(1-t.age)**2*.9);at=Math.max(0,at-e*3.4),_.intensity=at*at*26;let p=ue[it];j.visible=!!p&&et<.5,p&&(j.position.x=pe[it]),j.scale.setScalar(1+Math.sin(Ce*2.4)*.04),Ee=n?1:Math.min(1,Ee+e/_C),M.material.uniforms.wipe.value=Ee,M.material.uniforms.dim.value=1-tt*.3,yield,oe&&ve.show.film?.(i,l,_t,[x,M.quad,j],Ce),yield,i.setRenderTarget(M.target),i.render(u,f),i.setRenderTarget(null),yield,se=Math.max(0,se-t),ae.draw(l,u,f,P.root,Ce,se>.045?2:+(se>0),le,t,oe)}let xt=null;function St(e,t=e){let n=bt(e,t);for(;!n.next().done;);xt?.()}function Ct(e){s=e,[c,oe]=o[s],vt()}function wt(e){if(e>250||(I+=e,++st<90))return;let t=I/st;I=st=0,ct=t<20?ct+1:0,t>=26&&s<o.length-1?Ct(s+1):ct>6&&s&&lt&&(lt--,ct=0,Ct(s-1))}function Tt(e){Te=requestAnimationFrame(Tt);let n=e-(we||e);we=e,ot&&an&&(wt(n),St(Math.min(50,n)/1e3*t(),Math.min(50,n)/1e3))}function Et(){n&&!Te&&an&&(Te=requestAnimationFrame(()=>{Te=0,en()}))}function en(){for(let e of hC)ue[e]?.settle();St(0)}let tn=new IntersectionObserver(([e])=>{ot=e?.isIntersecting??!0,we=0});tn.observe(e);function nn(e){ve&&(h[e].color.set(ve.light.edges[e]),h[e].intensity=190)}function rn(e){e.traverse(e=>{if(e instanceof W||e instanceof wl){e instanceof fl&&e.dispose(),e.geometry.dispose();for(let t of[e.material].flat())t.map?.dispose(),t.dispose()}}),e.removeFromParent()}let an=!1,on=!1,sn=null,cn=e=>{!an&&!on&&r?.(e)};async function ln(){if(await wb(),on)throw bC}let un=s8(i,f,ln),dn=new l_(i),fn=new H().add(...o8()),pn=Eb(async()=>{!an&&ve&&Se.w&&await hn(),Et()},e=>{on||(sn=e,vn())}),mn=(e,t)=>{on||pn.add(e,t)};async function hn(){let{tags:e,inks:t,last:n,page:i}=ae.samples;await un(P.samples,i,{last:!0}),await un(P.root,i,{last:!0}),await un(n,i,{last:!0}),await un(t,i),await un(e,l),await un(fn,l),await un(u,u),await un(l,l,{tell:e=>cn(.7+e*.2)});let a=bt(0);for(let e of[.92,.94,.96,.98]){if(await ln(),a.next().done)break;cn(e)}we=0,an=!0,r?.(1);for(let e of hC)mn(`fade ${e}`,async()=>{de[e]&&await un(de[e],l,{faded:!0})})}async function gn(e){let t=(C9[e]??C9[0])();await ln();let n=o7(t.fans);await ln();let{light:r}=t,a=await t8(dn,r,un);l.environment??=a.texture,cn(.3);for(let e of hC){let r=xe[e];r&&(await ln(),n.dress(e,me[e]),t.show.dress(e,r,me[e]))}let o=new eo;o.add(t.far,t.show.root,n.root),i.initTexture(t.floor.map),await un(ae.samples.tags,o),o.fog=t.fog,await un(o,o,{tell:e=>cn(.3+e*.1)}),await un(t.near,l);let s=F.make(t.weather);await un(s,l),await ln(),ve?(M.swap(),Ee=0,rn(u),rn(ve.near),ve.show.drop?.(),ve.floor.map.dispose()):Ee=1,ve=t,be=n,u=o,l.add(t.near),b.dress(t.floor.map),S.uniforms.much.value=t.floor.mirror,C.color.set(t.edge).multiplyScalar(2.2),T.material.uniforms.tint.value.set(t.edge),m.color.set(r.key.color),m.intensity=r.key.power*xC,m.position.set(...r.key.at),m.angle=r.key.wide,m.penumbra=r.key.soft,p.color.set(r.sky),p.groundColor.set(r.ground),p.intensity=r.ambient,v.forEach((e,t)=>{let n=r.lamps[t];e.color.set(n.color),e.intensity=n.power,e.position.set(...n.at)}),ce?.dispose(),ce=a,l.environment=ce.texture,ye.uKey.value.set(...r.key.at).normalize(),ye.uLeft.value.set(r.edges[0]),ye.uRight.value.set(r.edges[1]);let{pool:c}=r;g.color.set(c.color),g.intensity=c.lamp*xC,Object.assign(M.material.uniforms,{dark:{value:c.dark},tint:{value:new U(c.color).multiplyScalar(c.power)},pool:{value:new di(...c.at,c.wide,c.tall)}}),D.forEach((e,t)=>{e.uniforms.tint.value.set(c.color),e.uniforms.much.value=r.mist*(t?.22:.42)}),Object.assign(S.uniforms,{dark:{value:c.dark},pool:M.material.uniforms.pool}),ae.dress(r),ye.uGain.value=Math.PI*new V(...r.key.at).lengthSq()/m.intensity,ye.uHaze.value.copy(t.fog.color);for(let e of hC)xe[e]&&nn(e);for(let e of k)e.material.color.set(t.edge).lerp(new U(`#fff`),.5);F.dress(s)}async function _n(e,t,n){let r=new H,i=yb(r,e,t,n,O);cn(e?.6:.45),await ln(),await un(r,l,{tell:t=>cn((e?.6:.45)+t*.1)}),an&&await un(r,l,{faded:!0}),ve?.show.dress(e,t,i.color),await ln(),ue[e]?.drop(),de[e]?.removeFromParent(),de[e]=r,l.add(r),i.place(pe[e]),i.pose(fe[e].pose,fe[e].far/he),i.surrender(fe[e].flag),i.settle(),ue[e]=i,me[e].copy(i.color),xe[e]=t,nn(e),E[e].m.uniforms.tint.value.copy(i.color),i.limbs.forEach((t,n)=>te.color(e*4+n,i.color)),be?.dress(e,i.color),it===e&&j.material.color.copy(i.color).multiplyScalar(1.6)}function vn(){on||(on=!0,an=!1,pn.clear(),cancelAnimationFrame(Te),tn.disconnect(),ve&&(rn(ve.near),ve.show.drop?.(),ve.floor.map.dispose()),rn(u),rn(l),x.dispose(),M.drop(),P.drop(),ne.drop(),ie.drop(),ae.drop(),ce?.dispose(),dn.dispose(),e4(),u3(),i.dispose(),i.forceContextLoss(),r?.(0))}return mn(`shapes`,()=>vb(ln)),n||(Te=requestAnimationFrame(Tt)),{film(e){xt=e},size(e,t,n,r,i){e&&t&&(_e=r,Se={w:e,h:t},he=n[0].width/1.8,ge=(t-n[0].floor)/he,d.fit(e/he,t/he,t/he/2-ge),ie.place(i&&{x:(i.x-e/2)/he,y:(t-i.y)/he-ge,width:i.width/he,height:i.height/he},d),n.forEach((t,n)=>{pe[n]=(t.x-e/2)/he,ue[n]?.place(pe[n]),h[n].target.position.x=pe[n],h[n].position.x=pe[n]+(n?2.2:-2.2)}),vt(),an||mn(`size`,()=>{}),Et())},dress(e,t,n){fe[e]={pose:{},far:0,flag:!1},mn(`dress ${e}`,()=>_n(e,t,n))},pose(e,t,n){Object.assign(fe[e],{pose:t,far:n}),ue[e]?.pose(t,n/he),Et()},surrender(e,t){fe[e].flag=t,ue[e]?.surrender(t),Et()},scene(e){mn(`scene`,()=>gn(e))},pick(e){it=e,j.material.color.copy(me[e]).multiplyScalar(1.6),Et()},hit({on:e,power:t,clean:r}){let[i,a]=[ue[e],+!e];if(!i||n)return;let o=e?1:-1;if(i.chest(gt),_.position.set(gt.x-o*.7,gt.y,1.3),!r){_.color.set(`#fff1cf`),at=Math.max(at,.4),b.wave(gt.x,0,.12);return}_.color.copy(me[a]),at=Math.max(at,.35+t*.85),i.flash(.2+t*.8),t>.75&&(se=.09,le.set(.5+gt.x/d.half.w/2,(gt.y-f.position.y+.55+d.half.h)/d.half.h/2)),P.knock(e,t),b.wave(gt.x,0,.12+t*.8),be?.cheer(a,.4+t*.9),t>.3&&ve?.react?.(t,me[a]),ht=o*(.15+t*.75),t>.55&&ae.ripple(.5+gt.x/d.half.w/2,(gt.y-f.position.y+.55+d.half.h)/d.half.h/2,t*.7),ee.burst(gt.clone().setX(gt.x-o*.45),me[a],t,o),N.burst(gt.clone().setX(gt.x-o*.4),me[e],Math.round(4+t*26),t,o);let s=A.find(e=>e.age>=1)??A[0];s.age=0,s.size=1.2+t*3.4,s.m.position.set(gt.x,.012,0),s.m.material.color.copy(me[a]).multiplyScalar(1.8)},say(e,t,n){mn(`say ${e}`,()=>P.say(e,t,n,me[e]))},mood(e){et=e,Et()},result(e){be?.end(e),e===null||n||(L=1,mt=e?1:-1)},focus(e){dt=e,e!==null&&(ft=e,pt=_t[e].x)},chart(e){ie.show(e),Et()},board(e){ie.raise(e),Et()},show:ne.show,ripple(e,t){!n&&Se.w&&ae.ripple(e.x/Se.w,1-e.y/Se.h,t)},look(e){nt=e},async ready(){if(await pn.idle(),sn)throw sn;if(on)throw bC;n&&(cancelAnimationFrame(Te),Te=0,en())},stop:vn}},createBooth:async function(){let e=new x2({alpha:!0,antialias:!0,preserveDrawingBuffer:!0,powerPreference:`high-performance`});e.debug.checkShaderErrors=!1,e.setPixelRatio(1),e.setClearColor(0,0),e.toneMapping=4,e.toneMappingExposure=1.18,e.shadowMap.enabled=!0,e.shadowMap.type=1;let[t,n]=[1024,896];e.setSize(t,n,!1);let r=new eo,i=new ih(20,1,1,60),a=new oh(c8.key.color,c8.key.power,30,c8.key.wide,c8.key.soft);a.position.set(...c8.key.at),a.target.position.set(0,.8,0),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.radius=5,a.shadow.bias=-4e-4,a.shadow.normalBias=.02;let o=c8.edges.map((e,t)=>{let n=new oh(e,130,16,.8,.8);return n.position.set(t?3:-3,3,-3.2),n.target.position.set(0,.8,0),r.add(n,n.target),n});r.add(a,a.target,new ym(c8.sky,c8.ground,c8.ambient));let s=s8(e,i,wb),c=new l_(e);await wb();let l=await t8(c,c8,s);r.environment=l.texture,await wb();let u=await n8(c,s);r.environmentIntensity=.9;let d=y4();function f(a,o,s){let{width:c,height:l}=s,u=s.getContext(`2d`);if(!u||!c||!l)return;(c>t||l>n)&&(t=Math.max(c,t),n=Math.max(l,n),e.setSize(t,n,!1));let[d,f]=[(o.left+o.right)/2,(o.top+o.bottom)/2],[p,m]=[(o.right-o.left)/2/10,(o.top-o.bottom)/2/10];i.position.set(d,f,10),i.projectionMatrix.makePerspective(-p,p,m,-m,1,60),i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),r.add(a),e.setViewport(0,0,c,l),e.setScissor(0,0,c,l),e.setScissorTest(!0),e.render(r,i),r.remove(a),u.clearRect(0,0,c,l),u.drawImage(e.domElement,0,n-l,c,l,0,0,c,l)}let p=e=>e.traverse(e=>{if(e instanceof W){E2(e.geometry);for(let t of[e.material].flat())t.map&&t.map!==d&&t.map.dispose(),t.dispose()}}),m=new H;await vb(wb),yb(m,0,l8,`#ffffff`,d).pose({},0),await wb(),await w3(wb),m.add(T3({holder:l8,rivals:[]},u.texture)),await wb();for(let e of[f3.vinyl(`#ffffff`),f3.cloth(`#ffffff`,{side:2}),f3.cloth(`#ffffff`,{vertexColors:!0}),new uc,new uc({map:d,transparent:!0,side:2})])m.add(new W(T2(`sample`,()=>new rp),e));return await s(new H().add(...o8()),r),await s(m,r,{last:!0}),await wb(),f(m,r8,Object.assign(document.createElement(`canvas`),{width:8,height:8})),{fighter(e,t,n=1){let r=new H,i=yb(r,+(n<0),e,t,d);i.place(0),i.pose({},0),i.settle();let a=Math.random()*9;return{pose(e,t){i.pose(e,0),a+=t,t?i.tick(a,t):(i.tick(a,0),i.settle())},turn(e){r.rotation.y=e*.5},draw(e){o[0].color.set(c8.edges[0]).lerp(new U(t),.4),f(r,r8,e)},drop(){i.drop()}}},belt(e){let t=new H,n=T3(e,u.texture);return n.rotation.x=.1,t.add(n),{pose(){},turn(e){n.rotation.y=e*.3,n.rotation.x=.1+Math.abs(e)*.05},draw(e){f(t,i8,e)},drop(){p(t)}}},stop(){l.dispose(),u.dispose(),d.dispose(),e.dispose(),e.forceContextLoss()}}},createStorm:function(e){let t=e.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,powerPreference:`high-performance`});if(!t)return null;let n=[];function r(e,r){let i=t.createProgram();for(let[n,a]of[[t.VERTEX_SHADER,e],[t.FRAGMENT_SHADER,r]]){let e=t.createShader(n);t.shaderSource(e,a),t.compileShader(e),t.attachShader(i,e)}t.linkProgram(i),n.push(i);let a=new Map;return{p:i,at:e=>(a.has(e)||a.set(e,t.getUniformLocation(i,e)),a.get(e))}}let[i,a,o,s]=[r(`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0, 1); }`,b),r(x,`#version 300 es
precision mediump float;
in vec2 uv; in vec4 tint; flat in float rock; out vec4 o;
void main() {
  if (rock > 0. && rock < .9) { o = vec4(tint.rgb, 1) * min(1., tint.a); return; }
  if (rock > 0.) { vec2 q = abs(uv); if (q.x + q.y * .7 > .9 || q.y > .8) discard; o = vec4(tint.rgb * (.7 + .5 * step(uv.x + uv.y, .1)), 1) * min(1., tint.a); return; }
  float d = length(uv), g = smoothstep(1., 0., d); g *= g;
  if (rock < -1.5) g = exp(-pow((d - .86) * 14., 2.)) * .8;
  vec3 c = min(vec3(1), tint.rgb * g * tint.a + g * g * g * tint.a * .8); o = vec4(c, max(c.r, max(c.g, c.b)));
}`),r(S,C),r(w,T)],c=t.getExtension(`KHR_parallel_shader_compile`),l=()=>!c||n.every(e=>t.getProgramParameter(e,c.COMPLETION_STATUS_KHR)),[u,d,f]=[1,1,1],p=1,m=t.createVertexArray(),h=t.createVertexArray(),_=!1;function v(){_=!0,t.bindVertexArray(h),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW);let e=t.getAttribLocation(a.p,`corner`);t.enableVertexAttribArray(e),t.vertexAttribPointer(e,2,t.FLOAT,!1,0,0)}function y(e,{p:n},r){let i=r.reduce((e,[,t])=>e+t,0),a=t.createVertexArray(),o=t.createBuffer();t.bindVertexArray(a),t.bindBuffer(t.ARRAY_BUFFER,o),t.bufferData(t.ARRAY_BUFFER,e,t.STATIC_DRAW);let s=0;for(let[e,a]of r){let r=t.getAttribLocation(n,e);t.enableVertexAttribArray(r),t.vertexAttribPointer(r,a,t.FLOAT,!1,i*4,s*4),s+=a}return{vao:a,buffer:o,n:e.length/i}}let E=e=>y(j(e),o,[[`spot`,2],[`side`,2],[`how`,4]]),D=null,M=null,N=null,P=[],F={x:0,y:0},ee=null,te=null,ne=!1,re={x:0,y:0},ie=()=>{for(let e of[D,M,N])e&&(t.deleteVertexArray(e.vao),t.deleteBuffer(e.buffer));D=M=N=null,P=[]};function ae(){[u,d]=[window.innerWidth,window.innerHeight],f=Math.min(window.devicePixelRatio,u<700?1.5:1.25)*(ne?1:p);let[t,n]=[Math.round(u*f),Math.round(d*f)];(e.width!==t||e.height!==n)&&(e.width=t,e.height=n)}function oe({p:e,at:n},r){t.useProgram(e),t.uniform2f(n(`size`),u,d),t.uniform2f(n(`at`),r.at.x,r.at.y),t.uniform4f(n(`ring`),r.ring.left,r.ring.top,r.ring.right,r.ring.bottom),t.uniform1f(n(`omen`),r.omen),t.uniform1f(n(`t`),r.t),t.uniform1f(n(`now`),performance.now()%1e6/1e3),t.uniform3fv(n(`mine`),r.mine),t.uniform1f(n(`way`),r.way),t.uniform1f(n(`reach`),r.reach),t.uniform1i(n(`kind`),g.indexOf(r.kind))}function se({at:e},n){t.uniform1f(e(`held`),+!!ee),t.uniform2f(e(`slid`),window.scrollX-re.x,window.scrollY-re.y),t.uniform1f(e(`lived`),+!!te),t.uniform4f(e(`view`),n.view.left,n.view.top,n.view.width,n.view.height),t.uniform1i(e(`paper`),0),t.uniform1i(e(`live`),1);for(let[e,n]of[ee,te].entries())t.activeTexture(t.TEXTURE0+e),t.bindTexture(t.TEXTURE_2D,n);t.activeTexture(t.TEXTURE0)}return{ready:l,strike:function({kind:e,at:t,way:n,reach:r},i){if(ie(),F=t,l()){if(P=i.slice(0,14),(e===`shards`||e===`frost`)&&(N=y(A(t,r),s,[[`spot`,2],[`mid`,2],[`luck`,2]])),e===`bolt`){let e=O(t,r,n);D=E(e.light),M=E(e.marks)}e===`crack`&&(M=E(k(t,r,n)))}},frame:function(n){if(l()&&!t.isContextLost()){_||v(),ae(),t.viewport(0,0,e.width,e.height),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),oe(i,n),t.uniform1f(i.at(`dpr`),f),se(i,n),t.uniform4fv(i.at(`kept`),Array.from({length:4},(e,t)=>{let r=n.kept[t];return r?[r.left,r.top,r.right,r.bottom]:[0,0,0,0]}).flat()),t.uniform2f(i.at(`moved`),n.at.x-F.x,n.at.y-F.y),t.uniform1i(i.at(`boxes`),P.length),P.length&&(t.uniform4fv(i.at(`box`),P.flatMap(({box:e})=>[e.x,e.y,e.width,e.height])),t.uniform4fv(i.at(`shove`),P.flatMap(e=>[e.x,e.y,e.turn*Math.PI/180,e.delay/1e3]))),t.bindVertexArray(m),t.drawArrays(t.TRIANGLES,0,3);for(let[e,r]of[[M,1],[D,0]])!e||n.t<0||(oe(o,n),t.uniform2f(o.at(`moved`),n.at.x-F.x,n.at.y-F.y),t.uniform1f(o.at(`look`),r),t.bindVertexArray(e.vao),t.drawArrays(t.TRIANGLES,0,e.n));if(N?.n&&n.t>=0){oe(s,n),se(s,n),t.uniform2f(s.at(`moved`),n.at.x-F.x,n.at.y-F.y),t.bindVertexArray(N.vao);for(let e of n.kind===`frost`?[0]:[1,0])t.uniform1f(s.at(`lying`),e),t.drawArrays(t.TRIANGLES,0,N.n)}oe(a,n),t.bindVertexArray(h),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,u<700?420:800)}},size:ae,gl:t,hold(e){ee=e,ne=!1,re={x:window.scrollX,y:window.scrollY}},holds:()=>ee!==null,film(e){te??=t.createTexture(),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,te);for(let[e,n]of[[t.TEXTURE_MIN_FILTER,t.LINEAR],[t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE],[t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE]])t.texParameteri(t.TEXTURE_2D,e,n);t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e),t.activeTexture(t.TEXTURE0)},pose(){ne=!0,ae()},coarser(){p=Math.max(.5,p*.8)},stop(){ie(),ee=null;for(let e of n)t.deleteProgram(e);t.getExtension(`WEBGL_lose_context`)?.loseContext()}}},createPaper:function(e,t){let n=document.querySelector(`.app`);if(!n||!f())return null;let r=e.gl,i=t,a=n.cloneNode(!0),o=[...a.querySelectorAll(`*`)],s=[...n.querySelectorAll(`*`)].flatMap((e,t)=>e.scrollTop||e.scrollLeft?[[o[t],e.scrollLeft,e.scrollTop]]:[]),c=[...n.querySelectorAll(`canvas`)];for(let[e,t]of[...a.querySelectorAll(`canvas`)].entries())!t.closest(`.stage`)&&c[e]?.width&&t.getContext(`2d`)?.drawImage(c[e],0,0);for(let e of a.querySelectorAll(`.stage`))e.replaceChildren();for(let e of a.querySelectorAll(`[id]`))e.removeAttribute(`id`);let l=document.createElement(`style`);l.textContent=`.paper, .paper *, .paper *::before, .paper *::after { animation: none !important; transition: none !important; }`;let u=document.createElement(`div`);u.inert=!0,u.setAttribute(`drawable`,``),u.className=`paper`,u.style.cssText=`position:relative;overflow:hidden;width:${window.innerWidth}px;height:${window.innerHeight}px;background:${getComputedStyle(document.body).background}`;let d=n.getBoundingClientRect();a.style.cssText+=`;position:absolute;left:${d.left}px;top:${d.top}px;width:${d.width}px`,u.append(l,a),i.setAttribute(`content`,`drawable`),i.setAttribute(`layoutsubtree`,``),i.append(u);for(let[e,t,n]of s)e.scrollTo(t,n);let p=r.createTexture(),m=!1;function h(){if(!m)try{let t=i.getElementImageDefaultSize?.(u)??{width:window.innerWidth*window.devicePixelRatio,height:window.innerHeight*window.devicePixelRatio};if(r.bindTexture(r.TEXTURE_2D,p),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.texStorage2D(r.TEXTURE_2D,1,r.RGBA8,Math.round(t.width),Math.round(t.height)),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,u),r.getError())return;m=!0,e.hold(p)}catch{}}return t.addEventListener(`paint`,h),e.pose(),i.requestPaint?.(),{stop(){t.removeEventListener(`paint`,h),e.hold(null),u.remove()}}}}})();