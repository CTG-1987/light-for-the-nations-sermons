/* Clickable preacher names (flag link_preacher_names). Links a sermon's preacher to preachers.html#<slug> on pages drawn by JavaScript. */
(function(){
var M={"g":{"James Chang":"james-chang","Jin Han":"jin-han","Seong Kim":"seong-kim","Dwayne Leverette":"dwayne-leverette","Jeanette Lee":"jeanette-lee","Pastor Jim Peck":"jim-peck","Rev. J.G. Peck":"j-g-peck","Pastor J.G. Peck":"j-g-peck","James Peck":"james-peck","Pastor Rich Hasselbach":"rich-hasselbach","Rev. Rich Hasselbach":"rich-hasselbach","Rev. Richard E. Hasselbach":"richard-e-hasselbach","Pastor Richard E. Hasselbach":"richard-e-hasselbach","Rev. Richard Hasselbach":"richard-hasselbach","Rev. Richard Hasselbach Confronts":"richard-hasselbach-confronts","Rev. Sandi Masters":"sandi-masters","Dr. Kevin Frison":"kevin-frison","Dr. Kevin Frisson":"kevin-frisson","Rev. Don Hoover":"don-hoover","Pastor Russ Shares":"russ-shares","Pastor Russ Siders":"russ-siders","Pastor Russ Sider":"russ-sider","Greg Peterson":"greg-peterson","Pastor Russ Share":"russ-share","Ben Martin":"ben-martin","Dr. Noe Acosta":"noe-acosta","Rev. Doug Dwyer":"doug-dwyer","Rev. Tom Sassone":"tom-sassone","Pastor David Michael Carrillo":"david-michael-carrillo","Pastor Al Pruis":"al-pruis","Pastor Don Plantinga":"don-plantinga","Pastor Michael Merry":"michael-merry","James Atwal":"james-atwal","Bern Vermeer":"bern-vermeer","Marcy Gerdes":"marcy-gerdes","Pastor Aaron Punt":"aaron-punt","Wade McKittrick":"wade-mckittrick","William Warnock":"william-warnock","Pastor Tony DeLaRosa":"tony-delarosa","Dennis Kohlman":"dennis-kohlman","Alexander Olsen":"alexander-olsen","Stan Menning":"stan-menning","Missy Ochsendorf":"missy-ochsendorf","Steven Beals":"steven-beals","Pastor Steve Beals":"steve-beals","Jeff Schmitz":"jeff-schmitz","Keith Kerstetter":"keith-kerstetter","Pastor Nancy Sky":"nancy-sky","Pastor Shirley AppleBee":"shirley-applebee","Pastor Mike Altena":"mike-altena","Brigitte Flinn":"brigitte-flinn","Billy Homan":"billy-homan","Pastor Doug Clevenger":"doug-clevenger","Tim Pust":"tim-pust","Pastor Aaron Newton":"aaron-newton","Pastor Seth Atsma":"seth-atsma","Joan Melde":"joan-melde","Tony Krossman":"tony-krossman","Pastor Mark Groen":"mark-groen","The Gideons":"the-gideons","Pastor Joel Hidalgo":"joel-hidalgo","Vonnie Erickson":"vonnie-erickson","Pastor Ben Shoup":"ben-shoup","Don Fischer":"don-fischer","Avery Koenen":"avery-koenen","Francis OMalley":"francis-omalley","Juan Corrales":"juan-corrales","Betty De La Rosa":"betty-de-la-rosa","High School Seniors":"high-school-seniors","Isaiah Douglas":"isaiah-douglas","Jennifer Gorham":"jennifer-gorham","Norm Van Gorp":"norm-van-gorp","John McConnell":"john-mcconnell","Gregg Zeidler":"gregg-zeidler","Whitney Gerdes":"whitney-gerdes","Melita Hildahl":"melita-hildahl","Power Connection Students":"power-connection-students","High School Students":"high-school-students","Seth Adams":"seth-adams","Pastor Tom Stammen":"tom-stammen","Jon Dreyer":"jon-dreyer"},"c":{"Sharon Reformed Church":{"Pastor Jim":"jim-sharon-reformed-church"},"Clarkstown Reformed Church":{"Pastor Rich":"rich-clarkstown-reformed-church"},"New Life Community Church":{"Pastor Scott":"scott-new-life-community-church","Pastor Will":"will-new-life-community-church"},"Sunrise Community Church":{"Pastor Russ":"russ-sunrise-community-church","Pastor Martin":"martin-sunrise-community-church"},"Minisink Reformed Church":{"Pastor Joe":"joe-minisink-reformed-church"}},"n":["Gardiner Christian Church","The Brick Church","Jesus Harvest Church","Sharon Reformed Church","New Prospect Church","Clarkstown Reformed Church","New Life Community Church","Comunidad Shalom","The First Reformed Church of the Palisades","Minisink Reformed Church","Brick Reformed Church","Addisville Reformed Church","Sunrise Community Church","Harvest Christian Community Church","Hope Church","Newtown Reformed Church"]},G=M.g,C=M.c;
var BASE=/\/(churches|songs|s)\/[^\/]*$/.test(location.pathname)?'../':'';
function slug(church,name){name=String(name||'').replace(/\s+/g,' ').trim();if(!name)return '';var V=[name,name.replace(/\u2019/g,"'"),name.replace(/'/g,'\u2019')];for(var i=0;i<V.length;i++){var nm=V[i];if(church&&C[church]&&C[church][nm])return C[church][nm];if(G[nm])return G[nm];}return '';}
function mk(sl,text){var a=document.createElement('a');a.className='plink';a.href=BASE+'preachers.html#'+sl;a.textContent=text;
  a.addEventListener('click',function(e){e.stopPropagation();});return a;}
function h1(){var t=document.querySelector('header h1');return t?t.textContent.trim():'';}
function churchOf(elm){
  var card=elm.closest?elm.closest('.rc,tr,li'):null;
  if(card){var c=card.querySelector('.rch,td.church');if(c&&c.textContent.trim())return c.textContent.trim();
    var sm=card.querySelector('small');if(sm){var ps=sm.textContent.split(' \u00b7 ');if(ps.length>=3)return ps[1].trim();}
    var g=card.closest('details.calgrp');if(g){var sb=g.querySelector('summary b');if(sb)return sb.textContent.trim();}}
  var d=elm.closest?elm.closest('details.ser'):null;
  if(d){var h=d.previousElementSibling;while(h&&h.tagName!=='H2')h=h.previousElementSibling;if(h)return h.textContent.trim();}
  if(/\/churches\/[^\/]*$/.test(location.pathname))return h1();
  return '';}
function linkRm(d){
  if(d.querySelector('a.plink')||d.className!=='rm')return;
  var f=d.firstChild;if(!f||f.nodeType!==3)return;
  var v=f.nodeValue,name,pre='';
  if(v.indexOf('Pastor: ')===0){pre='Pastor: ';name=v.slice(8);}
  else{name=v;var cut=name.indexOf(' \u00b7 ');if(cut>=0)name=name.slice(0,cut);}
  if(!name.trim())return;
  var sl=slug(churchOf(d),name);if(!sl)return;
  var rest=v.slice(pre.length+name.length),a=mk(sl,name);
  f.nodeValue=pre;
  if(rest){var rn=document.createTextNode(rest);d.insertBefore(rn,f.nextSibling);d.insertBefore(a,rn);}else d.insertBefore(a,f.nextSibling);
}
function linkTd(td){if(td.querySelector('a.plink'))return;var name=td.textContent;if(!name.trim()||td.childNodes.length!==1)return;
  var tr=td.parentNode,c=tr.querySelector?tr.querySelector('td.church'):null;var sl=slug(c?c.textContent.trim():'',name);if(!sl)return;
  td.textContent='';td.appendChild(mk(sl,name));}
function linkTail(elm,needChurch){
  if(elm.querySelector('a.plink')||elm.querySelector('a[href*="preachers.html#"]'))return;
  var last=elm.lastChild;if(!last||last.nodeType!==3)return;var v=last.nodeValue,i=v.lastIndexOf(' \u00b7 ');if(i<0)return;
  var name=v.slice(i+3);if(!name.trim())return;
  var ch='';if(needChurch){var a0=elm.querySelector('a[href*="churches/"]');ch=a0?a0.textContent.trim():'';}else ch=churchOf(elm);
  var sl=slug(ch,name);if(!sl)return;last.nodeValue=v.slice(0,i+3);elm.appendChild(mk(sl,name));}
function scan(root){if(!root||!root.querySelectorAll)return;var n,i;
  n=root.querySelectorAll('td.pastor');for(i=0;i<n.length;i++)linkTd(n[i]);
  n=root.querySelectorAll('div.rm');for(i=0;i<n.length;i++)linkRm(n[i]);
  n=root.querySelectorAll('ul.sgx li small');for(i=0;i<n.length;i++)linkTail(n[i],false);
  n=root.querySelectorAll('p.meta');for(i=0;i<n.length;i++)linkTail(n[i],true);}
var pend=false;function later(){if(pend)return;pend=true;setTimeout(function(){pend=false;try{scan(document);}catch(e){}},0);}
function start(){var st=document.createElement('style');
  st.textContent='a.plink{color:var(--link);text-decoration:underline;text-decoration-style:dotted;text-underline-offset:2px;-webkit-tap-highlight-color:rgba(128,128,128,.25)}a.plink:hover,a.plink:focus-visible{text-decoration-style:solid}';
  (document.head||document.documentElement).appendChild(st);
  try{scan(document);}catch(e){}
  if(window.MutationObserver)new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var a=ms[i].addedNodes;for(var j=0;j<a.length;j++){if(a[j].nodeType===1&&!(a[j].classList&&a[j].classList.contains('plink'))){later();return;}}}}).observe(document.body,{childList:true,subtree:true});}
function reveal(){if(!/preachers\.html$/.test(location.pathname)||!location.hash||location.hash.length<2)return;setTimeout(function(){var v=document.getElementById('view'),h=v&&v.querySelector('h2');
  if(!h||!/\u2014/.test(h.textContent))return;var r=h.getBoundingClientRect();if(r.top>window.innerHeight*0.4||r.top<0){try{h.scrollIntoView({block:'start'});window.scrollBy(0,-12);}catch(e){h.scrollIntoView();}}
  h.style.scrollMarginTop='12px';h.style.background='var(--soft)';h.style.borderRadius='8px';h.style.padding='4px 8px';h.style.marginLeft='-8px';h.setAttribute('tabindex','-1');},60);}
window.addEventListener('hashchange',reveal);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){start();reveal();});else{start();reveal();}
})();
