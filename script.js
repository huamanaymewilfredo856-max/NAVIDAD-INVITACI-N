const cover=document.getElementById("cover");
const leaves=[...document.querySelectorAll(".leaf")];
const statusText=document.getElementById("status");
const replay=document.getElementById("replay");
const musicButton=document.getElementById("music");
let timers=[],musicOn=false,audioCtx=null,musicTimer=null;
function later(fn,ms){timers.push(setTimeout(fn,ms))}
function startStory(){
 timers.forEach(clearTimeout);timers=[];
 cover.classList.remove("open");leaves.forEach(x=>x.classList.remove("turned"));
 document.getElementById("book").classList.remove("opened");
 statusText.textContent="El libro está cerrado… la magia está por comenzar.";
 later(()=>{cover.classList.add("open");document.getElementById("book").classList.add("opened");statusText.textContent="Página 1 · La magia de la Navidad";},2200);
 later(()=>{leaves[0].classList.add("turned");statusText.textContent="Página 2 · ¡Llegó la Navidad!";},5900);
 later(()=>{leaves[1].classList.add("turned");statusText.textContent="Página 3 · Una noche para compartir";},9000);
 later(()=>{leaves[2].classList.add("turned");statusText.textContent="¡Feliz Navidad! Te esperamos.";},12100);
}
startStory();replay.addEventListener("click",startStory);

// Melodía ambiental original y opcional; se activa únicamente al pulsar el botón.
musicButton.addEventListener("click",async()=>{
 if(!musicOn){
  const AC=window.AudioContext||window.webkitAudioContext;
  if(!AC){musicButton.textContent="Audio no disponible";return}
  audioCtx=audioCtx||new AC();await audioCtx.resume();
  const notes=[392,493.88,587.33,493.88,440,523.25,659.25,523.25];let i=0;
  musicTimer=setInterval(()=>{
   const osc=audioCtx.createOscillator(),gain=audioCtx.createGain();
   osc.type="sine";osc.frequency.value=notes[i++%notes.length];
   gain.gain.setValueAtTime(.0001,audioCtx.currentTime);
   gain.gain.exponentialRampToValueAtTime(.025,audioCtx.currentTime+.12);
   gain.gain.exponentialRampToValueAtTime(.0001,audioCtx.currentTime+1.05);
   osc.connect(gain);gain.connect(audioCtx.destination);osc.start();osc.stop(audioCtx.currentTime+1.1);
  },620);
  musicOn=true;musicButton.textContent="♫ SILENCIAR MÚSICA";musicButton.setAttribute("aria-pressed","true");
 }else{
  clearInterval(musicTimer);musicOn=false;if(audioCtx)await audioCtx.suspend();
  musicButton.textContent="♫ ACTIVAR MÚSICA";musicButton.setAttribute("aria-pressed","false");
 }
});

// Nieve en movimiento y pequeñas chispas doradas al mover o tocar.
const canvas=document.getElementById("effects"),ctx=canvas.getContext("2d");
let W=0,H=0,flakes=[],sparks=[];
function resize(){const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;canvas.width=W*d;canvas.height=H*d;canvas.style.width=W+"px";canvas.style.height=H+"px";ctx.setTransform(d,0,0,d,0,0)}
addEventListener("resize",resize);resize();
for(let i=0;i<95;i++)flakes.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:1+Math.random()*2.5,v:.35+Math.random()*1.15,dr:-.3+Math.random()*.6});
function burst(x,y,n=7){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,s=.5+Math.random()*2.5;sparks.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-.4,life:35+Math.random()*22,max:57,r:1+Math.random()*2})}}
addEventListener("pointermove",e=>burst(e.clientX,e.clientY,2));
addEventListener("pointerdown",e=>burst(e.clientX,e.clientY,18));
function draw(){
 ctx.clearRect(0,0,W,H);
 for(const f of flakes){f.y+=f.v;f.x+=f.dr+Math.sin(f.y/38)*.22;if(f.y>H+5){f.y=-5;f.x=Math.random()*W}if(f.x<-5)f.x=W+5;if(f.x>W+5)f.x=-5;ctx.beginPath();ctx.fillStyle="rgba(255,255,255,.78)";ctx.arc(f.x,f.y,f.r,0,Math.PI*2);ctx.fill()}
 sparks=sparks.filter(p=>p.life>0);
 for(const p of sparks){p.x+=p.vx;p.y+=p.vy;p.vy+=.014;p.life--;ctx.save();ctx.globalAlpha=Math.max(0,p.life/p.max);ctx.fillStyle="#ffe7a3";ctx.shadowColor="#ffd66e";ctx.shadowBlur=12;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();ctx.restore()}
 requestAnimationFrame(draw)
}
draw();
