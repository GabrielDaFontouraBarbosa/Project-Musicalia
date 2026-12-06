(function(){
"use strict";
/* ================= Dados ================= */
var ICON={"drum":"<path d=\"m2 2 8 8\"/><path d=\"m22 2-8 8\"/><ellipse cx=\"12\" cy=\"9\" rx=\"10\" ry=\"5\"/><path d=\"M7 13.4v7.9\"/><path d=\"M12 14v8\"/><path d=\"M17 13.4v7.9\"/><path d=\"M2 9v8a10 5 0 0 0 20 0V9\"/>","bass":"<path d=\"m11.9 12.1 4.514-4.514\"/><path d=\"M20.1 2.3a1 1 0 0 0-1.4 0l-1.114 1.114A2 2 0 0 0 17 4.828v1.344a2 2 0 0 1-.586 1.414A2 2 0 0 1 17.828 7h1.344a2 2 0 0 0 1.414-.586L21.7 5.3a1 1 0 0 0 0-1.4z\"/><path d=\"m6 16 2 2\"/><path d=\"M8.2 9.9C8.7 8.8 9.8 8 11 8c2.8 0 5 2.2 5 5 0 1.2-.8 2.3-1.9 2.8l-.9.4A2 2 0 0 0 12 18a4 4 0 0 1-4 4c-3.3 0-6-2.7-6-6a4 4 0 0 1 4-4 2 2 0 0 0 1.8-1.2z\"/><circle cx=\"11.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\"/>","keys":"<path d=\"M18.5 8c-1.4 0-2.6-.8-3.2-2A6.87 6.87 0 0 0 2 9v11a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-8.5C22 9.6 20.4 8 18.5 8\"/><path d=\"M2 14h20\"/><path d=\"M6 14v4\"/><path d=\"M10 14v4\"/><path d=\"M14 14v4\"/><path d=\"M18 14v4\"/>","melody":"<path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/>","strings":"<path d=\"M2 13a2 2 0 0 0 2-2V7a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0V4a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0v-4a2 2 0 0 1 2-2\"/>","pencil":"<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\"/><path d=\"m15 5 4 4\"/>","scissors":"<circle cx=\"6\" cy=\"6\" r=\"3\"/><path d=\"M8.12 8.12 12 12\"/><path d=\"M20 4 8.12 15.88\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><path d=\"M14.8 14.8 20 20\"/>","stretch":"<path d=\"m18 8 4 4-4 4\"/><path d=\"M2 12h20\"/><path d=\"m6 8-4 4 4 4\"/>","move":"<path d=\"M12 2v20\"/><path d=\"m15 19-3 3-3-3\"/><path d=\"m19 9 3 3-3 3\"/><path d=\"M2 12h20\"/><path d=\"m5 9-3 3 3 3\"/><path d=\"m9 5 3-3 3 3\"/>","play":"<polygon points=\"6 3 20 12 6 21 6 3\"/>","stop":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/>","vol":"<path d=\"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z\"/><path d=\"M16 9a5 5 0 0 1 0 6\"/><path d=\"M19.364 18.364a9 9 0 0 0 0-12.728\"/>","mute":"<path d=\"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z\"/><line x1=\"22\" x2=\"16\" y1=\"9\" y2=\"15\"/><line x1=\"16\" x2=\"22\" y1=\"9\" y2=\"15\"/>","solo":"<path d=\"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3\"/>","save":"<path d=\"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z\"/><path d=\"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7\"/><path d=\"M7 3v4a1 1 0 0 0 1 1h7\"/>","open":"<path d=\"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2\"/>","download":"<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><polyline points=\"7 10 12 15 17 10\"/><line x1=\"12\" x2=\"12\" y1=\"15\" y2=\"3\"/>","upload":"<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><polyline points=\"17 8 12 3 7 8\"/><line x1=\"12\" x2=\"12\" y1=\"3\" y2=\"15\"/>","timer":"<line x1=\"10\" x2=\"14\" y1=\"2\" y2=\"2\"/><line x1=\"12\" x2=\"15\" y1=\"14\" y2=\"11\"/><circle cx=\"12\" cy=\"14\" r=\"8\"/>","users":"<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"/><path d=\"M16 3.13a4 4 0 0 1 0 7.75\"/>","copy":"<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\"/><path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\"/>","plus":"<path d=\"M5 12h14\"/><path d=\"M12 5v14\"/>","minus":"<path d=\"M5 12h14\"/>","back":"<path d=\"m12 19-7-7 7-7\"/><path d=\"M19 12H5\"/>","trash":"<path d=\"M3 6h18\"/><path d=\"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6\"/><path d=\"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2\"/><line x1=\"10\" x2=\"10\" y1=\"11\" y2=\"17\"/><line x1=\"14\" x2=\"14\" y1=\"11\" y2=\"17\"/>","refresh":"<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\"/><path d=\"M21 3v5h-5\"/><path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\"/><path d=\"M8 16H3v5\"/>","crown":"<path d=\"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z\"/><path d=\"M5 21h14\"/>","lock":"<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\"/><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"/>","globe":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\"/><path d=\"M2 12h20\"/>","zap":"<path d=\"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z\"/>","check":"<path d=\"M20 6 9 17l-5-5\"/>","x":"<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>","file":"<path d=\"M17.5 22h.5a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3\"/><path d=\"M14 2v4a2 2 0 0 0 2 2h4\"/><path d=\"M2 19a2 2 0 1 1 4 0v1a2 2 0 1 1-4 0v-4a6 6 0 0 1 12 0v4a2 2 0 1 1-4 0v-1a2 2 0 1 1 4 0\"/>","eraser":"<path d=\"m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21\"/><path d=\"M22 21H7\"/><path d=\"m5 11 9 9\"/>","sparkles":"<path d=\"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z\"/><path d=\"M20 3v4\"/><path d=\"M22 5h-4\"/><path d=\"M4 17v2\"/><path d=\"M5 18H3\"/>","repeat":"<path d=\"m17 2 4 4-4 4\"/><path d=\"M3 11v-1a4 4 0 0 1 4-4h14\"/><path d=\"m7 22-4-4 4-4\"/><path d=\"M21 13v1a4 4 0 0 1-4 4H3\"/>","settings":"<path d=\"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>","send":"<path d=\"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z\"/><path d=\"m21.854 2.147-10.94 10.939\"/>","shuffle":"<path d=\"m18 14 4 4-4 4\"/><path d=\"m18 2 4 4-4 4\"/><path d=\"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22\"/><path d=\"M2 6h1.972a4 4 0 0 1 3.6 2.2\"/><path d=\"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45\"/>","phone":"<path d=\"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z\"/>","ear":"<path d=\"M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0\"/><path d=\"M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4\"/>","flag":"<path d=\"M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z\"/><line x1=\"4\" x2=\"4\" y1=\"22\" y2=\"15\"/>","chevron":"<path d=\"m6 9 6 6 6-6\"/>","user":"<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\"/><circle cx=\"12\" cy=\"7\" r=\"4\"/>","gauge":"<path d=\"m12 14 4-4\"/><path d=\"M3.34 19a10 10 0 1 1 17.32 0\"/>"};
function ic(n){ return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">'+(ICON[n]||"")+'</svg>'; }
var $=function(id){ return document.getElementById(id); };
var STEPS=32, MAXSTEPS=128, BARS=[1,2,4,8], MEL=3, SEATS=5; // STEPS = groove base (2 compassos)
function steps(){ return S.bars*16; }
var SCALE=[0,3,5,7,10,12,15,17], PT={9:"Lá",0:"Dó",2:"Ré",4:"Mi",7:"Sol"};
var P=[
  {icon:"drum",    inst:"Bateria", cpu:"Lia",  rows:["Bumbo","Caixa","Palma","Chimbal"], sounds:["Lofi","Trap 808","Eletrônico"]},
  {icon:"bass",    inst:"Baixo",   cpu:"Tom",  base:33, sounds:["Lofi","808 sub","Serra","Elétrico"]},
  {icon:"keys",    inst:"Teclas",  cpu:"Bia",  base:57, sounds:["Rhodes","Piano","Pad","Órgão"]},
  {icon:"melody",  inst:"Melodia", cpu:"Rafa", base:69, sounds:["Quadrada","Flauta","Pluck","Sino FM","Serra"]},
  {icon:"strings", inst:"Cordas",  cpu:"Duda", base:45, sounds:["Orquestra","Pizzicato","Metais","Coral"]}
];
P.forEach(function(p){ if(p.base) p.rows=SCALE.map(function(o){ var m=p.base+o; return PT[m%12]+(Math.floor(m/12)-1); }); });
function N(a){ return a.map(function(n){ return {row:n[0],step:n[1],len:n[2]||1}; }); }
var hats=[]; for(var h=0;h<STEPS;h+=2) hats.push([3,h]);
var GROOVE=[
  N([[0,0],[0,7],[0,10],[0,16],[0,22],[0,26],[1,4],[1,12],[1,20],[1,28],[2,31]].concat(hats)),
  N([[0,0,4],[0,6,2],[1,10,4],[2,16,4],[2,22,2],[3,26,4]]),
  N([[0,0,4],[1,0,4],[3,0,4],[1,6,2],[3,6,2],[1,10,4],[3,10,4],[4,10,4],[2,16,4],[4,16,4],[5,16,4],[2,22,2],[4,22,2],[1,26,4],[3,26,4],[5,26,4]]),
  N([[3,2,2],[4,4,2],[5,6,4],[4,12,2],[3,14,2],[2,18,2],[3,20,4],[1,26,2],[0,28,4]]),
  N([[0,0,8],[3,0,8],[1,8,2],[4,8,2],[1,12,4],[2,16,8],[5,16,8],[3,24,2],[6,24,2],[3,28,4]])
];
var MODE={
  jam:   {name:"Jam livre",        desc:"Sem regras nem relógio. Lugares vazios ficam com a CPU."},
  attack:{name:"Time Attack",      desc:"Intro com o nome de cada um, depois o relógio corre: faça sua pista antes do fim.", durs:[45,60,90,120], def:90},
  phone: {name:"Telefone sem fio", desc:"O jogo cria uma melodia. Numa ordem sorteada, cada um ouve só a versão anterior e tenta copiar.", durs:[30,45,60,90], def:45}
};
var LENS=[[1,"1/16"],[2,"1/8"],[4,"1/4"],[8,"1/2"],[16,"1 compasso"]];
var TOOLS=[["write","Escrever","pencil"],["cut","Cortar","scissors"],["stretch","Esticar","stretch"],["move","Mover","move"]];
var CUTS=[["0","Cortar no ponto"],["2","Em 2 partes"],["4","Em 4 partes"],["8","Em 8 partes"],["4p","Em 4, com pausa"],["8p","Em 8, com pausa"]];
var INTRO=function(n){ return n*1800+3100; }; // igual ao servidor
var empty=function(){ return [[],[],[],[],[]]; };
var clone=function(t){ return t.map(function(n){ return {row:n.row,step:n.step,len:n.len}; }); };
var isDrum=function(p){ return p===0; };
var fmt=function(ms){ var s=Math.max(0,Math.ceil(ms/1000)); return Math.floor(s/60)+":"+("0"+s%60).slice(-2); };

var S={me:3, view:3, screen:"home", mode:"solo", tracks:empty(), bpm:80, bars:2, len:2, tool:"write", cut:"2",
  pst:[0,0,0,0,0], mute:[false,false,false,false,false], solo:-1, listen:null, src:null,
  room:"", roomName:"", seats:["cpu","cpu","cpu","cpu","cpu"], names:{}, hosts:[], host:false, game:null,
  perm:"own", edit:[], asked:[], reqs:[], granted:[], songName:""};

/* ================= Preferências ================= */
var Prefs=(function(){
  var KEY="musicalia.prefs", d={nick:"", vol:85, intro:true, follow:true};
  try{ var v=JSON.parse(localStorage.getItem(KEY)||"{}"); for(var k in d) if(typeof v[k]===typeof d[k]) d[k]=v[k]; }catch(e){}
  d.save=function(){ try{ localStorage.setItem(KEY,JSON.stringify({nick:d.nick,vol:d.vol,intro:d.intro,follow:d.follow})); }catch(e){} };
  d.name=function(){ return (d.nick||"").trim().slice(0,16)||"Jogador"; };
  return d;
})();
var uid=(function(){ try{ var v=localStorage.getItem("musicalia.id"); if(!v){ v=Math.random().toString(36).slice(2)+Date.now().toString(36); localStorage.setItem("musicalia.id",v); } return v; }catch(e){ return Math.random().toString(36).slice(2); } })();

/* ================= Áudio (síntese WebAudio, sem samples) ================= */
var ctx, bus, noise;
function chain(c){ // cadeia de saída: volume, filtro de fita, compressor
  bus=c.createGain(); bus.gain.value=.85*Prefs.vol/100;
  var lp=c.createBiquadFilter(); lp.type="lowpass"; lp.frequency.value=5000;
  var cmp=c.createDynamicsCompressor();
  bus.connect(lp); lp.connect(cmp); cmp.connect(c.destination);
  noise=c.createBuffer(1,c.sampleRate,c.sampleRate);
  var d=noise.getChannelData(0); for(var i=0;i<d.length;i++) d[i]=Math.random()*2-1;
}
function audio(){
  if(ctx) return ctx;
  var AC=window.AudioContext||window.webkitAudioContext; if(!AC) return null;
  ctx=new AC(); chain(ctx); return ctx;
}
function setVolume(){ if(bus) bus.gain.value=.85*Prefs.vol/100; }
function env(t,peak,dur,rel,att){
  att=att||.012; var hold=Math.max(.02,dur,att+.01);
  var g=ctx.createGain(); g.gain.setValueAtTime(0.0001,t);
  g.gain.linearRampToValueAtTime(peak,t+att);
  g.gain.setValueAtTime(peak*.8,t+hold);
  g.gain.exponentialRampToValueAtTime(0.0001,t+hold+rel);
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
var curveC={};
function sat(k){
  if(!curveC[k]){ var c=new Float32Array(1024); for(var i=0;i<1024;i++){ var x=i/512-1; c[i]=Math.tanh(x*k)/Math.tanh(k); } curveC[k]=c; }
  var w=ctx.createWaveShaper(); w.curve=curveC[k]; return w;
}
function lpf(freq,type){ var f=ctx.createBiquadFilter(); f.type=type||"lowpass"; f.frequency.value=freq; return f; }
function pl(t,peak,decay){ // envelope percussiva: ataque curto, queda exponencial
  var g=ctx.createGain(); g.gain.setValueAtTime(0.0001,t); g.gain.linearRampToValueAtTime(peak,t+.004);
  g.gain.exponentialRampToValueAtTime(0.0001,t+decay); g.connect(bus); return g;
}
function gn(v,dest){ var g=ctx.createGain(); g.gain.value=v; g.connect(dest); return g; }
function vib(o,t,end,hz,cents){ var l=ctx.createOscillator(), lg=ctx.createGain(); l.frequency.value=hz; lg.gain.value=cents; l.connect(lg); lg.connect(o.detune); l.start(t); l.stop(end); }
function clap(t,tail,freq,peak,bursts){
  var s=ctx.createBufferSource(); s.buffer=noise; var f=lpf(freq,"bandpass"), g=ctx.createGain();
  g.gain.setValueAtTime(0.0001,t);
  for(var k=0;k<bursts;k++){ var b=t+k*.011; g.gain.setValueAtTime(peak,b); g.gain.exponentialRampToValueAtTime(peak*.15,b+.009); }
  g.gain.setValueAtTime(peak,t+bursts*.011); g.gain.exponentialRampToValueAtTime(0.0001,t+bursts*.011+tail);
  s.connect(f); f.connect(g); g.connect(bus); s.start(t); s.stop(t+bursts*.011+tail+.02);
}
function kick(t,f0,f1,glide,decay,peak,drive){
  var g=ctx.createGain(); g.gain.setValueAtTime(peak,t); g.gain.exponentialRampToValueAtTime(0.0001,t+decay); g.connect(bus);
  var d=sat(drive); d.connect(g); var o=osc("sine",f0,t,t+decay+.05,d); o.frequency.exponentialRampToValueAtTime(f1,t+glide);
}
/* Kits de bateria: linhas 0 Bumbo, 1 Caixa, 2 Palma, 3 Chimbal */
function kitLofi(row,t){
  if(row===0){ kick(t,140,44,.13,.38,.95,1); }
  else if(row===1){ hiss(t,.17,"bandpass",1900,.5); var g2=gn(.3,bus); g2.gain.setValueAtTime(.3,t); g2.gain.exponentialRampToValueAtTime(0.0001,t+.1); osc("triangle",185,t,t+.12,g2); }
  else if(row===2){ clap(t,.2,1250,.45,2); }
  else hiss(t,.05,"highpass",7000,.2);
}
function kitTrap(row,t){
  if(row===0){ kick(t,160,46,.07,1.0,.95,2.2); }                       // 808 longo e saturado
  else if(row===1){ hiss(t,.22,"highpass",2200,.45); var g=ctx.createGain(); g.gain.setValueAtTime(.35,t); g.gain.exponentialRampToValueAtTime(0.0001,t+.09); g.connect(bus); osc("triangle",230,t,t+.1,g); }
  else if(row===2){ clap(t,.34,1600,.5,4); }                          // palma com cauda
  else { hiss(t,.035,"highpass",9500,.2); }                            // chimbal curtinho
}
function kitElectro(row,t){
  if(row===0){ kick(t,200,52,.045,.3,1,1.6); hiss(t,.012,"highpass",3000,.3); }
  else if(row===1){ hiss(t,.2,"bandpass",2800,.55); var g=ctx.createGain(); g.gain.setValueAtTime(.3,t); g.gain.exponentialRampToValueAtTime(0.0001,t+.1); g.connect(bus); osc("triangle",210,t,t+.12,g); }
  else if(row===2){ var r=ctx.createGain(); r.gain.setValueAtTime(.3,t); r.gain.exponentialRampToValueAtTime(0.0001,t+.05); r.connect(bus); osc("square",880,t,t+.06,r); osc("triangle",1250,t,t+.06,r); hiss(t,.03,"highpass",5000,.15); }
  else { hiss(t,.2,"highpass",7500,.16); }                             // chimbal aberto
}
var KITS=[kitLofi,kitTrap,kitElectro];

/* Timbres melódicos: fn(freq, tempo, duração) */
function bassLofi(f,t,d){ var e=env(t,.5,d-.03,.09), end=t+d+.12, lp=lpf(520); lp.connect(e); osc("triangle",f,t,end,lp); osc("sine",f,t,end,lp); }
function bass808(f,t,d){
  var e=env(t,.75,d,.3,.006), end=t+d+.35, sh=sat(2.4); sh.connect(e);
  var o=ctx.createOscillator(); o.type="sine"; o.frequency.setValueAtTime(f*2.3,t); o.frequency.exponentialRampToValueAtTime(f,t+.05);
  o.connect(sh); o.start(t); o.stop(end);
}
function bassSaw(f,t,d){ var e=env(t,.28,d-.02,.1), end=t+d+.14, lp=lpf(300); lp.frequency.setValueAtTime(1500,t); lp.frequency.exponentialRampToValueAtTime(320,t+.18); lp.connect(e);
  osc("sawtooth",f,t,end,lp); osc("sawtooth",f,t,end,lp,9); osc("sine",f,t,end,e); }
function bassPluck(f,t,d){ var g=pl(t,.55,Math.min(d+.12,.5)), end=t+.6, lp=lpf(950); lp.connect(g); osc("triangle",f,t,end,lp); osc("square",f,t,end,gn(.4,lp),6); }
function keysRhodes(f,t,d){ var e=env(t,.16,d,.3), end=t+d+.35, lp=lpf(1700); lp.connect(e); osc("sine",f,t,end,lp); osc("triangle",f,t,end,lp,7); osc("sine",f*2,t,end,gn(.22,lp)); }
function keysPiano(f,t,d){ var dec=Math.min(1.7,d+.7), g=pl(t,.2,dec), end=t+dec+.05, lp=lpf(3600); lp.connect(g);
  osc("sine",f,t,end,lp); osc("triangle",f*2,t,end,gn(.35,lp)); osc("sine",f*3,t,end,gn(.14,lp)); osc("sine",f*4,t,end,gn(.06,lp)); }
function keysPad(f,t,d){ var e=env(t,.1,d,.6,.18), end=t+Math.max(d,.2)+.65, lp=lpf(1100); lp.connect(e);
  osc("sawtooth",f,t,end,lp,-9); osc("sawtooth",f,t,end,lp,9); osc("sine",f/2,t,end,gn(.5,lp)); }
function keysOrgan(f,t,d){ var e=env(t,.09,d,.06,.01), end=t+d+.1; [[1,1],[2,.6],[3,.35],[4,.2]].forEach(function(h){ osc("sine",f*h[0],t,end,gn(h[1],e)); }); }
function leadSquare(f,t,d){ var e=env(t,.13,d-.02,.16), end=t+d+.2, lp=lpf(1500); lp.connect(e); var o1=osc("square",f,t,end,lp); osc("sine",f,t,end,lp); vib(o1,t,end,5.2,5); }
function leadFlute(f,t,d){ var e=env(t,.2,d-.02,.12,.05), end=t+d+.16, lp=lpf(3200); lp.connect(e);
  var o1=osc("sine",f,t,end,lp); osc("triangle",f*2,t,end,gn(.15,lp)); vib(o1,t,end,5.6,14); hiss(t,.09,"bandpass",f*3,.04); }
function leadPluck(f,t,d){ var g=pl(t,.2,Math.min(d+.2,.6)), end=t+.7, lp=lpf(4000); lp.connect(g); osc("triangle",f,t,end,lp); osc("sine",f*2,t,end,gn(.3,lp)); }
function leadBell(f,t,d){ var dec=Math.min(1.8,d+.8), g=pl(t,.18,dec), end=t+dec+.05, c=osc("sine",f,t,end,g);
  var m=ctx.createOscillator(), mg=ctx.createGain(); m.frequency.value=f*3.5; mg.gain.setValueAtTime(f*1.4,t); mg.gain.exponentialRampToValueAtTime(f*.04,t+.7);
  m.connect(mg); mg.connect(c.frequency); m.start(t); m.stop(end); }
function leadSaw(f,t,d){ var e=env(t,.11,d-.02,.16), end=t+d+.2, lp=lpf(2600); lp.connect(e); var o1=osc("sawtooth",f,t,end,lp,-8); osc("sawtooth",f,t,end,lp,8); vib(o1,t,end,5,6); }
function strEns(f,t,d){ var e=env(t,.09,d,.55,.2), end=t+Math.max(d,.25)+.6, lp=lpf(1900); lp.connect(e);
  [-12,0,11].forEach(function(c){ var o=osc("sawtooth",f,t,end,lp,c); vib(o,t,end,5,4); }); }
function strPizz(f,t,d){ var g=pl(t,.3,.32), end=t+.36, lp=lpf(1500); lp.connect(g); osc("triangle",f,t,end,lp); osc("sine",f*2,t,end,gn(.25,lp)); }
function strBrass(f,t,d){ var e=env(t,.13,d-.02,.14,.05), end=t+d+.18, lp=lpf(600); lp.frequency.setValueAtTime(500,t); lp.frequency.linearRampToValueAtTime(2300,t+.08); lp.frequency.exponentialRampToValueAtTime(1300,t+.4); lp.connect(e);
  osc("sawtooth",f,t,end,lp); osc("sawtooth",f,t,end,lp,6); }
function strChoir(f,t,d){ var e=env(t,.22,d,.45,.16), end=t+Math.max(d,.2)+.5;
  [[700,.9],[1150,.5],[2600,.18]].forEach(function(fm){ var b=lpf(fm[0],"bandpass"); b.Q.value=7; b.connect(gn(fm[1],e));
    var o=osc("sawtooth",f,t,end,b,-6); vib(o,t,end,5.2,8); osc("sawtooth",f,t,end,b,7); }); }
var SYN=[null,[bassLofi,bass808,bassSaw,bassPluck],[keysRhodes,keysPiano,keysPad,keysOrgan],[leadSquare,leadFlute,leadPluck,leadBell,leadSaw],[strEns,strPizz,strBrass,strChoir]];
function voice(p,row,t,dur){
  if(!ctx) return;
  var s=S.pst[p]|0;
  if(isDrum(p)){ (KITS[s]||KITS[0])(row,t); return; }
  var f=440*Math.pow(2,(P[p].base+SCALE[row]-69)/12);
  (SYN[p][s]||SYN[p][0])(f,t,dur);
}

function stepDur(){ return 60/S.bpm/4; }
function preview(p,row,len){ if(!audio()) return; if(ctx.state==="suspended") ctx.resume(); voice(p,row,ctx.currentTime+.01,stepDur()*len); }

/* ================= Sequenciador ================= */
var Seq=(function(){
  var playing=false, nextStep=0, nextTime=0, timer=null, queue=[], cur=-1, onceT=null;
  function audible(p){ return S.solo>=0 ? p===S.solo : !S.mute[p]; }
  function lists(){ // o que tocar: a melodia de referência (telefone) ou as pistas audíveis
    if(S.listen==="src") return S.src?[[MEL,S.src]]:[];
    var out=[]; for(var p=0;p<SEATS;p++) if(audible(p)) out.push([p,S.tracks[p]]); return out;
  }
  function pump(){
    while(nextTime<ctx.currentTime+.12){
      var sd=stepDur(), L=lists();
      for(var k=0;k<L.length;k++){ var tr=L[k][1]; for(var i=0;i<tr.length;i++) if(tr[i].step===nextStep) voice(L[k][0],tr[i].row,nextTime,sd*tr[i].len); }
      queue.push({s:nextStep,t:nextTime}); nextTime+=sd; nextStep=(nextStep+1)%steps();
    }
  }
  function frame(){
    if(!playing) return;
    var moved=false;
    while(queue.length&&queue[0].t<=ctx.currentTime){ cur=queue.shift().s; moved=true; }
    if(moved&&cur>=0) UI.tick(cur, lists());
    requestAnimationFrame(frame);
  }
  function play(listen){
    if(!audio()){ toast("Este navegador não tem áudio web."); return; }
    stopOnce(); if(playing) stop();
    S.listen=listen||null; ctx.resume(); playing=true; nextStep=0; nextTime=ctx.currentTime+.06; queue=[];
    timer=setInterval(pump,25); pump(); requestAnimationFrame(frame); UI.transport();
  }
  function stop(){ playing=false; clearInterval(timer); queue=[]; cur=-1; S.listen=null; UI.transport(); UI.tick(-1,[]); }
  function stopOnce(){ clearTimeout(onceT); onceT=null; }
  function once(p,notes,done){ // toca uma vez (2 compassos) e avisa no fim
    if(!audio()) return; if(playing) stop(); stopOnce(); ctx.resume();
    var sd=stepDur(), t0=ctx.currentTime+.08;
    notes.forEach(function(n){ voice(p,n.row,t0+n.step*sd,sd*n.len); });
    onceT=setTimeout(function(){ onceT=null; if(done) done(); }, steps()*sd*1000+250);
  }
  return {play:play, stop:stop, once:once, stopOnce:stopOnce, audible:audible, lists:lists, get on(){ return playing; }, get listen(){ return S.listen; }};
})();

/* ================= Arquivos: salvar, abrir, WAV ================= */
var Files=(function(){
  var KEY="musicalia.saves";
  function pack(t){ return t.map(function(n){ return [n.row,n.step,n.len]; }); }
  function unpack(a,p){
    if(!Array.isArray(a)) return [];
    var rows=P[p].rows.length, out=[];
    a.slice(0,256).forEach(function(n){ if(!Array.isArray(n)) return; var r=n[0]|0, s=n[1]|0, l=n[2]|0;
      if(r>=0&&r<rows&&s>=0&&s<MAXSTEPS&&l>=1) out.push({row:r,step:s,len:Math.min(l,MAXSTEPS-s)}); });
    return out;
  }
  function trim(t,n){ return t.filter(function(x){ return x.step<n; }).map(function(x){ return {row:x.row,step:x.step,len:Math.min(x.len,n-x.step)}; }); }
  function list(){ try{ var v=JSON.parse(localStorage.getItem(KEY)||"[]"); return Array.isArray(v)?v:[]; }catch(e){ return []; } }
  function write(l){ try{ localStorage.setItem(KEY,JSON.stringify(l.slice(0,40))); return true; }catch(e){ toast("Sem espaço para salvar neste navegador."); return false; } }
  function song(name){ return {v:1, name:String(name||"Sem título").slice(0,32), bpm:S.bpm, bars:S.bars, inst:S.pst.slice(), tracks:S.tracks.map(pack), at:Date.now()}; }
  function read(d){ // valida qualquer coisa vinda de arquivo
    if(!d||!Array.isArray(d.tracks)) return null;
    var bars=BARS.indexOf(d.bars|0)>=0?d.bars|0:2;
    return {name:String(d.name||"Sem título").slice(0,32), bpm:Math.max(60,Math.min(140,Math.round(+d.bpm)||80)), bars:bars,
      inst:P.map(function(p,i){ var v=(d.inst||[])[i]|0; return v>=0&&v<p.sounds.length?v:0; }),
      tracks:P.map(function(_,i){ return trim(unpack(d.tracks[i],i),bars*16); })};
  }
  function save(name){ var l=list(), s=song(name); l=l.filter(function(x){ return x.name!==s.name; }); l.unshift(s); if(write(l)) toast("Salvo: "+s.name); }
  function remove(i){ var l=list(); l.splice(i,1); write(l); }
  function download(blob,name){ var a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function(){ URL.revokeObjectURL(a.href); },4000); }
  function slug(n){ return (n||"musicalia").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"").toLowerCase()||"musicalia"; }
  function exportJson(name){ download(new Blob([JSON.stringify(song(name))],{type:"application/json"}), slug(name)+".musicalia.json"); }
  function wav(name){
    var OAC=window.OfflineAudioContext||window.webkitOfflineAudioContext; if(!OAC){ toast("Este navegador não exporta áudio."); return; }
    var sd=stepDur(), loops=2, sr=44100, secs=steps()*sd*loops+1.6, off=new OAC(2,Math.ceil(secs*sr),sr), keep=[ctx,bus,noise];
    ctx=off; chain(off); // agenda tudo no contexto offline e volta para o normal na hora
    for(var l=0;l<loops;l++) for(var p=0;p<SEATS;p++){ if(!Seq.audible(p)) continue;
      S.tracks[p].forEach(function(n){ voice(p,n.row,.05+l*steps()*sd+n.step*sd,sd*n.len); }); }
    ctx=keep[0]; bus=keep[1]; noise=keep[2];
    toast("Gerando WAV…");
    off.startRendering().then(function(buf){ download(encode(buf), slug(name)+".wav"); toast("WAV baixado."); }, function(){ toast("Não consegui gerar o WAV."); });
  }
  function encode(buf){
    var ch=buf.numberOfChannels, len=buf.length, out=new DataView(new ArrayBuffer(44+len*ch*2)), o=0;
    function str(t){ for(var i=0;i<t.length;i++) out.setUint8(o++,t.charCodeAt(i)); }
    function u32(v){ out.setUint32(o,v,true); o+=4; } function u16(v){ out.setUint16(o,v,true); o+=2; }
    str("RIFF"); u32(36+len*ch*2); str("WAVE"); str("fmt "); u32(16); u16(1); u16(ch); u32(buf.sampleRate); u32(buf.sampleRate*ch*2); u16(ch*2); u16(16); str("data"); u32(len*ch*2);
    var data=[]; for(var c=0;c<ch;c++) data.push(buf.getChannelData(c));
    for(var i=0;i<len;i++) for(c=0;c<ch;c++){ var v=Math.max(-1,Math.min(1,data[c][i])); out.setInt16(o,v<0?v*0x8000:v*0x7fff,true); o+=2; }
    return new Blob([out],{type:"audio/wav"});
  }
  return {list:list, save:save, remove:remove, read:read, exportJson:exportJson, wav:wav, pack:pack, unpack:unpack, trim:trim};
})();

/* ================= Pattern: tamanho do loop ================= */
var Pattern={
  can:function(){ return S.mode==="solo"||S.mode==="jam"; },
  set:function(bars,dup){ // dup: dobra o loop copiando as notas
    if(BARS.indexOf(bars)<0||!Pattern.can()) return;
    if(S.mode==="jam"){ Net.send({t:"bars",v:bars,dup:!!dup}); return; }
    var old=steps();
    if(dup) S.tracks=S.tracks.map(function(t){ return t.concat(t.map(function(n){ return {row:n.row,step:n.step+old,len:n.len}; })); });
    S.bars=bars; S.tracks=S.tracks.map(function(t){ return Files.trim(t,steps()); });
    render(); Pattern.paint();
  },
  paint:function(){
    var ok=Pattern.can(); $("barsWrap").hidden=!ok; $("bars").value=String(S.bars);
    $("dupBtn").disabled=S.bars>=8; $("dupBtn").title=S.bars>=8?"Máximo de 8 compassos":"Dobrar o loop copiando as notas";
  }
};
$("bars").onchange=function(){ var v=+this.value, cut=v<S.bars&&S.tracks.some(function(t){ return t.some(function(n){ return n.step>=v*16; }); });
  if(cut&&!confirm("Diminuir para "+v+(v>1?" compassos":" compasso")+" apaga as notas que ficarem de fora. Continuar?")){ this.value=String(S.bars); return; }
  Pattern.set(v,false); };
$("dupBtn").onclick=function(){ if(S.bars<8){ Pattern.set(S.bars*2,true); toast("Loop dobrado para "+S.bars*2+" compassos."); } };

/* ================= Interface ================= */
var toastT;
function toast(msg){ var t=$("toast"); t.textContent=msg; t.hidden=false; clearTimeout(toastT); toastT=setTimeout(function(){ t.hidden=true; },2600); }
function now(){ return Date.now()+Net.offset; }
function curTurn(){ var g=S.game; return g&&g.phase==="run"&&g.lineup?g.lineup[g.turn]:null; }
function myTurn(){ var c=curTurn(); return !!c&&c.seat===S.me; }
function canEdit(i){
  if(i===undefined) i=S.view;
  var g=S.game, t=now();
  if(S.mode==="solo") return true;
  if(S.mode==="jam") return !!(S.edit&&S.edit[i]);
  if(S.mode==="attack") return i===S.me&&!!g&&g.phase==="run"&&t>=g.playAt&&t<g.endAt;
  if(S.mode==="phone") return i===MEL&&myTurn()&&t>=g.turnAt&&t<g.turnEnd;
  return false;
}
function name(p){
  if(S.mode==="solo") return p===S.me?"Você":"CPU · "+P[p].cpu;
  if(p===S.me) return "Você";
  var v=S.seats[p]; return v==="cpu"?"CPU · "+P[p].cpu:v==="free"?"Vazio":(S.names[p]||"Jogador");
}
function effTool(){ var t=S.tool; if(isDrum(S.view)&&(t==="cut"||t==="stretch")) return "write"; return t; }

var UI=(function(){
  var trks=[], lane=$("lane"), head=document.createElement("div"); head.className="head"; head.hidden=true;
  var touched=0;
  function hydrate(root){ [].forEach.call((root||document).querySelectorAll("[data-icon]"),function(el){ el.insertAdjacentHTML("afterbegin",ic(el.getAttribute("data-icon"))); el.removeAttribute("data-icon"); }); }
  function build(){
    hydrate();
    P.forEach(function(p,i){
      var b=document.createElement("button"); b.className="inst"; b.id="inst"+i; b.style.setProperty("--pc","var(--c"+i+")");
      b.innerHTML=ic(p.icon)+'<span><b>'+p.inst+'</b><small>'+p.sounds.length+' sons</small></span>';
      b.onclick=function(){ S.me=i; S.view=i; home(); preview(i,isDrum(i)?0:2,2); };
      $("insts").appendChild(b);
      var t=document.createElement("div"); t.className="trk"; t.style.setProperty("--pc","var(--c"+i+")");
      t.innerHTML='<button class="trk-main">'+ic(p.icon)+'<span class="trk-tx"><b>'+p.inst+'</b><small></small></span></button>'+
        '<span class="trk-ms"><button class="tb m" aria-label="Mutar '+p.inst+'" title="Mutar">M</button><button class="tb s" aria-label="Solo '+p.inst+'" title="Solo">S</button></span>';
      t.querySelector(".trk-main").onclick=function(){ S.view=i; render(); };
      t.querySelector(".m").onclick=function(){ S.mute[i]=!S.mute[i]; if(S.solo===i&&S.mute[i]) S.solo=-1; render(); };
      t.querySelector(".s").onclick=function(){ S.solo=S.solo===i?-1:i; render(); };
      $("tracks").appendChild(t); trks.push(t);
    });
    TOOLS.forEach(function(t){ var bt=document.createElement("button"); bt.id="tool_"+t[0]; bt.setAttribute("aria-label",t[1]); bt.title=t[1]; bt.innerHTML=ic(t[2])+'<span>'+t[1]+'</span>';
      bt.onclick=function(){ S.tool=t[0]; render(); }; $("tools").appendChild(bt); });
    $("opt").onchange=function(){ if(effTool()==="cut") S.cut=this.value; else S.len=+this.value; render(); };
    $("snd").onchange=function(){ var v=S.view; S.pst[v]=+this.value; preview(v,isDrum(v)?0:2,4); Net.inst(v); render(); };
    ["pointerdown","touchstart","wheel"].forEach(function(ev){ $("scroll").addEventListener(ev,function(){ touched=Date.now(); },{passive:true}); });
  }
  function home(){
    P.forEach(function(p,i){ $("inst"+i).setAttribute("aria-pressed",String(i===S.me)); });
    $("whoName").textContent=Prefs.name();
  }
  function transport(){
    var on=Seq.on&&!Seq.listen;
    $("playBtn").classList.toggle("on",on); $("playBtn").setAttribute("aria-label",on?"Parar":"Tocar");
    $("playBtn").innerHTML=ic(on?"stop":"play");
    if(!Seq.on) $("pos").textContent="1.1";
    if(S.mode==="phone") Game.phoneBar(true);
  }
  function tick(cur,L){
    if(cur<0){ head.hidden=true; return; }
    head.hidden=false; head.style.transform="translateX("+cur*cw()+"px)";
    $("pos").textContent=(1+(cur>>4))+"."+(1+((cur>>2)&3));
    var sc=$("scroll"), x=cur*cw();
    if(Prefs.follow&&Date.now()-touched>4000&&(x<sc.scrollLeft||x+cw()>sc.scrollLeft+sc.clientWidth)) sc.scrollLeft=Math.max(0,x-cw());
    L.forEach(function(l){ if(l[1].some(function(n){ return n.step===cur; })){ var el=trks[l[0]]; el.classList.add("hit"); setTimeout(function(){ el.classList.remove("hit"); },90); } });
  }
  function cw(){ return parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--cw"))||28; }
  function rh(v){ return isDrum(v)?40:30; }
  function render(){
    if(S.screen!=="studio") return;
    var v=S.view, p=P[v], rows=p.rows.length, ed=canEdit(v), tool=effTool(), phone=S.mode==="phone";
    // topo
    $("whereT").textContent=S.mode==="solo"?"Estúdio":(S.roomName||"Sala");
    $("whereS").textContent=S.mode==="solo"?"sozinho · a CPU toca o resto":MODE[S.mode].name+" · sala "+S.room;
    // pistas
    $("tracks").hidden=phone; $("tracks").parentNode.classList.toggle("one",phone);
    trks.forEach(function(t,i){
      var n=S.tracks[i].length, off=S.solo>=0?S.solo!==i:S.mute[i];
      t.classList.toggle("on",i===v); t.classList.toggle("off",off);
      t.querySelector("small").textContent=name(i)+" · "+n+(n===1?" nota":" notas");
      t.querySelector(".m").setAttribute("aria-pressed",String(!!S.mute[i])); t.querySelector(".s").setAttribute("aria-pressed",String(S.solo===i));
    });
    // cabeçalho do editor
    var roll=$("roll"); roll.style.setProperty("--pc","var(--c"+v+")"); roll.style.setProperty("--rows",rows); roll.style.setProperty("--rh",rh(v)+"px");
    $("editor").style.setProperty("--pc","var(--c"+v+")");
    $("edIc").innerHTML=ic(p.icon);
    $("edTitle").textContent=phone?"Melodia":p.inst;
    $("edSub").textContent=phone?"copie o que você ouviu":(v===S.me?"sua pista":"pista de "+name(v).replace("CPU · ","CPU "))+(ed?"":" · só leitura");
    var sel=$("snd"); $("sndWrap").hidden=phone;
    if(sel.dataset.v!==String(v)||sel.options.length!==p.sounds.length){ sel.innerHTML=p.sounds.map(function(s,i){ return '<option value="'+i+'">'+s+'</option>'; }).join(""); sel.dataset.v=v; }
    sel.value=S.pst[v]|0; sel.disabled=!ed&&S.mode!=="solo";
    // ferramentas
    $("toolbar").hidden=!ed;
    TOOLS.forEach(function(t){ var b=$("tool_"+t[0]); b.hidden=isDrum(v)&&(t[0]==="cut"||t[0]==="stretch"); b.setAttribute("aria-pressed",String(t[0]===tool)); });
    var opt=$("opt"), want=tool==="cut"?"cut":tool==="write"&&!isDrum(v)?"len":"";
    opt.hidden=!want;
    if(opt.dataset.k!==want){ opt.dataset.k=want; opt.innerHTML=want==="cut"?CUTS.map(function(c){ return '<option value="'+c[0]+'">'+c[1]+'</option>'; }).join(""):LENS.map(function(l){ return '<option value="'+l[0]+'">Nota de '+l[1]+'</option>'; }).join(""); }
    if(want) opt.value=want==="cut"?S.cut:String(S.len);
    lane.classList.remove("m-cut","m-stretch","m-move"); if(ed&&tool!=="write") lane.classList.add("m-"+tool);
    lane.classList.toggle("locked",!ed);
    var HINT={write:"Toque na grade para escrever. Toque numa nota para apagar.", cut:"Toque numa nota para cortar.",
      stretch:"Arraste uma nota para os lados para alongar ou encurtar. Role pela régua.", move:"Arraste uma nota para mudar o tempo ou a altura. Role pela régua."};
    $("edHint").textContent=ed?HINT[tool]:Game.lockHint();
    // régua do tamanho do loop
    var ru=$("ruler"); $("roll").style.setProperty("--steps",steps());
    if(ru.dataset.b!==String(S.bars)){ ru.dataset.b=S.bars; ru.innerHTML="";
      for(var b=0;b<S.bars*4;b++){ var sp=document.createElement("span"); sp.textContent=(1+(b>>2))+"."+(1+(b&3)); if(!(b&3)) sp.className="bar"; ru.appendChild(sp); } }
    Pattern.paint();
    // teclas e grade
    var k=$("keys"); k.innerHTML='<div class="sp0"></div>';
    for(var r=rows-1;r>=0;r--)(function(r){ var b=document.createElement("button"); b.textContent=p.rows[r]; if(!isDrum(v)&&p.rows[r].indexOf("Lá")===0) b.className="oct";
      b.setAttribute("aria-label","Ouvir "+p.rows[r]); b.onclick=function(){ preview(v,r,2); }; k.appendChild(b); })(r);
    lane.innerHTML=""; lane.appendChild(head);
    var w=cw(), h=rh(v);
    S.tracks[v].forEach(function(n){ var d=document.createElement("div"); d.className="note";
      d.style.left=n.step*w+"px"; d.style.top=(rows-1-n.row)*h+"px"; d.style.width=(n.len*w-2)+"px"; lane.appendChild(d); });
    Game.reqBar();
  }
  return {build:build, home:home, render:render, transport:transport, tick:tick, cw:cw, rh:rh, hydrate:hydrate};
})();
var render=UI.render;

/* ================= Editor do piano roll ================= */
var Editor=(function(){
  var lane=$("lane"), drag=null;
  function cell(e){ var v=S.view, r=lane.getBoundingClientRect(), rows=P[v].rows.length;
    return {step:Math.floor((e.clientX-r.left)/UI.cw()), row:rows-1-Math.floor((e.clientY-r.top)/UI.rh(v)), rows:rows}; }
  function at(tr,row,step){ var i=-1; tr.forEach(function(n,j){ if(row===n.row&&step>=n.step&&step<n.step+n.len) i=j; }); return i; }
  function nextStart(tr,n){ var nx=steps(); tr.forEach(function(o){ if(o!==n&&o.row===n.row&&o.step>n.step) nx=Math.min(nx,o.step); }); return nx; }
  function overlaps(tr,n,row,step,len){ return tr.some(function(o){ return o!==n&&o.row===row&&o.step<step+len&&step<o.step+o.len; }); }
  function chop(tr,i,step){
    var n=tr[i], out=[], k=parseInt(S.cut,10), gap=/p$/.test(S.cut);
    if(!k){ if(step<=n.step){ toast("Toque depois do início da nota."); return false; }
      out=[{row:n.row,step:n.step,len:step-n.step},{row:n.row,step:step,len:n.step+n.len-step}]; }
    else { k=Math.min(k,n.len); if(k<2){ toast("Nota curta demais para cortar."); return false; }
      var base=Math.floor(n.len/k), extra=n.len%k, pos=n.step;
      for(var j=0;j<k;j++){ var size=base+(j<extra?1:0); out.push({row:n.row,step:pos,len:gap&&size>1?Math.max(1,size>>1):size}); pos+=size; } }
    tr.splice.apply(tr,[i,1].concat(out)); return true;
  }
  function changed(){ render(); Net.track(S.view); }
  lane.addEventListener("pointerdown",function(e){
    var t=effTool(); if((t!=="stretch"&&t!=="move")||!canEdit()||e.button>0) return;
    var c=cell(e), tr=S.tracks[S.view], i=at(tr,c.row,c.step); if(i<0) return;
    e.preventDefault(); try{ lane.setPointerCapture(e.pointerId); }catch(x){}
    drag={n:tr[i],tool:t,off:c.step-tr[i].step,moved:false};
  });
  lane.addEventListener("pointermove",function(e){
    if(!drag) return; var n=drag.n, tr=S.tracks[S.view], c=cell(e), ch=false;
    if(drag.tool==="stretch"){ var len=Math.max(1,Math.min(c.step-n.step+1,nextStart(tr,n)-n.step,steps()-n.step)); if(len!==n.len){ n.len=len; ch=true; } }
    else { var row=Math.max(0,Math.min(c.rows-1,c.row)), step=Math.max(0,Math.min(steps()-n.len,c.step-drag.off));
      if((row!==n.row||step!==n.step)&&!overlaps(tr,n,row,step,n.len)){ if(row!==n.row) preview(S.view,row,Math.min(n.len,2)); n.row=row; n.step=step; ch=true; } }
    if(ch){ drag.moved=true; render(); }
  });
  function end(){ if(!drag) return; var d=drag; drag=null; if(d.moved){ if(d.tool==="stretch") preview(S.view,d.n.row,d.n.len); changed(); } }
  lane.addEventListener("pointerup",end); lane.addEventListener("pointercancel",end);
  lane.addEventListener("click",function(e){
    var t=effTool(); if(t==="stretch"||t==="move") return;
    var v=S.view, c=cell(e); if(c.step<0||c.step>=steps()||c.row<0||c.row>=c.rows) return;
    if(!canEdit()){ toast(Game.lockHint()); return; }
    var tr=S.tracks[v], i=at(tr,c.row,c.step);
    if(t==="cut"){ if(i<0){ toast("Toque numa nota para cortar."); return; } if(chop(tr,i,c.step)){ preview(v,c.row,1); changed(); } return; }
    if(i>=0) tr.splice(i,1);
    else { var len=isDrum(v)?1:S.len, nx=steps(); tr.forEach(function(n){ if(n.row===c.row&&n.step>c.step) nx=Math.min(nx,n.step); });
      len=Math.min(len,nx-c.step); tr.push({row:c.row,step:c.step,len:len}); preview(v,c.row,len); }
    changed();
  });
  var armed=0;
  $("clearBtn").onclick=function(){
    var b=this;
    if(Date.now()-armed<2500){ S.tracks[S.view]=[]; armed=0; b.classList.remove("warn"); b.lastChild.textContent="Limpar"; changed(); }
    else { armed=Date.now(); b.classList.add("warn"); b.lastChild.textContent="Toque de novo";
      setTimeout(function(){ if(armed&&Date.now()-armed>=2400){ armed=0; b.classList.remove("warn"); b.lastChild.textContent="Limpar"; } },2500); }
  };
  return {};
})();

/* ================= Rede (Worker da Cloudflare) ================= */
var Net=(function(){
  var ws=null, pingT=null, saveT={}, dirty={}, bpmT, bpmDirty=false, first=false, busy=false, tries=0, wanted=0;
  var api=/^https?:$/.test(location.protocol);
  var net={offset:0, api:api};
  function send(o){ if(ws&&ws.readyState===1) ws.send(JSON.stringify(o)); }
  function newCode(){ var A="ABCDEFGHJKLMNPQRSTUVWXYZ", c=""; for(var i=0;i<4;i++) c+=A[Math.floor(Math.random()*A.length)]; return c; }
  function setBusy(b){ busy=b; $("mkRoom").disabled=b||!api; $("joinRoom").disabled=b||!api;
    [].forEach.call(document.querySelectorAll("#rooms button"),function(x){ x.disabled=b||x.dataset.full==="1"; }); }
  function open(code,create){
    if(ws||!api) return;
    setBusy(true); wanted=S.me; audio();
    var sock; try{ sock=new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host+"/api/room/"+code+"/ws"); }
    catch(e){ setBusy(false); toast("Não consegui conectar à sala."); return; }
    ws=sock; first=true; var got=false, mode=$("rmode").value;
    sock.onopen=function(){
      send({t:"hello", id:uid, name:Prefs.name(), seat:S.me, create:!!create, mode:mode, perm:$("rperm").value, dur:+$("rdur").value,
        rname:$("rname").value.trim()||("Sala de "+Prefs.name()), pub:$("rpub").checked, groove:create&&mode==="jam"?GROOVE.map(Files.pack):undefined});
      pingT=setInterval(function(){ if(sock.readyState===1) sock.send("ping"); },25000);
    };
    sock.onmessage=function(ev){
      if(ev.data==="pong") return; var m; try{ m=JSON.parse(ev.data); }catch(e){ return; }
      if(m.t==="err"){ got=true;
        if(m.code==="taken"&&create&&tries<5){ tries++; ws=null; clearInterval(pingT); sock.close(); setBusy(false); open(newCode(),true); return; }
        toast(m.msg||"Não consegui entrar na sala."); }
      else if(m.t==="state"){ got=true; tries=0; state(m,code); }
    };
    sock.onclose=function(){
      clearInterval(pingT); if(ws!==sock) return; ws=null;
      if(S.screen==="studio"&&S.mode!=="solo"){ toast("A conexão com a sala caiu."); Screens.home(); }
      else { setBusy(false); if(!got) toast("Não consegui conectar à sala."); Lobby.refresh(); }
    };
  }
  function state(m,code){
    net.offset=(typeof m.now==="number"?m.now:Date.now())-Date.now();
    var join=S.screen!=="studio"||S.mode==="solo";
    if(join){ S.me=m.me|0; S.room=code; dirty={}; bpmDirty=false; Screens.online(m.mode);
      setBusy(false); if(S.me!==wanted&&m.mode!=="phone") toast(P[wanted].inst+" já tem dono. Você ficou com "+P[S.me].inst+"."); }
    S.me=m.me|0; S.host=!!m.host; S.game=m.game||null; S.bars=BARS.indexOf(m.bars|0)>=0?m.bars|0:2; S.roomName=typeof m.name==="string"?m.name.slice(0,24):"";
    S.perm=m.perm; S.edit=Array.isArray(m.edit)?m.edit:[]; S.asked=Array.isArray(m.asked)?m.asked:[]; S.reqs=Array.isArray(m.reqs)?m.reqs:[];
    S.granted=Array.isArray(m.granted)?m.granted:[];
    for(var i=0;i<SEATS;i++){
      var s=(m.seats||[])[i]||{k:"free"};
      S.seats[i]=s.k==="human"?"human":s.k==="cpu"?"cpu":"free"; S.names[i]=String(s.n||"").slice(0,16); S.hosts=S.hosts||[]; S.hosts[i]=!!s.h;
      if(S.mode!=="phone"&&!dirty[i]) S.tracks[i]=Files.trim(Files.unpack((m.tracks||[])[i],i),S.bars*16);
      var si=(m.inst||[])[i]|0; if((i!==S.me||first)&&si>=0&&si<P[i].sounds.length) S.pst[i]=si;
    }
    if(S.mode==="phone"){ S.pst[MEL]=2; S.src=m.game&&Array.isArray(m.game.src)?Files.unpack(m.game.src,MEL):null; }
    first=false;
    if(!bpmDirty&&typeof m.bpm==="number") Screens.bpm(m.bpm);
    Game.update(true); render();
  }
  net.open=open; net.newCode=newCode; net.busy=function(){ return busy; }; net.setBusy=setBusy; net.send=send;
  net.track=function(i){
    if(S.mode==="solo"||S.mode==="phone") return;
    dirty[i]=true; clearTimeout(saveT[i]);
    saveT[i]=setTimeout(function(){ send({t:"track",i:i,notes:Files.pack(S.tracks[i])}); dirty[i]=false; },250);
  };
  net.flush=function(){ for(var i in saveT){ if(dirty[i]){ clearTimeout(saveT[i]); send({t:"track",i:+i,notes:Files.pack(S.tracks[i])}); dirty[i]=false; } } };
  net.bpm=function(){ if(S.mode==="solo") return; bpmDirty=true; clearTimeout(bpmT); bpmT=setTimeout(function(){ send({t:"bpm",v:S.bpm}); setTimeout(function(){ bpmDirty=false; },800); },300); };
  net.inst=function(i){ if(S.mode!=="solo") send({t:"inst",i:i,v:S.pst[i]|0}); };
  net.leave=function(){ if(ws){ var s=ws; ws=null; net.flush(); try{ s.close(); }catch(e){} } setBusy(false); };
  return net;
})();

/* ================= Lobby público ================= */
var Lobby=(function(){
  function msg(t){ $("roomsMsg").textContent=t; $("roomsMsg").hidden=!t; }
  function refresh(){
    if(S.screen!=="home") return;
    if(!Net.api){ $("rooms").innerHTML=""; msg("O multiplayer funciona na versão publicada do site."); return; }
    fetch("/api/rooms",{cache:"no-store"}).then(function(r){ if(!r.ok) throw 0; return r.json(); }).then(function(list){
      var u=$("rooms"); u.innerHTML="";
      if(!Array.isArray(list)||!list.length){ msg("Nenhuma sala pública agora. Crie a primeira."); return; }
      msg("");
      list.forEach(function(r){
        if(!r||!/^[A-Z]{4}$/.test(r.code)) return;
        var n=Math.max(0,Math.min(SEATS,r.players|0)), mode=MODE[r.mode]?r.mode:"jam", full=n>=SEATS;
        var li=document.createElement("li"), tx=document.createElement("span"), b=document.createElement("b"), sm=document.createElement("small"), bt=document.createElement("button");
        tx.className="rt"; b.textContent=String(r.name||"Sala").slice(0,24);
        sm.innerHTML='<span class="tag'+(mode!=="jam"?" ta":"")+'">'+MODE[mode].name+'</span>'+(r.live?'<span class="tag live">em jogo</span>':"")+
          '<span class="pips">'+Array.apply(null,Array(SEATS)).map(function(_,i){ return '<i class="'+(i<n?"on":"")+'"></i>'; }).join("")+'</span>';
        bt.className="btn sm"; bt.textContent=full?"Cheia":"Entrar"; bt.dataset.full=full?"1":"0"; bt.disabled=Net.busy()||full;
        bt.onclick=function(){ Net.open(r.code,false); };
        tx.appendChild(b); tx.appendChild(sm); li.appendChild(tx); li.appendChild(bt); u.appendChild(li);
      });
    }).catch(function(){ msg("Não consegui carregar as salas. Tente atualizar."); });
  }
  return {refresh:refresh};
})();

/* ================= Modos de jogo: sala de espera, intro, relógio, telefone, resultado ================= */
var Game=(function(){
  var introFor=0, tl=null, resFor="", turnFor=0, sentFor=0, tickFor=0, lastKey="";
  function online(){ return S.screen==="studio"&&(S.mode==="attack"||S.mode==="phone"); }
  function lockHint(){
    var g=S.game, t=now();
    if(S.mode==="jam"){ if(S.perm==="ask") return S.asked&&S.asked.indexOf(S.view)>=0?"Pedido enviado. Aguardando resposta.":"Esta pista não é sua. Peça permissão para mexer.";
      return "Cada um edita a própria pista. Volte para a sua."; }
    if(S.mode==="attack"){ if(S.view!==S.me) return "No Time Attack cada um edita só a própria pista.";
      if(g&&g.phase==="run"&&t<g.playAt) return "Já vai começar."; return "O tempo acabou."; }
    if(S.mode==="phone") return myTurn()?"Prepare-se: sua vez já começa.":"Espere a sua vez.";
    return "";
  }
  function slot(seat){ return '<span style="--pc:var(--c'+seat+');display:contents">'+ic(S.mode==="phone"?"user":P[seat].icon)+'</span>'; }
  function waitPanel(){
    var g=S.game, M=MODE[S.mode];
    $("waitK").textContent=M.name; $("waitT").textContent=S.roomName||"Sala"; $("waitD").textContent=M.desc;
    $("waitCode").textContent=S.room;
    var list=$("waitList"), html="";
    for(var i=0;i<SEATS;i++){
      var hum=S.seats[i]==="human";
      html+=hum?'<li style="--pc:var(--c'+i+')">'+slot(i)+'<b></b><small>'+(S.mode==="phone"?"":P[i].inst)+'</small>'+(S.hosts[i]?'<span class="crown" title="Anfitrião">'+ic("crown")+'</span>':"")+'</li>'
        :'<li class="empty">'+ic("user")+'<b>Lugar livre</b></li>';
    }
    list.innerHTML=html;
    for(i=0;i<SEATS;i++) if(S.seats[i]==="human"){ list.children[i].querySelector("b").textContent=i===S.me?S.names[i]+" (você)":S.names[i]; }
    var d=$("waitDur");
    if(d.dataset.m!==S.mode){ d.dataset.m=S.mode; d.innerHTML=M.durs.map(function(s){ return '<option value="'+s+'">'+(S.mode==="phone"?s+" s por pessoa":s+" segundos")+'</option>'; }).join(""); }
    d.value=String(g.dur);
    $("hostRow").hidden=!S.host; $("guestMsg").hidden=S.host;
    var hostName=""; for(i=0;i<SEATS;i++) if(S.hosts[i]) hostName=S.names[i];
    $("guestMsg").textContent="Esperando "+(hostName||"o anfitrião")+" começar.";
  }
  function show(id,on){ var el=$(id); if(el.hidden===!on) return; el.hidden=!on; }
  /* intro dramática */
  function sfx(kind){ if(!ctx) return; var t=ctx.currentTime+.01;
    if(kind==="hit"){ kick(t,170,40,.12,.9,1,2.5); hiss(t,.5,"highpass",3000,.12); }
    else { var g=pl(t,.25,kind==="go"?.6:.18); osc("triangle",kind==="go"?1320:880,t,t+.7,g); } }
  function intro(g){
    introFor=g.introAt; var el=$("intro"), n=g.lineup.length, slotS=1.8, t=now();
    el.hidden=false;
    if(!Prefs.intro||!window.gsap){ el.innerHTML='<div class="count" id="iCount"></div><p class="skipnote">'+MODE[S.mode].name+'</p>'; tl=null; return; }
    var phone=S.mode==="phone";
    el.innerHTML=g.lineup.map(function(p,i){
      return '<section class="slide" style="--pc:var(--c'+(phone?i%5:p.seat)+')"><div class="band"></div><div class="stage">'+
        '<p class="who">'+(phone?(i+1)+"º na fila":"Jogador "+(i+1)+" de "+n)+'</p><p class="nick"></p>'+
        '<p class="what">'+(phone?ic("ear")+"<span>"+(i===0?"ouve a melodia original":"ouve só quem veio antes")+"</span>":ic(P[p.seat].icon)+"<span>"+P[p.seat].inst+"</span>")+'</p></div></section>';
    }).join("")+'<div class="count" id="iCount"></div><div class="go" id="iGo">'+(phone?"Silêncio!":"Valendo!")+'</div><p class="skipnote">'+MODE[S.mode].name+' · sala '+S.room+'</p>';
    var slides=el.querySelectorAll(".slide");
    g.lineup.forEach(function(p,i){ slides[i].querySelector(".nick").textContent=p.name; });
    var G=window.gsap; tl=G.timeline({paused:true});
    G.set(slides,{autoAlpha:0}); G.set(["#iCount","#iGo"],{autoAlpha:0});
    g.lineup.forEach(function(p,i){
      var s=slides[i], a=i*slotS;
      tl.set(s,{autoAlpha:1,xPercent:0},a)
        .fromTo(s.querySelector(".band"),{scaleX:0},{scaleX:1,duration:.4,ease:"power4.out"},a)
        .fromTo(s.querySelector(".who"),{y:16,autoAlpha:0},{y:0,autoAlpha:1,duration:.3},a+.2)
        .fromTo(s.querySelector(".nick"),{yPercent:70,autoAlpha:0},{yPercent:0,autoAlpha:1,duration:.55,ease:"expo.out"},a+.24)
        .fromTo(s.querySelector(".what"),{x:-24,autoAlpha:0},{x:0,autoAlpha:1,duration:.35},a+.46)
        .call(sfx,["hit"],a+.05)
        .to(s,{xPercent:-100,duration:.34,ease:"power3.in"},a+slotS-.34)
        .set(s,{autoAlpha:0},a+slotS);
    });
    var c0=n*slotS, cnt=$("iCount");
    [3,2,1].forEach(function(k,j){ var a=c0+j*.8;
      tl.call(function(){ cnt.textContent=k; },null,a).set(cnt,{autoAlpha:1},a)
        .fromTo(cnt,{scale:1.7,opacity:0},{scale:1,opacity:1,duration:.4,ease:"back.out(2)"},a).call(sfx,["beep"],a); });
    tl.set(cnt,{autoAlpha:0},c0+2.4).fromTo("#iGo",{scale:1.3,autoAlpha:0},{scale:1,autoAlpha:1,duration:.3,ease:"power4.out"},c0+2.4).call(sfx,["go"],c0+2.4);
    var el0=(t-g.introAt)/1000; if(el0>0) tl.seek(el0,true); tl.play();
  }
  function endIntro(){ if(tl){ tl.kill(); tl=null; } var el=$("intro"); if(!el.hidden){ el.hidden=true; el.innerHTML=""; } }
  /* resultado */
  function score(a,b){ if(!a.length&&!b.length) return 100; var A={}, hit=0; a.forEach(function(n){ A[n.row+":"+n.step]=1; });
    b.forEach(function(n){ if(A[n.row+":"+n.step]) hit++; }); return Math.round(hit*200/(a.length+b.length)); }
  function result(g){
    var phone=S.mode==="phone", list=$("resList"), items=[];
    $("resK").textContent=MODE[S.mode].name;
    if(phone){
      var orig=Files.unpack(g.original,MEL);
      $("resT").textContent="Como a melodia chegou"; $("resD").textContent="Cada um ouviu só a versão anterior. A nota mostra quanto ficou igual à original.";
      items.push({name:"Melodia original", sub:orig.length+" notas", notes:orig, seat:MEL});
      g.lineup.forEach(function(p,i){ var a=g.attempts[i]?Files.unpack(g.attempts[i],MEL):null;
        items.push({name:p.name, sub:a?a.length+" notas":"saiu ou não enviou", notes:a||[], seat:MEL, score:a?score(orig,a):null}); });
    } else {
      $("resT").textContent="Tempo!"; $("resD").textContent="Esta é a música que vocês fizeram em "+g.dur+" segundos.";
      g.lineup.forEach(function(p){ var t=S.tracks[p.seat]; items.push({name:p.name, sub:P[p.seat].inst+" · "+t.length+" notas", notes:t, seat:p.seat}); });
    }
    list.innerHTML="";
    items.forEach(function(it){
      var li=document.createElement("li"), sp=document.createElement("span"), b=document.createElement("b"), sm=document.createElement("small");
      li.style.setProperty("--pc","var(--c"+it.seat+")"); b.textContent=it.name; sm.textContent=it.sub; sp.appendChild(b); sp.appendChild(sm);
      li.insertAdjacentHTML("afterbegin",ic(phone?"ear":P[it.seat].icon)); li.appendChild(sp);
      if(it.score!=null){ var sc=document.createElement("span"); sc.className="score"; sc.style.flex="none"; sc.textContent=it.score+"%"; li.appendChild(sc); }
      if(phone){ var pb=document.createElement("button"); pb.className="icon-btn"; pb.setAttribute("aria-label","Ouvir "+it.name); pb.innerHTML=ic("play");
        pb.onclick=function(){ mark(li); Seq.once(MEL,it.notes,function(){ mark(null); }); }; li.appendChild(pb); }
      it.li=li; list.appendChild(li);
    });
    function mark(li){ [].forEach.call(list.children,function(x){ x.classList.toggle("playing",x===li); }); }
    $("resPlay").onclick=function(){
      if(!phone){ Seq.on?Seq.stop():Seq.play(); return; }
      var i=0; (function next(){ if(i>=items.length){ mark(null); return; } mark(items[i].li); Seq.once(MEL,items[i].notes,next); i++; })();
    };
    $("resAgain").hidden=!S.host; $("resSave").onclick=function(){ if(phone){ S.tracks=empty(); S.tracks[MEL]=items[items.length-1].notes; } Dialogs.files(); };
    show("result",true);
  }
  /* telefone sem fio */
  function phoneBar(force){
    var bar=$("phoneBar"), g=S.game;
    if(S.mode!=="phone"||!g||g.phase!=="run"){ bar.hidden=true; return; }
    var cur=curTurn(), t=now(), mine=myTurn(), key=[g.turn,mine,t<g.turnAt,Seq.listen,Seq.on].join();
    if(!force&&key===lastKey&&!bar.hidden) return; lastKey=key;
    var steps='<div class="steps">'+g.lineup.map(function(p,i){ return '<span class="'+(i===g.turn?"now":i<g.turn?"done":"")+'">'+(i+1)+'. </span>'; }).join("")+'</div>';
    bar.hidden=false; bar.classList.toggle("mine",mine);
    if(mine){
      bar.innerHTML='<div class="pt"><b>'+(t<g.turnAt?"Prepare-se: é a sua vez":"Sua vez: ouça e copie")+'</b><small>Só você está ouvindo. Escreva a melodia na grade e envie.</small></div>'+
        '<button class="btn" id="phListen">'+ic(Seq.listen==="src"?"stop":"ear")+(Seq.listen==="src"?"Parar":"Ouvir melodia")+'</button>'+
        '<button class="btn primary" id="phSend">'+ic("send")+'Enviar</button>'+steps;
      $("phListen").onclick=function(){ if(Seq.listen==="src") Seq.stop(); else Seq.play("src"); };
      $("phSend").onclick=function(){ submit(); };
    } else {
      var played=g.lineup.slice(0,g.turn).some(function(p){ return p.seat===S.me; });
      bar.innerHTML='<div class="pt"><b>Vez de <span id="phWho"></span> ('+(g.turn+1)+' de '+g.lineup.length+')</b><small>'+(played?"Você já jogou. Agora é segredo até o fim.":"Só quem está na vez escuta. Fique esperto: a sua vez vem aí.")+'</small></div>'+steps;
      $("phWho").textContent=cur?cur.name:"";
    }
    var sp=bar.querySelectorAll(".steps span"); g.lineup.forEach(function(p,i){ sp[i].appendChild(document.createTextNode(p.name)); });
  }
  function submit(){ var g=S.game; if(!g||sentFor===g.turnAt) return; sentFor=g.turnAt; if(Seq.on) Seq.stop();
    Net.send({t:"submit",notes:Files.pack(S.tracks[MEL])}); toast("Enviado! Agora é com o próximo."); }
  /* pedidos de permissão (jam) */
  function reqBar(){
    var bar=$("reqBar"), html="";
    if(S.mode!=="jam"||S.perm!=="ask"){ bar.hidden=true; return; }
    (S.reqs||[]).forEach(function(r){ html+='<div class="pt" data-k="'+r.k+'"><b></b><small>quer mexer na pista de '+P[r.i].inst+'</small></div>'+
      '<button class="btn sm" data-a="0" data-k="'+r.k+'">Recusar</button><button class="btn primary sm" data-a="1" data-k="'+r.k+'">Permitir</button>'; });
    var v=S.view, g=(S.granted||[])[v]||[];
    if(!canEdit(v)) html+='<div class="pt"><b>Pista de '+P[v].inst+'</b><small>'+(S.asked.indexOf(v)>=0?"Pedido enviado. Aguardando resposta.":"Peça para mexer nesta pista.")+'</small></div>'+
      (S.asked.indexOf(v)>=0?"":'<button class="btn primary sm" id="askBtn">Pedir para editar</button>');
    else if(g.length&&(v===S.me||(S.seats[v]!=="human"&&S.host))) html+='<div class="pt"><b>Também editam: <span id="grNames"></span></b><small>Você pode tirar a permissão quando quiser.</small></div><button class="btn sm" id="revBtn">Revogar</button>';
    bar.hidden=!html; bar.classList.toggle("mine",(S.reqs||[]).length>0); bar.innerHTML=html;
    (S.reqs||[]).forEach(function(r){ bar.querySelector('.pt[data-k="'+r.k+'"] b').textContent=r.name; });
    [].forEach.call(bar.querySelectorAll("button[data-k]"),function(b){ b.onclick=function(){ Net.send({t:"answer",k:b.dataset.k,ok:b.dataset.a==="1"}); }; });
    if($("askBtn")) $("askBtn").onclick=function(){ Net.send({t:"ask",i:v}); };
    if($("grNames")) $("grNames").textContent=g.join(", ");
    if($("revBtn")) $("revBtn").onclick=function(){ Net.send({t:"revoke",i:v}); };
  }
  /* relógio e transições (roda várias vezes por segundo) */
  var editKey="";
  function update(fromState){
    if(!online()){ show("wait",false); show("result",false); endIntro(); $("taBar").hidden=true; phoneBar(); return; }
    var g=S.game, t=now(); if(!g) return;
    if(g.phase==="wait"){ endIntro(); show("result",false); resFor=""; waitPanel(); show("wait",true); $("taBar").hidden=true; phoneBar(); return; }
    show("wait",false);
    if(g.phase==="run"&&t<g.playAt){ if(introFor!==g.introAt) intro(g); if(!tl&&$("iCount")) $("iCount").textContent=Math.ceil((g.playAt-t)/1000); }
    else endIntro();
    var bar=$("taBar"), left=0, total=1, label="restante";
    if(S.mode==="attack"){
      if(g.phase==="run"&&t<g.endAt){ left=g.endAt-Math.max(t,g.playAt); total=g.dur*1000; bar.hidden=false; }
      else bar.hidden=true;
      if(g.phase==="run"&&t>=g.endAt&&resFor!=="a"+g.endAt){ resFor="a"+g.endAt; Net.flush(); if(Seq.on) Seq.stop(); result(g); }
    } else {
      if(g.phase==="run"){
        bar.hidden=false;
        if(t<g.turnAt){ left=g.turnAt-t; total=2500; label="próxima vez"; } else { left=g.turnEnd-t; total=g.dur*1000; label=myTurn()?"sua vez":"vez de "+(curTurn()||{}).name; }
        if(myTurn()&&turnFor!==g.turnAt){ turnFor=g.turnAt; S.tracks[MEL]=[]; S.view=MEL; render(); toast("Sua vez!"); }
        if(myTurn()&&t>=g.turnEnd) submit();
        if(t>=g.turnEnd+1500&&tickFor!==g.turnAt){ tickFor=g.turnAt; Net.send({t:"tick"}); }
        if(!myTurn()&&Seq.listen==="src") Seq.stop();
      } else bar.hidden=true;
      if(g.phase==="end"&&resFor!=="p"+g.introAt){ resFor="p"+g.introAt; if(Seq.on) Seq.stop(); bar.hidden=true; result(g); }
      phoneBar(fromState);
    }
    if(!bar.hidden){ $("taClock").textContent=fmt(left); $("taLabel").textContent=label; $("taFill").style.transform="scaleX("+Math.max(0,Math.min(1,left/total))+")";
      bar.classList.toggle("hurry",left<10000&&label!=="próxima vez"); }
    var k=String(canEdit()); if(k!==editKey){ editKey=k; render(); }
  }
  setInterval(function(){ if(S.screen==="studio") update(false); },200);
  $("startBtn").onclick=function(){ Net.send({t:"start"}); };
  $("waitDur").onchange=function(){ Net.send({t:"dur",v:+this.value}); };
  $("resAgain").onclick=function(){ Net.send({t:"reset"}); };
  $("copyLink").onclick=function(){ var url=location.origin+"/#"+S.room;
    (navigator.clipboard?navigator.clipboard.writeText(url):Promise.reject()).then(function(){ toast("Link copiado."); },function(){ toast(url); }); };
  return {update:update, lockHint:lockHint, phoneBar:phoneBar, reqBar:reqBar, reset:function(){ introFor=0; resFor=""; turnFor=0; sentFor=0; tickFor=0; endIntro(); }};
})();

/* ================= Telas ================= */
var Screens=(function(){
  function stopAll(){ if(Seq.on) Seq.stop(); Seq.stopOnce(); }
  function bpm(v){ S.bpm=Math.max(60,Math.min(140,Math.round(v)||80)); $("bpm").value=S.bpm; $("bpmOut").textContent=S.bpm; }
  function studio(){ S.screen="studio"; $("home").hidden=true; $("studio").hidden=false; $("scroll").scrollLeft=0; window.scrollTo(0,0); UI.transport(); render(); }
  function solo(song){
    stopAll(); Net.leave(); Game.reset(); S.mode="solo"; S.game=null; S.solo=-1; S.mute=[false,false,false,false,false]; S.view=S.me;
    if(song){ S.tracks=song.tracks; S.pst=song.inst; bpm(song.bpm); S.songName=song.name; S.bars=song.bars; }
    else { S.bars=2; S.tracks=GROOVE.map(clone); S.tracks[S.me]=[]; S.pst=[0,0,0,0,0]; bpm(80); S.songName=""; }
    audio(); studio(); Game.update(true);
  }
  function online(mode){
    stopAll(); Game.reset(); S.mode=MODE[mode]?mode:"jam"; S.tracks=empty(); S.bars=2; S.pst=[0,0,0,0,0]; S.solo=-1; S.mute=[false,false,false,false,false];
    S.view=S.mode==="phone"?MEL:S.me; S.songName=""; studio();
  }
  function home(){ stopAll(); Net.leave(); Game.reset(); S.screen="home"; S.mode="solo"; S.game=null; $("studio").hidden=true; $("home").hidden=false;
    ["wait","result"].forEach(function(id){ $(id).hidden=true; }); $("taBar").hidden=true; UI.home(); Lobby.refresh(); }
  return {solo:solo, online:online, home:home, bpm:bpm};
})();

/* ================= Diálogos: arquivo e configurações ================= */
var Dialogs=(function(){
  function modal(d){ if(d.showModal) d.showModal(); else d.setAttribute("open",""); }
  function close(d){ if(d.close) d.close(); else d.removeAttribute("open"); }
  function fill(){
    var l=Files.list(), u=$("slist"); u.innerHTML=""; $("slistMsg").hidden=l.length>0;
    l.forEach(function(s,i){
      var li=document.createElement("li"), sp=document.createElement("span"), b=document.createElement("b"), sm=document.createElement("small");
      b.textContent=s.name; sm.textContent=new Date(s.at||Date.now()).toLocaleString("pt-BR",{dateStyle:"short",timeStyle:"short"})+" · "+s.bpm+" BPM";
      sp.appendChild(b); sp.appendChild(sm); li.appendChild(sp);
      var o=document.createElement("button"); o.className="btn sm"; o.textContent="Abrir";
      o.onclick=function(){ var d=Files.read(s); if(!d) return; close($("files")); Screens.solo(d); toast("Aberta: "+d.name); };
      var x=document.createElement("button"); x.className="icon-btn"; x.setAttribute("aria-label","Apagar "+s.name); x.innerHTML=ic("trash");
      x.onclick=function(){ if(confirm("Apagar \""+s.name+"\"?")){ Files.remove(i); fill(); } };
      li.appendChild(o); li.appendChild(x); u.appendChild(li);
    });
  }
  function files(){
    var inStudio=S.screen==="studio";
    $("saveRow").hidden=!inStudio; $("wavDo").hidden=!inStudio; $("jsonOut").hidden=!inStudio;
    $("saveName").value=S.songName||(S.mode==="solo"?"":S.roomName||"");
    fill(); modal($("files"));
  }
  $("fileBtn").onclick=files; $("goSaves").onclick=files; $("filesX").onclick=function(){ close($("files")); };
  $("saveDo").onclick=function(){ var n=$("saveName").value.trim()||"Sem título"; S.songName=n; Files.save(n); fill(); };
  $("wavDo").onclick=function(){ Files.wav($("saveName").value.trim()||S.roomName||"musicalia"); };
  $("jsonOut").onclick=function(){ Files.exportJson($("saveName").value.trim()||"Sem título"); };
  $("jsonIn").onclick=function(){ $("jsonFile").click(); };
  $("jsonFile").onchange=function(){ var f=this.files&&this.files[0]; this.value=""; if(!f) return;
    if(f.size>500000){ toast("Arquivo grande demais."); return; }
    f.text().then(function(t){ var d=Files.read(JSON.parse(t)); if(!d) throw 0; close($("files")); Screens.solo(d); toast("Aberta: "+d.name); }).catch(function(){ toast("Esse arquivo não é uma música do Musicalia."); }); };
  function settings(){ $("nick").value=Prefs.nick; $("vol").value=Prefs.vol; $("volOut").textContent=Prefs.vol+"%"; $("optIntro").checked=Prefs.intro; $("optFollow").checked=Prefs.follow; modal($("settings")); }
  function apply(){ Prefs.nick=$("nick").value.trim().slice(0,16); Prefs.vol=+$("vol").value; Prefs.intro=$("optIntro").checked; Prefs.follow=$("optFollow").checked; Prefs.save(); setVolume(); UI.home(); }
  $("vol").oninput=function(){ $("volOut").textContent=this.value+"%"; Prefs.vol=+this.value; setVolume(); };
  $("setBtn").onclick=settings; $("whoEdit").onclick=settings;
  $("setOk").onclick=function(){ apply(); close($("settings")); }; $("setX").onclick=function(){ apply(); close($("settings")); };
  $("settings").addEventListener("close",apply);
  return {files:files, settings:settings};
})();

/* ================= Início ================= */
function modeForm(){
  var m=$("rmode").value, M=MODE[m];
  $("modeDesc").textContent=M.desc; $("permWrap").hidden=m!=="jam";
  var d=$("rdur"); d.hidden=!M.durs;
  if(M.durs){ d.innerHTML=M.durs.map(function(s){ return '<option value="'+s+'">'+(m==="phone"?s+" s por pessoa":s+" segundos")+'</option>'; }).join(""); d.value=String(M.def); }
  $("rname").classList.toggle("full",!M.durs);
}
$("rmode").onchange=modeForm;
$("goSolo").onclick=function(){ Screens.solo(); };
$("mkRoom").onclick=function(){ if(!Prefs.nick){ toast("Escolha um nome antes."); Dialogs.settings(); return; } Net.open(Net.newCode(),true); };
$("joinRoom").onclick=function(){ var c=$("code").value; if(c.length!==4){ toast("O código da sala tem 4 letras."); return; }
  if(!Prefs.nick){ toast("Escolha um nome antes."); Dialogs.settings(); return; } Net.open(c,false); };
$("code").oninput=function(){ this.value=this.value.toUpperCase().replace(/[^A-Z]/g,""); };
$("refreshRooms").onclick=Lobby.refresh;
setInterval(function(){ if(!document.hidden) Lobby.refresh(); },5000);
$("backBtn").onclick=Screens.home; $("waitLeave").onclick=Screens.home; $("resLeave").onclick=Screens.home;
$("playBtn").onclick=function(){ Seq.on&&!Seq.listen?Seq.stop():Seq.play(); };
$("bpm").oninput=function(){ Screens.bpm(+this.value); Net.bpm(); };
$("bpmDown").onclick=function(){ Screens.bpm(S.bpm-1); Net.bpm(); };
$("bpmUp").onclick=function(){ Screens.bpm(S.bpm+1); Net.bpm(); };
document.addEventListener("keydown",function(e){
  if(S.screen!=="studio"||e.target.closest("input,select,textarea,dialog")) return;
  if(e.code==="Space"){ e.preventDefault(); $("playBtn").click(); }
});

UI.build(); modeForm(); UI.home(); Lobby.refresh();
window.Musicalia={state:S, prefs:Prefs}; // para depuração no console
var h=location.hash.match(/^#([A-Z]{4})$/i); if(h){ $("code").value=h[1].toUpperCase(); toast("Toque em Entrar com código para entrar na sala "+h[1].toUpperCase()+"."); }
})();
