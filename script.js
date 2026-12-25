const switcher=document.getElementById("languageSwitch");let english=false;
function setLanguage(){document.documentElement.lang=english?"en":"zh-Hant";document.querySelectorAll("[data-zh][data-en]").forEach(el=>{el.innerHTML=english?el.dataset.en:el.dataset.zh;});switcher.textContent=english?"中文":"EN";}
switcher.addEventListener("click",()=>{english=!english;setLanguage();});
const menu=document.querySelector(".menu-toggle"),nav=document.querySelector(".main-nav");
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false");}));
document.getElementById("year").textContent=new Date().getFullYear();
