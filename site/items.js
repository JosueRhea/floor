/* Furniture and fixtures: default sizes in feet, and a simple 3D shape for each type.
   In an item's own space the front faces -z, the back is +z, and y=0 is its lowest point. */
const ITEMS={desk:[4.5,2.3,2.45,'#6b4032'],table:[4,3,2.45,'#8a6545'],chair:[2,2,3.2,'#1f2023'],sofa:[6,2.8,2.6,'#9a5232'],bed:[5,6.7,3.5,'#d9d6cf'],tv:[5.5,.2,3.1,'#101113'],monitor:[2,.6,1.5,'#15161a'],laptop:[1.1,.8,.75,'#8d9096'],
 ac:[3,.75,1,'#f4f4f2'],cart:[1.5,1,2.6,'#26272a'],shelf:[3,1,6,'#8a6545'],cabinet:[3,1.6,3,'#8b8d8c'],counter:[6,2.1,3,'#c9c6bf'],fridge:[3,2.6,5.8,'#c7cacc'],stove:[2.5,2.1,3,'#3a3b3e'],sink:[2,1.7,2.8,'#ecebe7'],toilet:[1.5,2.4,2.5,'#f1f0ec'],
 bathtub:[5,2.5,1.8,'#f1f0ec'],shower:[3,3,6.8,'#b9d3dc'],plant:[1.4,1.4,3.5,'#4f7a3f'],rug:[6,4,.05,'#9b8d7c'],lamp:[1.2,1.2,5,'#e9dfc6'],light:[4,4,.15,'#ffffff'],bag:[1,.7,1.4,'#27364a'],other:[2,2,2,'#a5a39c']};
