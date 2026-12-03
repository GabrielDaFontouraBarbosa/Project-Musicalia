(function(){
"use strict";
var STEPS=32, CW=26;
var ICONS=[
  '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="10" rx="8" ry="3.2"/><path d="M4 10v6c0 1.8 3.6 3.2 8 3.2s8-1.4 8-3.2v-6M3 3l6 5M21 3l-6 5"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M2 12c2.5-9 5-9 7.5 0s5 9 7.5 0 2.5-6 5-6"/></svg>',
  '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M9 5v14M15 5v14M7 5v8M12 5v8M17 5v8"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/></svg>'
];
var SCALE=[0,3,5,7,10,12,15,17], PT={9:"Lá",0:"Dó",2:"Ré",4:"Mi",7:"Sol"};
var P=[
  {inst:"Bateria", cpu:"Lia",  rows:["Bumbo","Caixa","Palma","Chimbal"]},
  {inst:"Baixo",   cpu:"Tom",  base:33},
  {inst:"Teclas",  cpu:"Bia",  base:57},
  {inst:"Melodia", cpu:"Rafa", base:69}
];
P.forEach(function(p){ if(p.base) p.rows=SCALE.map(function(o){var m=p.base+o; return PT[m%12]+(Math.floor(m/12)-1);}); });

function N(a){return a.map(function(n){return {row:n[0],step:n[1],len:n[2]||1};});}
var hats=[]; for(var h=0;h<STEPS;h+=2) hats.push([3,h]);
var GROOVE=[
  N([[0,0],[0,7],[0,10],[0,16],[0,22],[0,26],[1,4],[1,12],[1,20],[1,28],[2,31]].concat(hats)),
  N([[0,0,4],[0,6,2],[1,10,4],[2,16,4],[2,22,2],[3,26,4]]),
  N([[0,0,4],[1,0,4],[3,0,4],[1,6,2],[3,6,2],[1,10,4],[3,10,4],[4,10,4],[2,16,4],[4,16,4],[5,16,4],[2,22,2],[4,22,2],[1,26,4],[3,26,4],[5,26,4]]),
  N([[3,2,2],[4,4,2],[5,6,4],[4,12,2],[3,14,2],[2,18,2],[3,20,4],[1,26,2],[0,28,4]])
];
// Tutorial: notas que o jogador escreve (curtas, longas) e a nota errada que ele apaga
var TUT=[
  {a:N([[0,0],[0,10],[1,4],[1,12]]), b:[], bad:{row:1,step:9,len:1}},
  {a:N([[0,6,2],[2,22,2]]), b:N([[0,0,4],[1,10,4]]), bad:{row:5,step:13,len:2}},
  {a:N([[1,6,2],[3,6,2]]), b:N([[0,0,4],[2,16,4]]), bad:{row:7,step:12,len:2}},
  {a:N([[3,2,2],[4,4,2]]), b:N([[5,6,4],[3,20,4]]), bad:{row:7,step:13,len:2}}
];
var LENS=[[1,"1/16"],[2,"1/8"],[4,"1/4"],[8,"1/2"]];

var S={me:3, view:3, phase:"lobby", tracks:[[],[],[],[]], bpm:80, len:2, tut:0, band:true, heard:false, bpm0:80, peeked:false, room:"", seats:["cpu","cpu","cpu","cpu"]};
var $=function(id){return document.getElementById(id);};
var same=function(a,b){return a.row===b.row&&a.step===b.step&&a.len===b.len;};
var clone=function(t){return t.map(function(n){return {row:n.row,step:n.step,len:n.len};});};
var isDrum=function(p){return p===0;};
var names={};
var name=function(p){
  if(p===S.me) return "Você";
  if(S.phase!=="online") return P[p].cpu;
  var v=S.seats[p]; return v==="cpu"?"CPU "+P[p].cpu:v==="free"?"Livre":(names[v]||"Jogador");
};
var jam=function(){return S.phase==="test"||S.phase==="online";};

/* ---------- Áudio ---------- */
var ctx, bus, noise;
function audio(){
  if(ctx) return ctx;
  var AC=window.AudioContext||window.webkitAudioContext; if(!AC) return null;
  ctx=new AC(); bus=ctx.createGain(); bus.gain.value=.85;
  var lp=ctx.createBiquadFilter(); lp.type="lowpass"; lp.frequency.value=5000; // abafado de fita
  var cmp=ctx.createDynamicsCompressor();
  bus.connect(lp); lp.connect(cmp); cmp.connect(ctx.destination);
  noise=ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  var d=noise.getChannelData(0); for(var i=0;i<d.length;i++) d[i]=Math.random()*2-1;
  return ctx;
}
function env(t,peak,dur,rel){
  var g=ctx.createGain(); g.gain.setValueAtTime(0.0001,t);
  g.gain.linearRampToValueAtTime(peak,t+.012);
  g.gain.setValueAtTime(peak*.8,t+Math.max(.02,dur));
  g.gain.exponentialRampToValueAtTime(0.0001,t+Math.max(.02,dur)+rel);
  g.connect(bus); return g;
}
function osc(type,f,t,end,dest,det){
  var o=ctx.createOscillator(); o.type=type; o.frequency.value=f; if(det) o.detune.value=det;
  o.connect(dest); o.start(t); o.stop(end); return o;
}
function hiss(t,dur,ftype,freq,peak){
  var s=ctx.createBufferSource(); s.buffer=noise;
  var f=ctx.createBiquadFilter(); f.type=ftype; f.frequency.value=freq;
  var g=ctx.createGain(); g.gain.setValueAtTime(peak,t); g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
  s.connect(f); f.connect(g); g.connect(bus); s.start(t); s.stop(t+dur+.02); return g;
}
function voice(p,row,t,dur){
  if(!ctx) return;
  if(isDrum(p)){
    if(row===0){ var g=ctx.createGain(); g.gain.setValueAtTime(.95,t); g.gain.exponentialRampToValueAtTime(0.0001,t+.38); g.connect(bus);
      var o=osc("sine",140,t,t+.4,g); o.frequency.exponentialRampToValueAtTime(44,t+.13); }
    else if(row===1){ hiss(t,.17,"bandpass",1900,.5); var g2=ctx.createGain(); g2.gain.setValueAtTime(.3,t); g2.gain.exponentialRampToValueAtTime(0.0001,t+.1); g2.connect(bus); osc("triangle",185,t,t+.12,g2); }
    else if(row===2){ var c=hiss(t,.2,"bandpass",1250,.45); c.gain.setValueAtTime(.1,t+.011); c.gain.setValueAtTime(.45,t+.014); c.gain.setValueAtTime(.1,t+.024); c.gain.setValueAtTime(.45,t+.028); c.gain.exponentialRampToValueAtTime(0.0001,t+.2); }
    else hiss(t,.05,"highpass",7000,.2);
    return;
  }
  var f=440*Math.pow(2,(P[p].base+SCALE[row]-69)/12), end, e, lp=ctx.createBiquadFilter(); lp.type="lowpass";
  if(p===1){ e=env(t,.5,dur-.03,.09); end=t+dur+.12; lp.frequency.value=520; lp.connect(e); osc("triangle",f,t,end,lp); osc("sine",f/1,t,end,lp); }
  else if(p===2){ e=env(t,.16,dur,.3); end=t+dur+.35; lp.frequency.value=1700; lp.connect(e); osc("sine",f,t,end,lp); osc("triangle",f,t,end,lp,7); var h2=ctx.createGain(); h2.gain.value=.22; h2.connect(lp); osc("sine",f*2,t,end,h2); }
  else { e=env(t,.13,dur-.02,.16); end=t+dur+.2; lp.frequency.value=1500; lp.connect(e); var o1=osc("square",f,t,end,lp); osc("sine",f,t,end,lp);
    var l=ctx.createOscillator(), lg=ctx.createGain(); l.frequency.value=5.2; lg.gain.value=5; l.connect(lg); lg.connect(o1.detune); l.start(t); l.stop(end); }
}
function stepDur(){return 60/S.bpm/4;}
function preview(p,row,len){ if(!audio()) return; if(ctx.state==="suspended") ctx.resume(); voice(p,row,ctx.currentTime+.01,stepDur()*len); }

/* ---------- Sequenciador ---------- */
var playing=false, nextStep=0, nextTime=0, timer=null, queue=[], cur=-1;
function audible(p){return S.band||!jam()||p===S.me||p===S.view;}
function pump(){
  while(nextTime<ctx.currentTime+.12){
    var sd=stepDur();
    for(var p=0;p<4;p++){ if(!audible(p)) continue; var tr=S.tracks[p];
      for(var i=0;i<tr.length;i++) if(tr[i].step===nextStep) voice(p,tr[i].row,nextTime,sd*tr[i].len); }
    queue.push({s:nextStep,t:nextTime}); nextTime+=sd; nextStep=(nextStep+1)%STEPS;
  }
}
function play(){
  if(!audio()){ toast("Este navegador não tem áudio web."); return; }
  ctx.resume(); playing=true; nextStep=0; nextTime=ctx.currentTime+.06; queue=[];
  timer=setInterval(pump,25); pump(); S.heard=true; paintTransport(); checkTut(); requestAnimationFrame(frame);
}
function stop(){ playing=false; clearInterval(timer); queue=[]; cur=-1; paintTransport(); head.hidden=true; }
function frame(){
  if(!playing) return;
  var moved=false;
  while(queue.length&&queue[0].t<=ctx.currentTime){ cur=queue.shift().s; moved=true; }
  if(moved&&cur>=0){
    head.hidden=false; head.style.transform="translateX("+cur*CW+"px)";
    $("pos").textContent="comp. "+(1+(cur>>4))+" · tempo "+(1+((cur>>2)&3));
    var sc=$("scroll"), x=cur*CW;
    if(Date.now()-touched>4000&&(x<sc.scrollLeft||x+CW>sc.scrollLeft+sc.clientWidth)) sc.scrollLeft=Math.max(0,x-CW);
    for(var p=0;p<4;p++){ var hit=audible(p)&&S.tracks[p].some(function(n){return n.step===cur;});
      if(hit){ (function(el){ el.classList.add("hit"); setTimeout(function(){el.classList.remove("hit");},90); })(chips[p]); } }
  }
  requestAnimationFrame(frame);
}
function paintTransport(){
  $("playBtn").classList.toggle("on",playing);
  $("playBtn").setAttribute("aria-label",playing?"Parar":"Tocar");
  $("playIcon").innerHTML=playing?'<rect x="5" y="5" width="14" height="14" rx="2"/>':'<path d="M7 4l14 8-14 8z"/>';
  if(!playing) $("pos").textContent="parado";
}

/* ---------- Tutorial ---------- */
function ghosts(){
  if(S.phase!=="tut"||S.view!==S.me) return [];
  var list=S.tut===1?TUT[S.me].a:S.tut===2?TUT[S.me].b:[];
  return list.filter(function(g){return !S.tracks[S.me].some(function(n){return same(n,g);});});
}
function tutSteps(){
  var T=TUT[S.me], mine=S.tracks[S.me];
  var count=function(l){return l.filter(function(g){return mine.some(function(n){return same(n,g);});}).length;};
  var st=[
    {h:"Ouça a sala", d:"Toque em ▶. Os outros três já escreveram as partes deles. A sua pista está pela metade.", ok:S.heard},
    {h:"Escreva as notas", d:"Toque nos quadrados tracejados da sua pista. Cada toque escreve uma nota, como num piano roll."+(isDrum(S.me)?"":" A duração está em 1/8."), n:count(T.a), of:T.a.length},
    {h:"Notas longas", d:"Escolha a duração 1/4 embaixo da grade e toque nos tracejados compridos.", n:count(T.b), of:T.b.length, skip:!T.b.length},
    {h:"Apague o erro", d:"A nota vermelha está fora do lugar. Toque nela para apagar.", ok:!mine.some(function(n){return n.bad;})},
    {h:"Mude o andamento", d:"Arraste o BPM ou use − e +. Lofi costuma ficar entre 70 e 90.", ok:S.bpm!==S.bpm0},
    {h:"Veja a sala", d:"Toque em outro jogador para ver a pista dele. No tutorial só a sua pista é editável.", ok:S.peeked}
  ];
  st.forEach(function(s){ if(s.of!==undefined) s.ok=s.n>=s.of; });
  return st;
}
function checkTut(){
  if(S.phase!=="tut") return;
  var st=tutSteps(), was=S.tut;
  while(S.tut<st.length&&(st[S.tut].skip||st[S.tut].ok)) S.tut++;
  if(S.tut===3&&was<3){ var b=TUT[S.me].bad; S.tracks[S.me].push({row:b.row,step:b.step,len:b.len,bad:true}); }
  if(S.tut===4&&was<4) S.bpm0=S.bpm;
  if(S.tut===5&&was<5) S.peeked=false;
  if(S.tut!==was){ toast(S.tut>=st.length?"Tutorial concluído!":"Boa! Próximo passo."); if(S.tut<5) S.view=S.me; render(); }
  else paintCoach();
}

/* ---------- Interface ---------- */
var chips=[], lane=$("lane"), head=document.createElement("div"); head.className="head"; head.hidden=true;
function buildStatic(){
  P.forEach(function(p,i){
    var s=document.createElement("button"); s.className="seat"; s.id="seat"+i; s.style.setProperty("--pc","var(--c"+i+")");
    s.innerHTML='<span class="orb">'+ICONS[i]+'</span><b>'+p.inst+'</b><small></small>';
    s.onclick=function(){ S.me=i; paintSeats(); preview(i,isDrum(i)?0:2,2); };
    $("seats").appendChild(s);
    var c=document.createElement("button"); c.className="chip"; c.id="chip"+i; c.style.setProperty("--pc","var(--c"+i+")");
    c.innerHTML='<span class="orb">'+ICONS[i]+'</span><span><b></b><small></small></span>';
    c.onclick=function(){ S.view=i; if(i!==S.me) S.peeked=true; render(); checkTut(); };
    $("room").appendChild(c); chips.push(c);
  });
  for(var b=0;b<8;b++){ var sp=document.createElement("span"); sp.textContent=(1+(b>>2))+"."+(1+(b&3)); $("ruler").appendChild(sp); }
  LENS.forEach(function(l){
    var bt=document.createElement("button"); bt.id="len"+l[0]; bt.textContent=l[1];
    bt.onclick=function(){ S.len=l[0]; paintTools(); }; $("lens").appendChild(bt);
  });
}
function paintSeats(){
  P.forEach(function(p,i){ var s=$("seat"+i); s.setAttribute("aria-pressed",String(i===S.me));
    s.querySelector("small").textContent=i===S.me?"Você":"CPU · "+p.cpu; });
}
function paintTools(){
  $("lens").hidden=isDrum(S.view);
  LENS.forEach(function(l){ $("len"+l[0]).setAttribute("aria-pressed",String(l[0]===S.len)); });
  $("bandBtn").hidden=!jam(); $("bandBtn").textContent=S.band?"Banda: tocando":"Banda: calada";
  $("clearBtn").hidden=!canEdit();
}
function canEdit(){return S.phase==="test"||S.view===S.me;}
function paintCoach(){
  var c=$("coach"), html;
  if(S.phase==="tut"){
    var st=tutSteps(), live=st.filter(function(s){return !s.skip;});
    if(S.tut>=st.length){
      html='<p class="eyebrow">Fase 1 concluída</p><h3>A sala está tocando junta</h3><p>Você escreveu, alongou e apagou notas e mexeu no andamento. Na Fase 2 a sua pista começa vazia e a música é sua.</p><div class="row"><button class="btn lime" id="toTest">Ir para a Fase 2</button></div>';
    } else {
      var s=st[S.tut], k=live.indexOf(s)+1;
      html='<p class="eyebrow">Tutorial · passo '+k+' de '+live.length+'</p><h3>'+s.h+'</h3><p>'+s.d+'</p>'+
        (s.of?'<p class="hint">'+s.n+' de '+s.of+' notas</p>':'')+
        '<div class="bar"><i style="width:'+Math.round((k-1+(s.of?s.n/s.of:0))/live.length*100)+'%"></i></div>';
    }
  } else {
    var mine=S.tracks[S.me], g=[
      [mine.length>=8, "Sua pista tem 8 notas ou mais ("+mine.length+")"],
      [mine.some(function(n){return n.step<16;})&&mine.some(function(n){return n.step>=16;}), "Você escreveu nos 2 compassos"],
      [S.tracks.every(function(t){return t.length>=4;}), "As 4 pistas têm pelo menos 4 notas"]
    ], all=g.every(function(x){return x[0];});
    html='<p class="eyebrow">'+(S.phase==="online"?"Online · sala "+S.room:"Fase 2 · modo teste")+'</p><h3>'+(all?"Música pronta. Aperte ▶ e ouça a sala.":"Desafio: fechar uma música")+'</h3><ul class="goals">'+
      g.map(function(x){return '<li class="'+(x[0]?"ok":"")+'">'+x[1]+'</li>';}).join("")+'</ul>'+
      (S.phase==="online"?'<p class="hint">Passe o código '+S.room+' para os outros jogadores. Notas e BPM são compartilhados; cada um ouve o loop no próprio aparelho.</p>':'');
  }
  c.innerHTML=html;
  var t=$("toTest"); if(t) t.onclick=function(){ enter("test"); };
}
function render(){
  var v=S.view, p=P[v], roll=$("roll"), rows=p.rows.length;
  roll.style.setProperty("--pc","var(--c"+v+")"); roll.style.setProperty("--rows",rows); roll.style.setProperty("--rh",(isDrum(v)?44:30)+"px");
  chips.forEach(function(c,i){ c.setAttribute("aria-pressed",String(i===v));
    c.querySelector("b").textContent=P[i].inst; var n=S.tracks[i].length;
    c.querySelector("small").textContent=name(i)+" · "+n+(n===1?" nota":" notas"); });
  $("edTitle").textContent=p.inst+" · "+(v===S.me?"sua pista":S.phase==="online"&&S.seats[v]==="free"?"lugar livre":"pista de "+name(v));
  $("edHint").textContent=canEdit()?"Toque para escrever, toque na nota para apagar":(S.phase==="online"?"Só leitura: cada um escreve a própria pista":"Só leitura no tutorial");
  var k=$("keys"); k.innerHTML='<div class="sp"></div>';
  for(var r=rows-1;r>=0;r--){ (function(r){ var b=document.createElement("button"); b.textContent=p.rows[r]; b.setAttribute("aria-label","Ouvir "+p.rows[r]);
    b.onclick=function(){ preview(v,r,2); }; k.appendChild(b); })(r); }
  lane.innerHTML='<div class="barline"></div>'; lane.classList.toggle("locked",!canEdit()); lane.appendChild(head);
  var rh=isDrum(v)?44:30;
  var put=function(n,cls){ var d=document.createElement("div"); d.className=cls;
    d.style.left=n.step*CW+"px"; d.style.top=(rows-1-n.row)*rh+"px"; d.style.width=(n.len*CW-2)+"px"; lane.appendChild(d); };
  ghosts().forEach(function(g){ put(g,"ghost"); });
  S.tracks[v].forEach(function(n){ put(n,"note"+(n.bad?" bad":"")); });
  paintTools(); paintCoach();
}
lane.addEventListener("click",function(e){
  var v=S.view, rows=P[v].rows.length, rh=isDrum(v)?44:30, r=lane.getBoundingClientRect();
  var step=Math.floor((e.clientX-r.left)/CW), row=rows-1-Math.floor((e.clientY-r.top)/rh);
  if(step<0||step>=STEPS||row<0||row>=rows) return;
  if(!canEdit()){ toast("Esta pista não é sua. Volte para a sua para escrever."); return; }
  var tr=S.tracks[v], i=-1;
  tr.forEach(function(n,j){ if(n.row===row&&step>=n.step&&step<n.step+n.len) i=j; });
  if(i>=0) tr.splice(i,1);
  else {
    var len=isDrum(v)?1:S.len;
    var g=ghosts().filter(function(x){return x.row===row&&x.step===step;})[0];
    if(g&&g.len!==len){ toast("Duração errada. Escolha "+LENS.filter(function(l){return l[0]===g.len;})[0][1]+" e toque de novo."); return; }
    var nx=STEPS; tr.forEach(function(n){ if(n.row===row&&n.step>step) nx=Math.min(nx,n.step); });
    len=Math.min(len,nx-step);
    tr.push({row:row,step:step,len:len}); preview(v,row,len);
  }
  render(); checkTut(); saveTrack();
});

var touched=0;
["pointerdown","touchstart","wheel"].forEach(function(ev){ $("scroll").addEventListener(ev,function(){ touched=Date.now(); },{passive:true}); });
var toastT;
function toast(msg){ var t=$("toast"); t.textContent=msg; t.hidden=false; clearTimeout(toastT); toastT=setTimeout(function(){t.hidden=true;},2400); }

function setBpm(v,byUser){ S.bpm=Math.max(60,Math.min(140,Math.round(v)||80)); $("bpm").value=S.bpm; $("bpmOut").textContent=S.bpm; checkTut(); if(byUser) saveBpm(); }
function show(){
  var lob=S.phase==="lobby";
  $("lobby").hidden=!lob; $("studio").hidden=lob; $("backBtn").hidden=lob;
  $("phasePill").textContent=lob?"Sala":S.phase==="tut"?"Fase 1 · Tutorial":S.phase==="online"?"Online · sala "+S.room:"Fase 2 · Teste";
  if(lob) paintSeats(); else { setBpm(S.bpm); render(); paintTransport(); }
}
function enter(phase){
  if(playing) stop();
  S.phase=phase; S.view=S.me; S.tut=0; S.heard=false; S.peeked=false; S.band=true; S.len=2; S.bpm=80; S.bpm0=80;
  S.tracks=GROOVE.map(clone);
  if(phase==="tut"){ var T=TUT[S.me], cut=T.a.concat(T.b);
    S.tracks[S.me]=S.tracks[S.me].filter(function(n){return !cut.some(function(g){return same(g,n);});}); }
  else if(phase==="test") S.tracks[S.me]=[];
  else if(phase==="online") S.tracks=[[],[],[],[]];
  audio(); show(); $("scroll").scrollLeft=0; $("toast").hidden=true; window.scrollTo(0,0);
}

$("goTut").onclick=function(){ enter("tut"); };
$("goTest").onclick=function(){ enter("test"); };
$("backBtn").onclick=function(){ if(S.phase==="online") leave(true); else { if(playing) stop(); S.phase="lobby"; show(); } };
$("playBtn").onclick=function(){ playing?stop():play(); };
$("bpm").oninput=function(){ setBpm(+this.value,true); };
$("bpmDown").onclick=function(){ setBpm(S.bpm-1,true); };
$("bpmUp").onclick=function(){ setBpm(S.bpm+1,true); };
$("bandBtn").onclick=function(){ S.band=!S.band; paintTools(); };
var armed=0;
$("clearBtn").onclick=function(){
  var b=this;
  if(Date.now()-armed<2500){ S.tracks[S.view]=S.tracks[S.view].filter(function(n){return n.bad;}); armed=0; b.textContent="Limpar pista"; b.classList.remove("warn"); render(); checkTut(); saveTrack(); }
  else { armed=Date.now(); b.textContent="Toque de novo para limpar"; b.classList.add("warn");
    setTimeout(function(){ if(armed&&Date.now()-armed>=2400){ armed=0; b.textContent="Limpar pista"; b.classList.remove("warn"); } },2500); }
};

/* ---------- Online: uma sala é um documento rooms/<código> ---------- */
var db=null, uid=null, usr=null, ref=null, unsub=null, edits=0, dirty=false, bpmDirty=false, saveT, bpmT, chain=Promise.resolve(), rejoin="";
var FULL="Seu acesso a esta página é só de leitura. Peça ao dono acesso de Colaborador.";
function pack(t){ return t.filter(function(n){return !n.bad;}).map(function(n){return [n.row,n.step,n.len];}); }
function unpack(a,p){ // dados de outros jogadores: validar tudo
  if(!Array.isArray(a)) return [];
  var rows=P[p].rows.length, out=[];
  a.slice(0,256).forEach(function(n){
    if(!Array.isArray(n)) return; var r=n[0]|0, s=n[1]|0, l=n[2]|0;
    if(r>=0&&r<rows&&s>=0&&s<STEPS&&l>=1&&l<=8) out.push({row:r,step:s,len:Math.min(l,STEPS-s)});
  });
  return out;
}
function timeout(pr,ms){ return new Promise(function(ok,no){ var t=setTimeout(function(){ no({code:"timeout"}); },ms); pr.then(function(v){ clearTimeout(t); ok(v); },function(e){ clearTimeout(t); no(e); }); }); }
function fail(e){ toast(e&&e.msg?e.msg:e&&e.code==="invalid_argument"?FULL:"Não consegui conectar à sala. Tente de novo."); lobbyBusy(false); }
function lobbyBusy(b){ $("mkRoom").disabled=b||!db; $("joinRoom").disabled=b||!db; }
function onlineReady(ok){
  $("onMsg").textContent=ok?"Crie uma sala e passe o código de 4 letras. Cada jogador entra pelo próprio aparelho com o instrumento escolhido acima. Lugares vazios ficam com a CPU.":"O modo online só funciona na página publicada no Claude, para quem está logado e tem acesso a ela.";
  lobbyBusy(false);
  if(ok&&rejoin){ var c=rejoin; rejoin=""; openRoom(c,false); }
}
function openRoom(code,create){
  if(!db||!uid) return;
  lobbyBusy(true);
  var r=db.doc("rooms/"+code), note="", i;
  (create?Promise.resolve(null):timeout(r.get(),10000)).then(function(snap){
    if(create){
      var d={bpm:80,seats:{}};
      for(i=0;i<4;i++){ d.seats["s"+i]=i===S.me?uid:"cpu"; d["t"+i]=i===S.me?[]:pack(GROOVE[i]); }
      return timeout(r.set(d),10000);
    }
    if(!snap.exists) throw {msg:"Não achei a sala "+code+"."};
    var seats=snap.data().seats||{}, pick=-1, order=[S.me,0,1,2,3];
    for(i=0;i<4;i++) if(seats["s"+i]===uid) pick=i;
    if(pick>=0){ S.me=pick; return; }
    for(i=0;i<order.length&&pick<0;i++){ var v=seats["s"+order[i]]; if(!v||v==="cpu"||v==="free") pick=order[i]; }
    if(pick<0) throw {msg:"A sala "+code+" está cheia."};
    if(pick!==S.me) note=P[S.me].inst+" já tem dono. Você ficou com "+P[pick].inst+".";
    var patch={seats:{}}; patch.seats["s"+pick]=uid;
    if(seats["s"+pick]!=="free") patch["t"+pick]=[]; // tirando a CPU: a pista começa vazia
    S.me=pick; return timeout(r.update(patch),10000);
  }).then(function(){
    ref=r; S.room=code; dirty=false; bpmDirty=false; S.seats=["cpu","cpu","cpu","cpu"]; S.seats[S.me]=uid;
    enter("online"); lobbyBusy(false); if(note) toast(note);
    unsub=r.onSnapshot(onRoom,function(){ toast("A conexão com a sala caiu."); leave(false); });
  }).catch(fail);
}
function onRoom(snap){
  if(S.phase!=="online"||!snap.exists) return;
  var d=snap.data(), seats=d.seats||{}, i;
  for(i=0;i<4;i++) S.seats[i]=typeof seats["s"+i]==="string"?seats["s"+i]:"free";
  if(S.seats[S.me]!==uid&&!snap.metadata.fromCache&&!snap.metadata.hasPendingWrites){ leave(false); toast("Outro jogador ficou com esse lugar."); return; }
  for(i=0;i<4;i++) if(i!==S.me||!dirty) S.tracks[i]=unpack(d["t"+i],i);
  if(!bpmDirty&&typeof d.bpm==="number"){ S.bpm=Math.max(60,Math.min(140,Math.round(d.bpm))); $("bpm").value=S.bpm; $("bpmOut").textContent=S.bpm; }
  render();
  var ids=S.seats.filter(function(v){return v!=="cpu"&&v!=="free"&&v!==uid;});
  if(ids.length&&usr) usr.profiles(ids).then(function(ps){ var ch=false;
    ids.forEach(function(id){ var n=(ps[id]&&ps[id].name)||""; if(names[id]!==n){ names[id]=n; ch=true; } });
    if(ch&&S.phase==="online") render(); });
}
function push(body,done){
  var r=ref; if(!r) return;
  chain=chain.then(function(){ return r.update(body); }).then(done,function(e){ toast(e&&e.code==="invalid_argument"?FULL:"Não consegui salvar na sala. Tente de novo."); });
}
function saveTrack(){
  if(S.phase!=="online") return;
  dirty=true; var v=++edits; clearTimeout(saveT);
  saveT=setTimeout(function(){ var b={}; b["t"+S.me]=pack(S.tracks[S.me]); push(b,function(){ if(v===edits) dirty=false; }); },300);
}
function saveBpm(){
  if(S.phase!=="online") return;
  bpmDirty=true; clearTimeout(bpmT);
  bpmT=setTimeout(function(){ var sent=S.bpm; push({bpm:sent},function(){ if(sent===S.bpm) bpmDirty=false; }); },400);
}
function leave(free){
  if(playing) stop();
  clearTimeout(saveT); clearTimeout(bpmT);
  if(unsub){ unsub(); unsub=null; }
  if(free&&ref){ var b={seats:{}}; if(dirty) b["t"+S.me]=pack(S.tracks[S.me]); b.seats["s"+S.me]="free"; ref.update(b).catch(function(){}); }
  ref=null; dirty=false; S.phase="lobby"; show();
}
$("code").oninput=function(){ this.value=this.value.toUpperCase().replace(/[^A-Z]/g,""); };
$("mkRoom").onclick=function(){ var A="ABCDEFGHJKLMNPQRSTUVWXYZ", c=""; for(var i=0;i<4;i++) c+=A[Math.floor(Math.random()*A.length)]; openRoom(c,true); };
$("joinRoom").onclick=function(){ var c=$("code").value; if(c.length!==4){ toast("O código da sala tem 4 letras."); return; } openRoom(c,false); };
(function(){
  var c=window.claude;
  if(!c||!c.use){ onlineReady(false); return; }
  Promise.all([c.use("db"),c.use("user")]).then(function(r){ db=r[0]; usr=r[1]; return db&&usr?usr.id():null; })
    .then(function(id){ uid=id; if(!uid) db=null; onlineReady(!!db); },function(){ db=null; onlineReady(false); });
})();

function start(d){
  if(d&&d.S&&d.S.tracks){ for(var k in d.S) S[k]=d.S[k]; if(S.phase==="online"){ rejoin=S.room; S.phase="lobby"; if(db) onlineReady(true); } }
  show();
}
buildStatic();
var hot=window.claude&&window.claude.hot;
if(hot&&hot.snapshot) hot.snapshot(function(){ return {S:S}; });
if(hot&&hot.ready) hot.ready(start); else start((hot&&hot.data)||{});
})();