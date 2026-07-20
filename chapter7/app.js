const stages = [
  {name:"POWER STATION",enemy:"Charge Slime",avatar:"⚡",questions:[
    {tag:"STATIC ELECTRICITY",q:"Which process produces static electric charges on an object?",zh:"哪一个过程会在物体上产生静电荷？",c:["Heating","Rubbing","Cooling","Melting"],a:1,e:"Rubbing transfers electrons between materials. 摩擦会使电子在物质之间转移。"},
    {tag:"ELECTRIC CHARGE",q:"Which statement about like charges is correct?",zh:"关于同种电荷，哪一项正确？",c:["They attract","They repel","They disappear","They become neutral immediately"],a:1,e:"Like charges repel; unlike charges attract. 同种电荷相斥，异种电荷相吸。"},
    {tag:"ELECTROSCOPE",q:"What happens to the metal leaf when a charged object touches the cap of an electroscope?",zh:"带电物体接触验电器金属帽时，金属箔会怎样？",c:["It collapses","It diverges","It melts","It becomes heavier"],a:1,e:"The leaf diverges because similar charges repel. 金属箔因同种电荷相斥而张开。"},
    {tag:"SAFETY",q:"Which situation can cause electrostatic discharge?",zh:"哪一种情况可能产生静电放电？",c:["Lightning","Boiling water","A shadow","A magnet attracting iron"],a:0,e:"Lightning is a large electrostatic discharge. 闪电是一种大型静电放电。"},
    {tag:"BOSS: CHARGE CORE",q:"A plastic ruler rubbed with dry hair attracts small paper pieces. Which force causes this?",zh:"塑料尺摩擦干头发后吸引小纸片。是哪一种力？",c:["Gravitational force","Electrostatic force","Frictional force","Magnetic force"],a:1,e:"The charged ruler exerts electrostatic force on the paper. 带电尺对纸片产生静电力。"},
    {tag:"BOSS: CHARGE CORE",q:"Which particle moves during charging by friction?",zh:"摩擦起电时，哪一种粒子会移动？",c:["Proton","Neutron","Electron","Nucleus"],a:2,e:"Electrons are transferred; protons remain in the nucleus. 转移的是电子，质子留在原子核内。"},
    {tag:"BOSS: CHARGE CORE",q:"A neutral object gains electrons. What charge does it become?",zh:"一个中性物体获得电子后带什么电？",c:["Positive","Negative","Neutral","Magnetic"],a:1,e:"Gaining electrons makes the object negatively charged. 获得电子后物体带负电。"}
  ]},
  {name:"CURRENT RIVER",enemy:"Ammeter Eel",avatar:"I",questions:[
    {tag:"ELECTRIC CURRENT",q:"What is electric current?",zh:"什么是电流？",c:["Rate of flow of electric charge","Amount of resistance","Energy stored in a cell","Force on a wire"],a:0,e:"Electric current is the rate of flow of charge. 电流是电荷流动的速率。"},
    {tag:"MEASUREMENT",q:"Which instrument measures electric current?",zh:"哪一种仪器测量电流？",c:["Voltmeter","Ammeter","Thermometer","Spring balance"],a:1,e:"An ammeter measures current in ampere, A. 电流表测量电流，单位为安培A。"},
    {tag:"AMMETER CONNECTION",q:"How is an ammeter connected in a circuit?",zh:"电流表应如何连接在电路中？",c:["In parallel","In series","Outside the circuit","Across the cell only"],a:1,e:"An ammeter is connected in series so current flows through it. 电流表必须串联。"},
    {tag:"UNIT",q:"What is the SI unit of electric current?",zh:"电流的国际单位是什么？",c:["Volt","Ohm","Ampere","Coulomb per metre"],a:2,e:"The SI unit of current is ampere, A. 电流的国际单位是安培A。"},
    {tag:"BOSS: CURRENT BEAST",q:"A larger amount of charge flows through a wire each second. What happens to the current?",zh:"每秒通过导线的电荷量增加，电流会怎样？",c:["It decreases","It increases","It becomes zero","It remains unchanged"],a:1,e:"More charge per second means a larger current. 每秒电荷量越多，电流越大。"},
    {tag:"BOSS: CURRENT BEAST",q:"Which circuit allows electric current to flow?",zh:"哪一种电路允许电流流动？",c:["Open circuit","Complete circuit","Broken wire circuit","Circuit without a cell"],a:1,e:"Current flows only in a complete closed circuit. 电流只在完整闭合电路中流动。"},
    {tag:"BOSS: CURRENT BEAST",q:"What happens to the bulb when the switch is opened?",zh:"开关打开时，灯泡会怎样？",c:["It becomes brighter","It goes off","It explodes","It gains resistance only"],a:1,e:"Opening the switch breaks the circuit, so current stops. 开关打开使电路断开，电流停止。"}
  ]},
  {name:"RESISTANCE FACTORY",enemy:"Ohm Golem",avatar:"Ω",questions:[
    {tag:"VOLTAGE",q:"Which instrument measures potential difference?",zh:"哪一种仪器测量电势差？",c:["Ammeter","Voltmeter","Ohmmeter only","Galvanometer"],a:1,e:"A voltmeter measures potential difference in volt, V. 电压表测量电势差，单位是伏特V。"},
    {tag:"VOLTMETER CONNECTION",q:"How is a voltmeter connected to a bulb?",zh:"电压表如何连接到灯泡？",c:["In series","In parallel across the bulb","Before the cell only","Outside the circuit"],a:1,e:"A voltmeter is connected in parallel across a component. 电压表并联在元件两端。"},
    {tag:"RESISTANCE",q:"What does electrical resistance do?",zh:"电阻的作用是什么？",c:["Opposes current flow","Produces charge","Removes voltage completely","Creates mass"],a:0,e:"Resistance opposes the flow of electric current. 电阻阻碍电流流动。"},
    {tag:"OHM'S LAW",q:"A circuit has 6 V across a 3 Ω resistor. What is the current?",zh:"3Ω电阻两端电压为6V，电流是多少？",c:["0.5 A","2 A","3 A","18 A"],a:1,e:"I = V ÷ R = 6 ÷ 3 = 2 A. 电流＝电压÷电阻。"},
    {tag:"BOSS: OHM GOLEM",q:"If resistance increases while voltage stays constant, what happens to current?",zh:"电压保持不变时，电阻增加，电流会怎样？",c:["Increases","Decreases","Becomes infinite","Remains the same"],a:1,e:"From I = V ÷ R, a larger resistance gives a smaller current. 根据I=V÷R，电阻越大，电流越小。"},
    {tag:"BOSS: OHM GOLEM",q:"Which wire normally has greater resistance?",zh:"哪一种导线通常具有较大的电阻？",c:["A shorter wire","A thicker wire","A longer wire","A cooler copper wire of same size"],a:2,e:"A longer wire has greater resistance. 导线越长，电阻越大。"},
    {tag:"BOSS: OHM GOLEM",q:"Which change reduces the resistance of a wire?",zh:"哪一种改变会减小导线电阻？",c:["Make it longer","Make it thinner","Make it thicker","Use less conductive material"],a:2,e:"A thicker wire has lower resistance. 导线越粗，电阻越小。"}
  ]},
  {name:"CIRCUIT CITY",enemy:"Parallel Dragon",avatar:"∥",questions:[
    {tag:"SERIES CIRCUIT",q:"In a series circuit, how does current behave at different points?",zh:"在串联电路中，不同位置的电流怎样？",c:["It is the same","It is always zero","It increases after each bulb","It flows in separate branches"],a:0,e:"Current is the same at all points in a series circuit. 串联电路各处电流相同。"},
    {tag:"PARALLEL CIRCUIT",q:"In a parallel circuit, what happens to current at a junction?",zh:"在并联电路中，电流到达分支点时怎样？",c:["It stops","It divides into branches","It becomes voltage","It flows backward"],a:1,e:"Current divides among the parallel branches. 电流在并联支路处分流。"},
    {tag:"SERIES BULBS",q:"What happens if one bulb is removed from a series circuit?",zh:"串联电路中移走一个灯泡会怎样？",c:["Other bulbs stay on","All bulbs go off","Other bulbs become cells","Only voltage disappears from one branch"],a:1,e:"Removing one bulb opens the only path, so all bulbs go off. 唯一通路被断开，全部灯泡熄灭。"},
    {tag:"PARALLEL BULBS",q:"What happens if one bulb is removed from a parallel circuit?",zh:"并联电路中移走一个灯泡会怎样？",c:["All bulbs go off","Other branches can still work","The cell disappears","The current becomes zero everywhere"],a:1,e:"Other branches remain complete, so their bulbs can still light. 其他支路仍完整，因此灯泡仍可发亮。"},
    {tag:"BOSS: CIRCUIT DRAGON",q:"Which circuit is used in household wiring?",zh:"家庭电路通常采用哪一种连接？",c:["Series","Parallel","Open circuit","Single wire without branches"],a:1,e:"Homes use parallel circuits so appliances operate independently. 家庭使用并联电路，让电器可独立操作。"},
    {tag:"BOSS: CIRCUIT DRAGON",q:"Two identical bulbs are connected in series. Compared with one bulb, each bulb is usually...",zh:"两个相同灯泡串联时，与单个灯泡相比，每个灯泡通常……",c:["Brighter","Dimmer","Unchanged in all cases","Without resistance"],a:1,e:"The supply voltage is shared, so the bulbs are usually dimmer. 电压被分配，因此灯泡通常较暗。"},
    {tag:"BOSS: CIRCUIT DRAGON",q:"Which statement compares series and parallel circuits correctly?",zh:"哪一项正确比较串联与并联电路？",c:["Series has branches; parallel has one path","Series has one path; parallel has branches","Both always have one path","Neither requires a cell"],a:1,e:"A series circuit has one path; a parallel circuit has branches. 串联只有一条通路，并联有多个支路。"}
  ]},
  {name:"MAGNET FORTRESS",enemy:"Magnetron",avatar:"N/S",questions:[
    {tag:"MAGNETIC POLES",q:"What happens when two north poles are brought together?",zh:"两个北极靠近时会怎样？",c:["They attract","They repel","They become neutral","They produce current immediately"],a:1,e:"Like magnetic poles repel. 同名磁极相斥。"},
    {tag:"MAGNETIC FIELD",q:"Where is the magnetic field of a bar magnet strongest?",zh:"条形磁铁的磁场在哪里最强？",c:["At the centre only","At the poles","Far away from the magnet","Inside a plastic ruler"],a:1,e:"Magnetic field lines are most concentrated at the poles. 磁力线在磁极最密集。"},
    {tag:"MAGNETIC FIELD DIRECTION",q:"Outside a bar magnet, magnetic field lines point from...",zh:"在条形磁铁外，磁力线方向是……",c:["South to north","North to south","East to west","Centre to both poles"],a:1,e:"Outside the magnet, field lines go from north to south. 磁铁外部磁力线由北极指向南极。"},
    {tag:"ELECTROMAGNET",q:"Which object can form the core of an electromagnet?",zh:"哪一种物体可作为电磁铁的铁芯？",c:["Soft iron nail","Plastic rod","Glass tube","Wooden stick"],a:0,e:"Soft iron is suitable because it magnetises and demagnetises easily. 软铁容易磁化和退磁。"},
    {tag:"FINAL BOSS: MAGNETRON",q:"Which change makes an electromagnet stronger?",zh:"哪一种改变会使电磁铁更强？",c:["Reduce the number of coil turns","Increase the current","Remove the iron core","Open the circuit"],a:1,e:"A larger current produces a stronger electromagnet. 电流越大，电磁铁越强。"},
    {tag:"FINAL BOSS: MAGNETRON",q:"Which device uses an electromagnet?",zh:"哪一种装置使用电磁铁？",c:["Electric bell","Glass thermometer","Measuring cylinder","Lever balance"],a:0,e:"An electric bell uses an electromagnet to move the striker. 电铃使用电磁铁带动敲击器。"},
    {tag:"FINAL BOSS: MAGNETRON",q:"A student increases the number of turns of wire around an iron nail. What is the expected result?",zh:"学生增加缠绕铁钉的线圈圈数。预期结果是什么？",c:["The electromagnet becomes weaker","The electromagnet becomes stronger","The nail loses all mass","The current becomes voltage"],a:1,e:"More coil turns increase the magnetic field strength. 线圈圈数越多，磁场越强。"}
  ]}
];