const buildItem=it=>{const g=new THREE.Group(),{w:W,d:D,h:H}=it,c=it.color,dark='#1b1c1e',metal='#a8abae',mats={};
 const mat=(k,glow)=>mats[k+!!glow]||=glow?new THREE.MeshBasicMaterial({color:k}):new THREE.MeshLambertMaterial({color:k});
 const add=(geo,k,x,y,z,glow)=>{const m=new THREE.Mesh(geo,mat(k,glow));m.position.set(x,y,z);m.castShadow=!glow;m.receiveShadow=!glow;g.add(m);return m};
 const box=(w,h,d,x,y,z,k,glow)=>add(new THREE.BoxGeometry(Math.max(w,.02),Math.max(h,.02),Math.max(d,.02)),k,x,y+h/2,z,glow);
 const cyl=(r1,r2,h,x,y,z,k)=>add(new THREE.CylinderGeometry(r1,r2,h,20),k,x,y+h/2,z);
 const soft=(w,h,d,x,y,z,k,r)=>{r=Math.min(r,w/2-.01,d/2-.01);const s=new THREE.Shape(),a=w/2,b=d/2;s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.quadraticCurveTo(a,-b,a,-b+r);s.lineTo(a,b-r);s.quadraticCurveTo(a,b,a-r,b);s.lineTo(-a+r,b);s.quadraticCurveTo(-a,b,-a,b-r);s.lineTo(-a,-b+r);s.quadraticCurveTo(-a,-b,-a+r,-b);const m=add(new THREE.ExtrudeGeometry(s,{depth:h,bevelEnabled:false,curveSegments:8}),k,x,y+h,z);m.rotation.x=Math.PI/2;return m};
 const B={
 desk(){soft(W,.1,D,0,H-.1,0,c,.2);for(const s of[-1,1]){box(.22,H-.15,.25,s*W*.36,.08,0,dark);box(.25,.08,D*.85,s*W*.36,0,0,dark)}box(W*.72,.12,.12,0,H-.24,0,dark)},
 table(){soft(W,.12,D,0,H-.12,0,c,.15);for(const x of[-1,1])for(const z of[-1,1])box(.16,H-.12,.16,x*(W/2-.2),0,z*(D/2-.2),dark)},
 chair(){const s=Math.min(1.55,H*.5);for(let i=0;i<5;i++){const b=box(W*.46,.08,.12,0,.12,0,metal);b.geometry.translate(W*.23,0,0);b.rotation.y=i*Math.PI*.4}cyl(.07,.07,s-.2,0,.15,0,metal);soft(W*.8,.26,D*.76,0,s-.13,0,c,.3);const k=soft(W*.76,H-s-.35,.16,0,s+.35,D*.36,c,.07);k.rotation.x=Math.PI/2+.1;for(const x of[-1,1]){box(.09,.6,.09,x*W*.43,s,.1,dark);box(.16,.07,D*.45,x*W*.43,s+.6,0,dark)}},
 sofa(){const s=H*.52;soft(W*.96,.2,D*.9,0,0,0,'#b99650',.9);soft(W,s-.2,D,0,.2,0,c,1);soft(W*.72,H-s,D*.26,0,s,D*.34,c,.35);soft(W*.22,.75,.4,-W*.2,s,D*.12,'#e4dac4',.18);soft(W*.22,.75,.4,W*.12,s,D*.12,'#e4dac4',.18)},
 bed(){box(W,1,D,0,.2,0,'#5b4636');soft(W*.97,.75,D*.95,0,1.2,-.05,c,.2);box(W,H,.2,0,0,D/2-.1,'#5b4636');for(const s of[-1,1])soft(W*.38,.35,1.2,s*W*.23,1.95,D/2-1,'#ffffff',.2)},
 tv(){box(W,H,Math.min(D,.25),0,0,D/2-Math.min(D,.25)/2,'#0c0d0f');box(W-.12,H-.12,.02,0,.06,D/2-Math.min(D,.25)-.01,'#1d222b')},
 monitor(){const y=H*.24;cyl(.32,.36,.05,0,0,D*.2,dark);box(.12,H*.6,.1,0,.03,D*.24,dark);box(W,H-y,.12,0,y,D*.1,c);box(W-.1,H-y-.1,.02,0,y+.05,D*.1-.07,'#6d93d6',true)},
 laptop(){box(W,.06,D*.85,0,0,-D*.05,c);const s=box(W,H,.04,0,0,D*.36,c);s.rotation.x=.2;const q=box(W-.1,H-.12,.02,0,.05,D*.36-.035,'#8fb0e6',true);q.rotation.x=.2},
 ac(){soft(W,H,D,0,0,0,c,.12);box(W*.92,.05,.03,0,H*.2,-D/2-.01,'#8e9294');box(W*.92,.03,.03,0,H*.32,-D/2-.01,'#b9bcbd')},
 cart(){for(const x of[-1,1])for(const z of[-1,1])box(.07,H,.07,x*(W/2-.04),0,z*(D/2-.04),c);for(const y of[.25,.5,.94])box(W,.08,D,0,H*y,0,c)},
 shelf(){for(const x of[-1,1])box(.08,H,D,x*(W/2-.04),0,0,c);const n=Math.max(2,Math.round(H/1.2));for(let i=0;i<=n;i++)box(W,.07,D,0,i*(H-.07)/n,0,c);box(W,H,.03,0,0,D/2,c)},
 cabinet(){box(W,H,D,0,0,0,c);const n=Math.max(1,Math.round(W/1.6));for(let i=0;i<n;i++){const x=-W/2+(i+.5)*W/n;box(W/n-.1,H-.25,.04,x,.15,-D/2-.02,c);box(.3,.05,.06,x,H-.45,-D/2-.06,metal)}},
 counter(){B.cabinet();box(W+.1,.13,D+.1,0,H,0,'#eceae5')},
 fridge(){box(W,H,D,0,0,0,c);box(W,.04,.03,0,H*.62,-D/2-.01,dark);for(const y of[.35,.7])box(.07,H*.2,.1,-W*.38,H*y,-D/2-.05,metal)},
 stove(){box(W,H,D,0,0,0,c);box(W*.8,H*.4,.04,0,H*.25,-D/2-.02,'#111214');for(const x of[-1,1])for(const z of[-1,1])cyl(.32,.32,.04,x*W*.24,H,z*D*.24,'#0f1011')},
 sink(){box(W,H-.2,D,0,0,0,c);box(W+.05,.2,D+.05,0,H-.2,0,'#f5f4f0');cyl(.5,.35,.06,0,H-.02,-.05,'#aeb6b8');cyl(.05,.05,.5,0,H,D*.32,metal)},
 toilet(){box(W*.9,H*.95,D*.25,0,.05,D*.37,c);const b=cyl(W*.45,W*.3,H*.55,0,0,-D*.1,c);b.scale.z=1.35},
 bathtub(){soft(W,H,D,0,0,0,c,.3);soft(W-.5,.05,D-.5,0,H,0,'#c5d6db',.5)},
 shower(){box(W,.25,D,0,0,0,'#e8e7e2');const m=box(W,H-.25,.05,0,.25,-D/2,c);m.material=new THREE.MeshLambertMaterial({color:c,transparent:true,opacity:.35});cyl(.25,.25,.06,0,H-.4,D*.2,metal)},
 plant(){cyl(W*.28,W*.2,H*.28,0,0,0,'#b8a58d');for(const[x,y,z,r]of[[0,.72,0,.42],[.22,.55,.1,.3],[-.2,.5,-.12,.32],[.02,.5,.24,.26]])add(new THREE.IcosahedronGeometry(W*r,1),c,x*W,y*H,z*W)},
 rug(){soft(W,.04,D,0,.01,0,c,.1)},
 lamp(){cyl(W*.3,W*.34,.08,0,0,0,dark);cyl(.04,.04,H*.8,0,.05,0,dark);cyl(W*.28,W*.45,H*.2,0,H*.8,0,c)},
 light(){if(it.shape==='hex'){const r=Math.max(.55,Math.min(W,D)/7.4),seen=new Set(),bar=(x1,z1,x2,z2)=>{const L=Math.hypot(x2-x1,z2-z1),m=box(L,.08,.09,(x1+x2)/2,0,(z1+z2)/2,'#fffef2',true);m.rotation.y=-Math.atan2(z2-z1,x2-x1)};
   for(let q=-20;q<=20;q++)for(let s=-20;s<=20;s++){const x=r*1.5*q,z=r*Math.sqrt(3)*(s+(q&1)/2);if(Math.abs(x)+r>W/2||Math.abs(z)+r*.87>D/2)continue;for(let k=0;k<6;k++){const a=k*Math.PI/3,b=a+Math.PI/3,p=[x+r*Math.cos(a),z+r*Math.sin(a),x+r*Math.cos(b),z+r*Math.sin(b)],key=((p[0]+p[2])/2).toFixed(1)+','+((p[1]+p[3])/2).toFixed(1);if(!seen.has(key)){seen.add(key);bar(...p)}}}
   bar(-W/2,-D/2,W/2,-D/2);bar(W/2,-D/2,W/2,D/2);bar(W/2,D/2,-W/2,D/2);bar(-W/2,D/2,-W/2,-D/2)}
  else if(it.shape==='round'){cyl(Math.min(W,D)/2,Math.min(W,D)/2,H,0,0,0,'#fffbe8')}else box(W,H,D,0,0,0,'#fffef2',true)},
 bag(){soft(W,H,D,0,0,0,c,.25);soft(W*.7,H*.45,.15,0,.1,-D/2-.05,c,.05)},
 other(){soft(W,H,D,0,0,0,c,.12)}};
 (B[it.type]||B.other)();g.position.set(it.x,it.z,it.y);g.rotation.y=-it.a*Math.PI/180;return g};
