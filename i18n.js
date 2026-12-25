(function(){
let ar=false;try{ar=localStorage.getItem("lang")==="ar"}catch(e){}
const nav=document.querySelector(".nav-links");
if(nav){const b=document.createElement("button");b.textContent=ar?"English":"العربية";b.onclick=()=>{try{localStorage.setItem("lang",ar?"en":"ar")}catch(e){}location.reload();};nav.append(b);}
if(!ar)return;
const D={"Gaming World is a small browser games website: 3D beach racing, Snake, 2048, XO, Memory, Breakout and Guess The Number.":"Gaming World موقع صغير فيه ألعاب في المتصفح: سباق 3D، الثعبان، 2048، XO، الذاكرة، تكسير الطوب وخمن الرقم.","Home":"الرئيسية","Games":"الألعاب","About":"حول الموقع","Contact":"اتصل بنا","Welcome to Gaming World":"مرحبا بك في Gaming World","Discover the best games and enjoy your adventure!":"اكتشف أحسن الألعاب واستمتع!","Explore Games":"شوف الألعاب","Choose Your Game":"اختر لعبتك","Play Now":"العب الآن",
"Racing Game":"سباق السيارات","Enjoy racing!":"استمتع بالسباق!","Join the tiles and reach 2048!":"اجمع المربعات حتى 2048!","Guess The Number":"خمن الرقم","Find the secret number!":"لقى الرقم السري!","Snake Game":"لعبة الثعبان","🐍 Snake Game":"🐍 لعبة الثعبان","Eat food and grow your snake!":"كل الأكل وكبر الثعبان!","Beat the computer or a friend!":"اغلب الحاسوب ولا صاحبك!","Memory":"الذاكرة","Find all the pairs!":"لقى كل الأزواج!","Breakout":"تكسير الطوب","Break all the bricks!":"كسر كل الطوب!",
"All":"الكل","Racing":"سباق","Brain":"ذكاء","Arcade":"أركاد","Credits":"المصادر","Email:":"الإيميل:","Back to Games":"رجوع للألعاب","Guess":"خمن","Restart":"من جديد","Guess a number between 1 and 10":"خمن رقم بين 1 و 10",
"Vs computer":"ضد الحاسوب","2 players":"لاعبين","New game":"لعبة جديدة","Draw!":"تعادل!","Start":"ابدأ","Levels":"المستويات","Garage":"الكراج","✕ Exit":"✕ خروج","🏆 Championship":"🏆 البطولة","🚘 Garage":"🚘 الكراج"};
const R=[[/Level won:/,"المستوى المربوح:"],[/Fewest tries:/,"أقل محاولات:"],[/Fewest moves:/,"أقل حركات:"],[/Best score:/,"أحسن نتيجة:"],[/Wins:/,"الانتصارات:"],[/Turn:/,"الدور:"],[/(\w) wins!/,"$1 ربح!"],[/Moves:/,"الحركات:"],[/You won in (\d+) moves!/,"ربحت في $1 حركة!"],[/Score:/,"النقاط:"],[/Lives:/,"الأرواح:"],[/Level:/,"المستوى:"],[/Game over/,"انتهت اللعبة"]];
function tr(n){if(n.nodeType===3){const t=n.nodeValue.trim();if(!t)return;let v=D[t]?n.nodeValue.replace(t,D[t]):R.reduce((s,[a,b])=>s.replace(a,b),n.nodeValue);
   if(v!==n.nodeValue){n.nodeValue=v;n.parentElement.dir="auto";}}
 else if(n.nodeType===1&&!/SCRIPT|STYLE/.test(n.tagName)){if(n.placeholder==="Search games...")n.placeholder="حوس على لعبة...";n.childNodes.forEach(tr);}}
tr(document.body);
new MutationObserver(ms=>ms.forEach(m=>m.type==="characterData"?tr(m.target):m.addedNodes.forEach(tr))).observe(document.body,{subtree:true,childList:true,characterData:true});
})();
