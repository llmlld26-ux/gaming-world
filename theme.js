(function(){
const logo='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#ffc83d"/><path d="M13 16h22a9 9 0 0 1 9 9v4a6 6 0 0 1-10.500 4L30 30H18l-3.500 3A6 6 0 0 1 4 29v-4a9 9 0 0 1 9-9z" fill="#17143a"/><path d="M14 20h3v3h3v3h-3v3h-3v-3h-3v-3h3z" fill="#fff"/><circle cx="32" cy="21.500" r="2.500" fill="#ff5d73"/><circle cx="36.500" cy="26" r="2.500" fill="#4de1c1"/></svg>';
const url="data:image/svg+xml,"+encodeURIComponent(logo);
const add=(tag,o)=>document.head.append(Object.assign(document.createElement(tag),o));
add("link",{rel:"icon",href:url});
add("link",{rel:"stylesheet",href:"https://fonts.googleapis.com/css2?family=Lalezar&family=Tajawal:wght@400;700&display=swap"});
add("style",{textContent:`
html{scroll-behavior:smooth}
body{background:#17143a;color:#f4f2ff;font-family:Tajawal,Arial,sans-serif;font-size:17px}
h1,h2,h3{font-family:Lalezar,Tajawal,sans-serif;font-weight:400}
.navbar{background:#100e2b!important;border-bottom:3px solid #ffc83d;box-shadow:none;padding-top:10px;padding-bottom:10px}
.navbar h2{display:flex;align-items:center;gap:12px;margin:0;font-size:30px;color:#fff!important}
.navbar h2 img{width:44px;height:44px}
.nav-links a{font-size:16px;font-weight:700;color:#f4f2ff}
.nav-links a:hover{color:#ffc83d}
.hero{background:#2a2370!important;padding:72px 20px}
.hero h1{font-size:clamp(36px,6vw,68px);line-height:1.2;margin:0 0 12px}
.hero p{font-size:20px;color:#d5d0ff}
.hero button,.game-card button,.filters button,.nav-links button{background:#ffc83d!important;color:#17143a!important;border:0;border-radius:8px;padding:10px 20px;font:700 15px Tajawal,Arial,sans-serif;cursor:pointer}
.filters button:not(.on){background:#2a2370!important;color:#f4f2ff!important}
.filters input{background:#100e2b;color:#fff;border:2px solid #4a42a0;border-radius:8px;padding:10px 14px;font-size:15px}
#gamesTitle{font-size:40px;margin-top:40px}
.games{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:24px;max-width:1100px;margin:auto;padding:24px 20px}
.game-card{width:auto!important;background:#211c55!important;border:2px solid #3b3488;border-radius:16px;padding:12px;transition:transform .15s,border-color .15s}
.game-card:hover{transform:translateY(-4px);border-color:#ffc83d}
.game-card img{width:100%;height:auto;border-radius:10px}
.game-card h3{font-size:25px;margin:10px 0 4px}
.game-card p{color:#c9c4f5;margin:0 0 12px}
.best{display:block;margin-top:8px;color:#ffc83d}
footer{background:#100e2b}
:focus-visible{outline:3px solid #4de1c1;outline-offset:2px}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.game-card{transition:none}}
`});
const t=document.querySelector(".navbar h2");
if(t){const i=new Image();i.src=url;i.alt="";t.prepend(i);}
})();
(function(){
const css=document.createElement("style");
css.textContent=`
body.playing .hero,body.playing #gamesTitle,body.playing .filters{display:none!important}
.play{display:grid;grid-template-columns:minmax(0,1fr) 250px;gap:16px;padding:16px;text-align:center}
.side{display:grid;grid-template-columns:1fr 1fr;gap:8px;align-content:start;max-height:84vh;overflow:auto}
.side button{background:none;border:0;padding:0;color:#f4f2ff;cursor:pointer;font:700 13px Tajawal,Arial}
.side img{width:100%;border-radius:10px;display:block}
.stage{position:relative;height:74vh;overflow:hidden;border-radius:14px;background:#faf8ef}
#extBox .stage iframe{position:absolute;left:0;top:0;margin:0;max-width:none;transform-origin:top left}
.load{position:absolute;inset:0;display:grid;place-items:center;background:#211c55;color:#fff;font-size:20px}
.full{background:#ffc83d;color:#17143a;border:0;border-radius:8px;padding:9px 18px;font-weight:700;margin:8px;cursor:pointer}
.stage:fullscreen{height:100%;border-radius:0}
.main:fullscreen{background:#17143a;overflow:auto}
@media(max-width:800px){.play{grid-template-columns:1fr}.side{grid-template-columns:repeat(3,1fr)}}`;
document.head.append(css);
const boxes=["extBox","snakeGame","numberGame"].map(id=>document.getElementById(id)).filter(Boolean);
boxes.forEach(box=>{
 const play=document.createElement("div"),main=document.createElement("div"),side=document.createElement("div");
 play.className="play";main.className="main";side.className="side";
 main.append(...box.childNodes);play.append(main,side);box.append(play);
 const frame=main.querySelector("iframe");let target=main,load,fit=()=>{};
 if(frame){
  target=document.createElement("div");target.className="stage";frame.before(target);
  load=document.createElement("div");load.className="load";load.textContent="🎮 Loading…";
  target.append(frame,load);
  fit=()=>{
   const W=target.clientWidth,H=target.clientHeight;if(!W||!H)return;
   let h=(frame.getAttribute("src")||"").includes("tetris")?740:560;
   try{const kids=[...frame.contentDocument.body.children].filter(c=>c.tagName!=="SCRIPT");
    const b=Math.max(...kids.map(c=>c.getBoundingClientRect().bottom));if(b>100&&b<900)h=b+12;}catch(e){}
   const k=Math.min(W/460,H/h);
   frame.style.width=W/k+"px";frame.style.height=H/k+"px";frame.style.transform="scale("+k+")";
  };
  frame.addEventListener("load",()=>{fit();load.style.display="none";frame.focus();});
 }
 const full=document.createElement("button");full.className="full";full.textContent="⛶ Full screen";main.append(full);
 full.onclick=()=>{full.blur();target.requestFullscreen();if(frame)frame.focus();};
 document.addEventListener("fullscreenchange",()=>setTimeout(fit,100));
 addEventListener("resize",fit);
 let was=false;
 const check=()=>{
  const on=getComputedStyle(box).display!=="none";if(on===was)return;was=on;
  document.body.classList.toggle("playing",boxes.some(b=>getComputedStyle(b).display!=="none"));
  if(!on)return;
  side.textContent="";
  document.querySelectorAll(".game-card").forEach(card=>{
   const b=document.createElement("button"),img=card.querySelector("img").cloneNode();
   b.append(img,card.querySelector("h3").textContent);side.append(b);
   b.onclick=()=>{
    const back=[...main.querySelectorAll("button[onclick]")].find(x=>/close|back|exit/i.test(x.getAttribute("onclick")));
    if(back)back.click();
    setTimeout(()=>{if(load&&frame)load.style.display="";card.querySelector("button").click();},50);
   };
  });
  setTimeout(()=>{fit();scrollTo(0,0);},60);setTimeout(()=>{if(load){load.style.display="none";fit();}},3000);
 };
 new MutationObserver(check).observe(box,{attributes:true,attributeFilter:["style","class"]});
});
document.addEventListener("click",e=>{
 const c=e.target.closest(".game-card button");
 if(c&&(c.getAttribute("onclick")||"").includes("openExternal"))document.querySelectorAll("#extBox .load").forEach(l=>l.style.display="");
});
})();
