const monsters=[
{name:"โลก",icon:"🌍",type:"ดาวเคราะห์",hp:1,color:"#45a8ff",speed:1.1,skill:"เกราะสนามแม่เหล็ก: มีโอกาสลดความเสียหาย",info:"โลกเป็นดาวเคราะห์ที่มีน้ำในสถานะของเหลวบนพื้นผิวจำนวนมาก และมีบรรยากาศที่เหมาะต่อสิ่งมีชีวิต"},
{name:"ดาวอังคาร",icon:"🔴",type:"ดาวเคราะห์",hp:2,color:"#d95b45",speed:1.35,skill:"พายุฝุ่น: ทำให้การมองเห็นลดลงชั่วคราว",info:"ดาวอังคารมีพื้นผิวสีแดงจากแร่เหล็กที่เกิดการออกซิไดซ์ และมีภูเขาไฟขนาดใหญ่มาก"},
{name:"ดาวพฤหัสบดี",icon:"🟠",type:"ดาวเคราะห์ยักษ์",hp:3,color:"#e0a06d",speed:.9,skill:"พายุใหญ่: ทำให้เกิดมอนสเตอร์ขนาดใหญ่",info:"ดาวพฤหัสบดีเป็นดาวเคราะห์ที่ใหญ่ที่สุดในระบบสุริยะ และมีจุดแดงใหญ่ซึ่งเป็นพายุขนาดมหึมา"},
{name:"ดาวเสาร์",icon:"🪐",type:"ดาวเคราะห์ยักษ์",hp:2,color:"#e8c879",speed:1,skill:"วงแหวนป้องกัน: กระสุนบางนัดอาจพลาด",info:"ดาวเสาร์มีระบบวงแหวนเด่นชัด ประกอบด้วยน้ำแข็ง หิน และฝุ่นจำนวนมาก"},
{name:"ดาวพุธ",icon:"⚫",type:"ดาวเคราะห์หิน",hp:1,color:"#aaa",speed:1.8,skill:"โคจรเร็ว: เคลื่อนที่เร็วมาก",info:"ดาวพุธเป็นดาวเคราะห์ที่อยู่ใกล้ดวงอาทิตย์ที่สุด และมีช่วงอุณหภูมิบนพื้นผิวแตกต่างกันมาก"},
{name:"ดาวศุกร์",icon:"🟡",type:"ดาวเคราะห์หิน",hp:2,color:"#f0c56a",speed:1.2,skill:"เรือนกระจก: ทนความเสียหาย",info:"ดาวศุกร์มีบรรยากาศหนาแน่นและมีคาร์บอนไดออกไซด์เป็นองค์ประกอบสำคัญ ทำให้เกิดภาวะเรือนกระจกอย่างรุนแรง"},
{name:"ดาวยูเรนัส",icon:"🔵",type:"ดาวเคราะห์ยักษ์น้ำแข็ง",hp:2,color:"#74e4e8",speed:1.05,skill:"แกนเอียง: เปลี่ยนทิศทางฉับพลัน",info:"ดาวยูเรนัสมีแกนหมุนเอียงมากจนดูเหมือนหมุนตะแคง และมีสีฟ้าอมเขียวจากมีเทนในบรรยากาศ"},
{name:"ดาวเนปจูน",icon:"🔷",type:"ดาวเคราะห์ยักษ์น้ำแข็ง",hp:3,color:"#4169e1",speed:1.25,skill:"ลมสุริยะ: เร่งความเร็วเป็นช่วงๆ",info:"ดาวเนปจูนเป็นดาวเคราะห์ที่อยู่ไกลดวงอาทิตย์ที่สุดในระบบสุริยะ และมีลมในบรรยากาศที่เร็วมาก"},
{name:"ดวงจันทร์",icon:"🌕",type:"ดาวบริวาร",hp:1,color:"#ddd",speed:1.45,skill:"แรงโน้มถ่วง: ทำให้กระสุนช้าลง",info:"ดวงจันทร์เป็นดาวบริวารตามธรรมชาติของโลก และเป็นวัตถุท้องฟ้าที่มนุษย์ส่งยานไปสำรวจและลงจอด"},
{name:"ดวงอาทิตย์",icon:"☀️",type:"ดาวฤกษ์",hp:5,color:"#ffbd32",speed:.65,skill:"เปลวสุริยะ: ปล่อยคลื่นพลังเป็นระยะ",info:"ดวงอาทิตย์เป็นดาวฤกษ์ที่เป็นศูนย์กลางของระบบสุริยะ ให้พลังงานแก่โลกในรูปแสงและความร้อน"},
{name:"ทางช้างเผือก",icon:"🌌",type:"กาแล็กซี",hp:5,color:"#b98cff",speed:.55,skill:"แรงโน้มถ่วงมหภาค: สร้างแรงดึงดูด",info:"ทางช้างเผือกคือกาแล็กซีที่ระบบสุริยะของเราอยู่ภายใน มีดาวฤกษ์จำนวนมหาศาล"},
{name:"แอนดรอเมดา",icon:"🌀",type:"กาแล็กซี",hp:6,color:"#e9a0ff",speed:.5,skill:"คลื่นกาแล็กซี: เพิ่มความเร็วศัตรูรอบข้าง",info:"กาแล็กซีแอนดรอเมดาเป็นกาแล็กซีขนาดใหญ่ที่อยู่ใกล้ทางช้างเผือกในระดับกลุ่มกาแล็กซีท้องถิ่น"},
{name:"เมฆแมกเจลแลนใหญ่",icon:"☁️",type:"กาแล็กซี",hp:4,color:"#9dd9ff",speed:.7,skill:"ดาวเกิดใหม่: สร้างศัตรูขนาดเล็ก",info:"เมฆแมกเจลแลนใหญ่เป็นกาแล็กซีแคระที่อยู่ใกล้ทางช้างเผือกและมีบริเวณก่อกำเนิดดาวฤกษ์จำนวนมาก"},
{name:"เนบิวลานายพราน",icon:"✨",type:"เนบิวลา",hp:4,color:"#ff7fd4",speed:.75,skill:"หมอกจักรวาล: ทำให้สนามมืดลงชั่วคราว",info:"เนบิวลานายพรานเป็นบริเวณก่อกำเนิดดาวฤกษ์ที่มีแก๊สและฝุ่นจำนวนมาก"}
];

