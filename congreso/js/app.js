// Lógica de la línea de tiempo: filtros, tarjetas y animaciones
var dc={"23 Nov":"#7c5cff","25 Nov":"#0aa6c9","26 Nov":"#e08600","27 Nov":"#e0388a"};
var days=["23 Nov","25 Nov","26 Nov","27 Nov"],cur="Todos";
var P=["Puntos de interés","Mi conclusión","Mi meta personal"];
function nav(){var n=document.getElementById("nav");n.innerHTML="";["Todos"].concat(days).forEach(function(d){var b=document.createElement("button");b.textContent=d;if(d===cur)b.className="on";b.onclick=function(){cur=d;nav();draw();window.scrollTo({top:0})};n.appendChild(b)})}
function typeIt(el,t){el.textContent="";var i=0;clearInterval(el._t);el._t=setInterval(function(){el.textContent=t.slice(0,++i);if(i>=t.length)clearInterval(el._t)},14)}
function draw(){
 var l=document.getElementById("list");l.innerHTML="";var last="",tl;
 E.forEach(function(e){
  if(cur!=="Todos"&&e[0]!==cur)return;
  if(e[0]!==last){tl=document.createElement("div");tl.className="tl";tl.style.setProperty("--dc",dc[e[0]]);tl.innerHTML='<div class="dayh">'+e[0]+" 2026</div>";l.appendChild(tl);last=e[0]}
  var c=dc[e[0]],d=document.createElement("div");d.className="it";d.style.setProperty("--c",c);
  d.innerHTML='<div class="hr">'+e[1]+" · "+e[2]+"</div><h3>"+e[3]+"</h3><p>"+e[4]+'</p><div class="pl">'+(e[5]===V?"En línea":e[5])+'</div><button class="open">Mi experiencia</button><div class="xp"><div><div class="pills"></div><div class="txt">Elige una opción</div></div></div>';
  if(!e[8]){d.querySelector(".open").remove();d.querySelector(".xp").remove();if(e[3].indexOf("Demostración")>=0)d.insertAdjacentHTML("beforeend","<div class=\"mem\">Realicé la exposición de mi proyecto AdoptaPET.</div>");tl.appendChild(d);return}var pills=d.querySelector(".pills"),txt=d.querySelector(".txt");
  P.forEach(function(p,i){var b=document.createElement("button");b.innerHTML="<span>"+p+"</span>";b.onclick=function(){pills.querySelectorAll("button").forEach(function(x){x.classList.remove("on")});b.classList.add("on");b.firstChild.className="pop";typeIt(txt,e[8+i])};pills.appendChild(b)});
  d.querySelector(".open").onclick=function(){var o=d.classList.toggle("ex");this.textContent=o?"Cerrar":"Mi experiencia";if(o&&!pills.querySelector(".on"))pills.firstChild.click()};
  tl.appendChild(d);
 });
 var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.1});
 document.querySelectorAll(".it").forEach(function(x){io.observe(x)});
}
nav();draw();
