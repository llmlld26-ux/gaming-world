(function(){
const list=[["openRacing","racing","🏎️","c2410c"],["2048","brain","🔢","b45309"],["openGame","brain","❓","4d7c0f"],["openSnake","arcade","🐍","15803d"],["xo","brain","❌⭕","6d28d9"],["memory","brain","🧠","0e7490"],["breakout","arcade","🧱","be123c"],["tetris","arcade","🟦","1d4ed8"]];
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const cards=[...document.querySelectorAll(".game-card")];
cards.forEach(c=>{const code=c.querySelector("button").getAttribute("onclick");
 const g=list.find(x=>x[0].startsWith("open")?code.startsWith(x[0]+"("):code.includes("games/"+x[0]+"/"));if(!g)return;
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 230 150"><defs><linearGradient id="a" x2="1" y2="1"><stop stop-color="#${g[3]}"/><stop offset="1" stop-color="#151524"/></linearGradient></defs><rect width="230" height="150" fill="url(#a)"/><circle cx="115" cy="75" r="55" fill="#ffffff18"/><text x="115" y="99" font-size="64" text-anchor="middle">${g[2]}</text></svg>`;
 c.querySelector("img").src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg);
 c.dataset.id=g[0];c.dataset.cat=g[1];c.dataset.name=c.querySelector("h3").textContent.toLowerCase();
 const b=document.createElement("small");b.className="best";c.append(b);});
const bar=document.createElement("div");bar.className="filters";
bar.innerHTML='<input type="search" placeholder="Search games..." aria-label="Search">'+[["all","All"],["racing","Racing"],["brain","Brain"],["arcade","Arcade"]].map(([k,t])=>`<button data-cat="${k}">${t}</button>`).join("");
document.querySelector(".games").before(bar);
let cat="all";const q=bar.querySelector("input");
function filter(){const t=q.value.trim().toLowerCase();cards.forEach(c=>c.style.display=(cat==="all"||c.dataset.cat===cat)&&(c.dataset.name+" "+c.textContent.toLowerCase()).includes(t)?"":"none");
 bar.querySelectorAll("button").forEach(b=>b.classList.toggle("on",b.dataset.cat===cat));}
q.oninput=filter;bar.onclick=e=>{if(e.target.dataset.cat){cat=e.target.dataset.cat;filter();}};filter();
// أحسن النتائج
function refresh(){
 const s=+document.getElementById("score").textContent||0;if(s>(+get("best_snake")||0))set("best_snake",s);
 const r=document.getElementById("result").textContent.match(/(?:Won in|ربحت بعد) (\d+)/);if(r&&(!get("best_guess")||+r[1]<+get("best_guess")))set("best_guess",r[1]);
 let wins=0;try{wins=JSON.parse(get("gw_racing_save")||"{}").wins||0}catch(e){}
 const val={openRacing:wins,"2048":get("bestScore"),openGame:get("best_guess"),openSnake:get("best_snake"),xo:get("best_xo"),memory:get("best_memory"),breakout:get("best_breakout")};
 const label={openRacing:"Level won",openGame:"Fewest tries",memory:"Fewest moves",xo:"Wins"};
 cards.forEach(c=>{if(!c.dataset.id)return;const v=val[c.dataset.id],el=c.querySelector(".best"),txt=+v?"🏆 "+(label[c.dataset.id]||"Best score")+": "+v:"";if(el.dataset.v!==txt){el.dataset.v=txt;el.textContent=txt;}});
 bar.style.display=document.querySelector(".games").style.display==="none"?"none":"";
}
setInterval(refresh,500);refresh();
})();