const ships=[
{name:"ยานสำรวจ",icon:"🚀",price:0,skill:"สมดุล: ไม่มีข้อเสีย",speed:1},
{name:"ยานแสงดาว",icon:"🛸",price:80,skill:"ยิงเร็ว: อัตราการยิงเพิ่มขึ้น",speed:1.15},
{name:"ยานเนบิวลา",icon:"🚀",price:150,skill:"โล่พลังงาน: ลดความเสียหายจากการชน",speed:1},
{name:"ยานกาแล็กซี",icon:"🛰️",price:250,skill:"แม่เหล็กเหรียญ: ได้เหรียญเพิ่ม",speed:1.1},
{name:"ยานควาซาร์",icon:"🚀",price:400,skill:"พลังยิงสูง: ยิงทะลุเกราะบางส่วน",speed:1.25}
];

const levels=[
{name:"ด่าน 1 • เขตดาวเคราะห์",time:60,hp:100,need:12,desc:"ดาวเคราะห์ใกล้โลก"},
{name:"ด่าน 2 • ยักษ์แห่งระบบสุริยะ",time:65,hp:100,need:16,desc:"ดาวเคราะห์ยักษ์"},
{name:"ด่าน 3 • ทะเลน้ำแข็ง",time:70,hp:90,need:18,desc:"ดาวยูเรนัสและดาวเนปจูน"},
{name:"ด่าน 4 • พรมแดนกาแล็กซี",time:80,hp:110,need:20,desc:"กาแล็กซีและเนบิวลา"}
];

let state={coins:Number(localStorage.getItem("ggCoins")||0),ship:Number(localStorage.getItem("ggShip")||0),owned:JSON.parse(localStorage.getItem("ggOwned")||"[0]")};
let currentLevel=0, running=false, paused=false, hp=100,score=0,timeLeft=60,kills=0,spawned=0,last=0,spawnTimer=0,infoEvery=3;
let player={x:0,y:0,w:58,h:58,speed:330}, bullets=[], enemies=[], keys={left:false,right:false}, canvas,ctx;