/* Plank, tile, carpet or concrete floor. One texture tile covers 4 x 4 ft. */
const floorTexture=(kind,color)=>{const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.fillStyle=color;x.fillRect(0,0,512,512);let s=7;const R=()=>(s=s*16807%2147483647)/2147483647,shade=(a)=>a>0?`rgba(255,255,255,${a})`:`rgba(0,0,0,${-a})`;
 if(kind==='wood')for(let r=0;r<8;r++){const o=R()*512;for(let k=-1;k<2;k++){x.fillStyle=shade(R()*.2-.1);x.fillRect(o+k*256,r*64,254,62);for(let j=0;j<7;j++){x.fillStyle=shade(R()*.1-.07);x.fillRect(o+k*256,r*64+R()*60,254,1.5)}x.fillStyle='rgba(0,0,0,.28)';x.fillRect(o+k*256+254,r*64,2,64)}x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,r*64+62,512,2)}
 else if(kind==='tile'){x.fillStyle='rgba(0,0,0,.22)';for(let i=0;i<4;i++){x.fillRect(i*128,0,4,512);x.fillRect(0,i*128,512,4)}}
 else for(let i=0;i<5000;i++){x.fillStyle=shade(R()*.14-.07);x.fillRect(R()*512,R()*512,3,3)}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(.25,.25);t.anisotropy=4;return t};
