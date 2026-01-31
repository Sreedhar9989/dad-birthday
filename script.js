const text={
  s2:"Dear Dad, thank you for your love, guidance, and support. You are our strength and joy, and we are so grateful for you.",
  s3:"To my love, 20 years with you have been a beautiful journey of trust, care, and togetherness.",
  points:[
    "Dad, I know you hide your pain so I can smile.",
    "You carried me forward when life felt heavy.",
    "You gave up dreams so mine could live.",
    "Your tired hands built my world.",
    "Your silent love protects me every day."
  ],
  final:"If love had a face, it would be your tired smile that still chose me every single day. I love you always."
};

const speed=750;
function type(el,text,cb){
  el.textContent="";
  let i=0;let w=text.split(" ");
  let t=setInterval(()=>{
    el.textContent+=w[i++]+" ";
    if(i>=w.length){clearInterval(t);cb&&cb();}
  },speed);
}

/* STAGE CONTROL */
const stages=[1,2,3,4,5];
function show(n){
  stages.forEach(i=>{
    document.getElementById("stage"+i)?.classList.add("hidden");
  });
  document.body.className="stage"+n;
  document.getElementById("stage"+n).classList.remove("hidden");
}

/* Candle lighting */
document.getElementById("lightBtn").onclick=()=>{
  document.querySelectorAll(".flame").forEach((f,i)=>{
    setTimeout(()=>f.classList.add("lit"),i*300);
  });
  setTimeout(()=>document.getElementById("next1").classList.remove("hidden"),1200);
};

document.getElementById("next1").onclick=()=>{show(2);type(t2,text.s2);}
document.getElementById("next2").onclick=()=>{show(3);type(t3,text.s3);}
document.getElementById("next3").onclick=()=>show(4);

/* Stage 4 */
let pi=0;
reveal.onclick=()=>{
  if(pi<text.points.length){
    let d=document.createElement("p");
    points.appendChild(d);
    type(d,text.points[pi++]);
    if(pi===text.points.length)reveal.textContent="Final ➜";
  }else show(5);
};

/* Stage 5 */
const t5=document.getElementById("t5");
show(1);
setTimeout(()=>{},0);
document.getElementById("stage5").addEventListener("show",()=>{
  t5.textContent=text.final;
});

/* Save */
save.onclick=()=>{
  const blob=new Blob([Object.values(text).join("\n\n")]);
  const a=document.createElement("a");
  a.href=URL.createObjectURL(blob);
  a.download="HappyBirthdayDad.txt";
  a.click();
};

/* WhatsApp Share */
const pageURL=encodeURIComponent(window.location.href);
const msg=encodeURIComponent("🎂 Happy Birthday Dad 💖\nA small page full of love:\n");
document.getElementById("whatsapp").href=
  `https://wa.me/?text=${msg}${pageURL}`;