const $=id=>document.getElementById(id);
function save(){localStorage.setItem("ggCoins",state.coins);localStorage.setItem("ggShip",state.ship);localStorage.setItem("ggOwned",JSON.stringify(state.owned));$("coins").textContent=state.coins}
function show(id){document.querySelectorAll(".screen").forEach(s=>s.classList.remove("active"));$(id).classList.add("active");$("backBtn").classList.toggle("hidden",id==="home"||id==="game")}
function renderLevels(){$("levelList").innerHTML=levels.map((l,i)=>`<div class="card"><h3>${l.name}</h3><p>${l.desc}<br>❤️ ${l.hp} • ⏱️ ${l.time} วินาที • 🎯 เป้าหมาย ${l.need}</p><button class="bigBtn levelBtn" onclick="startGame(${i})">🚀 เริ่มด่าน</button></div>`).join("")}
function renderShips(){$("shipList").innerHTML=ships.map((s,i)=>{let own=state.owned.includes(i),selected=state.ship===i;return `<div class="card ${own?'':'locked'}"><h3>${s.icon} ${s.name}</h3><p>${s.skill}<br>ความเร็ว: x${s.speed}</p>${selected?`<button class="secondaryBtn">✓ ใช้อยู่</button>`:own?`<button class="bigBtn buyBtn" onclick="selectShip(${i})">เลือกยาน</button>`:`<button class="bigBtn buyBtn" onclick="buyShip(${i})">🪙 ${s.price} เหรียญ</button>`}</div>`}).join("")}
function renderCodex(){$("codexList").innerHTML=monsters.map(m=>`<div class="card"><h3>${m.icon} ${m.name}</h3><p><b>${m.type}</b><br>${m.info}<br><b>สกิล:</b> ${m.skill}</p></div>`).join("")}
function buyShip(i){let s=ships[i];if(state.coins>=s.price){state.coins-=s.price;state.owned.push(i);state.ship=i;save();renderShips()}else alert("เหรียญไม่พอ!")}
function selectShip(i){state.ship=i;save();renderShips()}
function resize(){if(!canvas)return;let r=canvas.getBoundingClientRect(),d=devicePixelRatio||1;canvas.width=r.width*d;canvas.height=r.height*d;ctx.setTransform(d,0,0,d,0,0);player.y=r.height-82}
function startGame(i){currentLevel=i;const l=levels[i];hp=l.hp;timeLeft=l.time;score=0;kills=0;spawned=0;bullets=[];enemies=[];running=true;paused=false;show("game");canvas=$("gameCanvas");ctx=canvas.getContext("2d");resize();player.x=canvas.clientWidth/2;player.y=canvas.clientHeight-82;$("hp").textContent=hp;$("timer").textContent=timeLeft;$("score").textContent=score;$("gameCoins").textContent=0;$("touchHint").style.display="block";last=performance.now();requestAnimationFrame(loop)}
function spawnEnemy(){let pool=monsters.slice(0,Math.min(monsters.length,6+currentLevel*2));let m=pool[Math.floor(Math.random()*pool.length)];if(currentLevel===3)pool=monsters.slice(9);m=pool[Math.floor(Math.random()*pool.length)];let r=canvas.clientWidth;enemies.push({m,x:30+Math.random()*(r-60),y:-60,r:m.type==="กาแล็กซี"?34:25,hp:m.hp,max:m.hp,vy:42+m.speed*22+Math.random()*22,phase:Math.random()*6});spawned++}
function fire(){if(!running||paused)return;let s=ships[state.ship];bullets.push({x:player.x,y:player.y-28,vy:-560});if(s.skill.includes("ยิงเร็ว"))setTimeout(()=>{if(running&&!paused)bullets.push({x:player.x+16,y:player.y-28,vy:-560})},80)}
function update(dt){if(paused)return;let w=canvas.clientWidth,h=canvas.clientHeight;let dir=(keys.right?1:0)-(keys.left?1:0);player.x=Math.max(30,Math.min(w-30,player.x+dir*player.speed*ships[state.ship].speed*dt));for(const b of bullets)b.y+=b.vy*dt;bullets=bullets.filter(b=>b.y>-20);
spawnTimer-=dt;if(spawnTimer<=0){spawnEnemy();spawnTimer=Math.max(.55,1.15-currentLevel*.12)}
for(const e of enemies){e.y+=e.vy*dt;e.x+=Math.sin(e.phase+e.y/80)*10*dt}
for(let i=enemies.length-1;i>=0;i--){let e=enemies[i];if(e.y>h-70){hp-=10;enemies.splice(i,1);$("hp").textContent=Math.max(0,hp);if(hp<=0)return endGame(false);continue}
for(let j=bullets.length-1;j>=0;j--){let b=bullets[j];if(Math.hypot(b.x-e.x,b.y-e.y)<e.r+7){e.hp--;bullets.splice(j,1);if(e.hp<=0){score+=10+e.m.hp*2;kills++;let bonus=ships[state.ship].skill.includes("เหรียญ")?2:1;state.coins+=bonus;$("gameCoins").textContent=Number($("gameCoins").textContent)+bonus;enemies.splice(i,1);if(kills%infoEvery===0){openInfo(e.m);paused=true} }break}}
}
$("score").textContent=score;$("hp").textContent=Math.max(0,hp);timeLeft-=dt;$("timer").textContent=Math.ceil(timeLeft);if(timeLeft<=0||kills>=levels[currentLevel].need)return endGame(kills>=levels[currentLevel].need)}
function draw(){let w=canvas.clientWidth,h=canvas.clientHeight;ctx.clearRect(0,0,w,h);let grd=ctx.createRadialGradient(w*.5,h*.4,10,w*.5,h*.4,w*.7);grd.addColorStop(0,"#15275d");grd.addColorStop(1,"#040617");ctx.fillStyle=grd;ctx.fillRect(0,0,w,h);
ctx.font="26px sans-serif";for(let i=0;i<28;i++){let x=(i*97)%w,y=(i*53+performance.now()*.02)%h;ctx.fillText("✦",x,y)}
for(const e of enemies){ctx.font=(e.r*1.8)+"px sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(e.m.icon,e.x,e.y);ctx.font="9px sans-serif";ctx.fillStyle="#fff";ctx.fillText(e.m.name,e.x,e.y+e.r+10);ctx.fillStyle="#e83e67";ctx.fillRect(e.x-e.r,e.y-e.r-9,e.r*2,4);ctx.fillStyle="#62e68a";ctx.fillRect(e.x-e.r,e.y-e.r-9,e.r*2*(e.hp/e.max),4)}
ctx.font="28px sans-serif";ctx.fillText(ships[state.ship].icon,player.x,player.y);for(const b of bullets){ctx.fillStyle="#79e8ff";ctx.fillRect(b.x-2,b.y-13,4,13)}}
function loop(t){if(!running)return;let dt=Math.min(.035,(t-last)/1000);last=t;update(dt);draw();if(running)requestAnimationFrame(loop)}
function openInfo(m){$("modalIcon").textContent=m.icon;$("modalTitle").textContent=m.name;$("modalText").textContent=m.info;$("modalSkill").textContent=m.skill;$("infoModal").classList.remove("hidden")}
function endGame(win){running=false;paused=false;let reward=Math.max(5,Math.floor(score/8)+(win?20:0));state.coins+=reward;save();$("endIcon").textContent=win?"🏆":"💥";$("endTitle").textContent=win?"ผ่านด่าน!":"ยานเสียหาย";$("endText").textContent=`คะแนน ${score} • กำจัด ${kills} ตัว • ได้รับ ${reward} เหรียญ`;$("endModal").classList.remove("hidden")}
function bindHold(btn,key){$(btn).addEventListener("pointerdown",e=>{e.preventDefault();keys[key]=true});["pointerup","pointercancel","pointerleave"].forEach(ev=>$(btn).addEventListener(ev,()=>keys[key]=false))}
document.querySelectorAll("[data-screen]").forEach(b=>b.addEventListener("click",()=>show(b.dataset.screen)));
$("backBtn").onclick=()=>show("home");$("continueBtn").onclick=()=>{$("infoModal").classList.add("hidden");paused=false;last=performance.now()};$("pauseBtn").onclick=()=>{paused=!paused;$("pauseBtn").textContent=paused?"▶ เล่นต่อ":"Ⅱ หยุด";last=performance.now()};$("fireBtn").onclick=fire;bindHold("leftBtn","left");bindHold("rightBtn","right");
$("retryBtn").onclick=()=>{$("endModal").classList.add("hidden");startGame(currentLevel)};$("homeBtn").onclick=()=>{$("endModal").classList.add("hidden");show("home")};
window.addEventListener("resize",resize);window.addEventListener("keydown",e=>{if(e.key==="ArrowLeft")keys.left=true;if(e.key==="ArrowRight")keys.right=true;if(e.code==="Space"){e.preventDefault();fire()}});window.addEventListener("keyup",e=>{if(e.key==="ArrowLeft")keys.left=false;if(e.key==="ArrowRight")keys.right=false});
let dragX=null;document.addEventListener("pointerdown",e=>{if($("game").classList.contains("active"))dragX=e.clientX});document.addEventListener("pointermove",e=>{if(dragX!==null&&$("game").classList.contains("active")){let d=e.clientX-dragX;player.x=Math.max(30,Math.min(canvas.clientWidth-30,player.x+d));dragX=e.clientX}});document.addEventListener("pointerup",()=>dragX=null);
renderLevels();renderShips();renderCodex();save();if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js");