const $=id=>document.getElementById(id);
let stage=0,qIndex=0,score=0,lives=3,answered=false,review=[];
let enemyHp=100,playerHp=100;
const flatCount=stages.reduce((n,s)=>n+s.questions.length,0);

function currentQuestion(){return stages[stage].questions[qIndex]}
function globalIndex(){return stages.slice(0,stage).reduce((n,s)=>n+s.questions.length,0)+qIndex}
function rank(){return score>=4200?"ELECTRIC MASTER":score>=3000?"CIRCUIT HUNTER":score>=1800?"CURRENT RIDER":"GRID ROOKIE"}
function sound(ok){try{const C=window.AudioContext||window.webkitAudioContext,c=new C(),o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(ok?720:170,c.currentTime);if(ok)o.frequency.exponentialRampToValueAtTime(1200,c.currentTime+.16);g.gain.setValueAtTime(.08,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.25);o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+.25)}catch{}}
function hud(){
  $("stageHud").textContent=stage+1;
  $("scoreHud").textContent=score;
  $("livesHud").textContent="●".repeat(lives)+"○".repeat(3-lives);
  $("playerBar").style.width=Math.max(playerHp,0)+"%";
  $("enemyBar").style.width=Math.max(enemyHp,0)+"%";
  document.querySelectorAll('.map-node').forEach((n,i)=>{n.classList.toggle('active',i===stage);n.classList.toggle('done',i<stage)});
}
function showQuestion(){
  answered=false;
  const s=stages[stage],q=currentQuestion();
  $("zone").textContent=`STAGE ${stage+1} · ${s.name}`;
  $("tag").textContent=q.tag;
  $("counter").textContent=`CHALLENGE ${globalIndex()+1} / ${flatCount}`;
  $("enemyName").textContent=s.enemy;
  $("enemyAvatar").textContent=s.avatar;
  $("prompt").textContent=q.q;
  $("promptZh").textContent=q.zh;
  $("answers").innerHTML="";
  $("feedback").className="feedback hidden";
  q.c.forEach((choice,i)=>{
    const b=document.createElement('button');
    b.innerHTML=`<span>${String.fromCharCode(65+i)}</span>${choice}`;
    b.addEventListener('click',()=>answer(i));
    $("answers").appendChild(b);
  });
  hud();
}
function answer(choice){
  if(answered)return;
  answered=true;
  const q=currentQuestion(),ok=choice===q.a;
  sound(ok);
  if(ok){
    const damage=qIndex>=4?50:35;
    enemyHp=Math.max(0,enemyHp-damage);
    score+=qIndex>=4?180:120;
    $("attackBeam").classList.remove('hidden');
    setTimeout(()=>$("attackBeam").classList.add('hidden'),360);
  }else{
    playerHp=Math.max(0,playerHp-34);
    lives=Math.max(0,lives-1);
    if(!review.includes(globalIndex()))review.push(globalIndex());
  }
  [...$("answers").children].forEach((b,i)=>b.className=i===q.a?'correct':i===choice?'wrong':'dim');
  $("feedback").className=`feedback ${ok?'good':'bad'}`;
  $("feedbackTitle").textContent=ok?`SUPER EFFECTIVE! ${qIndex>=4?'BOSS HIT':'ENEMY HIT'}`:"HP LOST — LOCK THIS IN";
  $("explanation").textContent=q.e;
  $("nextBtn").textContent=(stage===stages.length-1&&qIndex===stages[stage].questions.length-1)?"RESULTS →":(qIndex===stages[stage].questions.length-1?"NEXT STAGE →":"NEXT BATTLE →");
  hud();
}
function next(){
  if(qIndex<stages[stage].questions.length-1){
    qIndex++;
    if(enemyHp<=0)enemyHp=100;
    showQuestion();
    return;
  }
  if(stage<stages.length-1){
    stage++;qIndex=0;enemyHp=100;playerHp=100;lives=3;showQuestion();
  }else finish();
}
function finish(){
  $("playScreen").classList.add('hidden');
  $("resultsScreen").classList.remove('hidden');
  $("finalRank").textContent=rank();
  $("finalScore").textContent=score;
  $("mastered").textContent=`${flatCount-review.length}/${flatCount}`;
  $("reviewTotal").textContent=review.length;
  if(review.length){
    $("reviewBox").classList.remove('hidden');
    const all=stages.flatMap(s=>s.questions);
    $("reviewItems").innerHTML=review.map(i=>`<p><b>${all[i].tag}</b> — ${all[i].zh}</p>`).join('');
  }else $("reviewBox").classList.add('hidden');
}
function start(){
  stage=0;qIndex=0;score=0;lives=3;review=[];enemyHp=100;playerHp=100;
  $("startScreen").classList.add('hidden');
  $("resultsScreen").classList.add('hidden');
  $("playScreen").classList.remove('hidden');
  showQuestion();
}
$("startBtn").addEventListener('click',start);
$("restartBtn").addEventListener('click',start);
$("nextBtn").addEventListener('click',next);
hud();