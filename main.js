const locale=document.documentElement.lang,words={"en":["Language","A hand turning AI off","Let me turn AI off.","Caption copied.","Select Copy on your device.","Posters","Original stickers in English"],"it":["Lingua","Una mano disattiva l’IA","Voglio poter disattivare l’IA.","Testo copiato.","Seleziona Copia sul dispositivo.","Manifesti","Adesivi originali in inglese"],"fr":["Langue","Une main désactive l’IA","Je veux pouvoir désactiver l’IA.","Texte copié.","Choisissez Copier sur votre appareil.","Affiches","Autocollants originaux en anglais"],"es":["Idioma","Una mano desactiva la IA","Quiero poder desactivar la IA.","Texto copiado.","Selecciona Copiar en tu dispositivo.","Carteles","Pegatinas originales en inglés"]}[locale];
const q=s=>document.querySelector(s), menu=q('#menu'),links=q('nav'),art=q('#art');
function toggle(open){links.classList.toggle('show',open);menu.setAttribute('aria-expanded',open);menu.textContent=open?'×':'☰'}
menu.onclick=()=>toggle(!links.classList.contains('show'));links.onclick=()=>toggle(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
function fit(){
const h=q('h1'),range=document.createRange();range.selectNodeContents(h.firstChild);
h.style.transform='none';h.style.transform='scaleX('+h.clientWidth/range.getBoundingClientRect().width+')'}
fit();window.addEventListener('resize',fit);document.fonts.ready.then(fit);
q('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(q('#caption').textContent);q('#feedback').textContent=words[3]}catch{let r=document.createRange();r.selectNodeContents(q('#caption'));let s=getSelection();s.removeAllRanges();s.addRange(r);q('#feedback').textContent=words[4]}};
function posters(){for(const c of document.querySelectorAll('canvas')){
const ctx=c.getContext('2d'),tall=c.height>1100,g='#5bff21';
ctx.fillStyle='black';ctx.fillRect(0,0,1080,c.height);ctx.textAlign='center';
function line(str,y,size,col='white'){ctx.fillStyle=col;ctx.font='700 '+size+'px Impact, Arial, sans-serif';ctx.fillText(str,540,y,1000)}
line(q('h1').firstChild.textContent,tall?320:130,tall?180:146);
line(q('h1 em').textContent,tall?540:275,tall?210:165,g);
let w=tall?1080:850;ctx.drawImage(art,1080-w,tall?595:290,w,w*2/3);
line(words[2],tall?1440:940,102);
line('#MyAppsMyChoice',tall?1570:1030,78,g);
c.toBlob(blob=>{if(blob)c.parentElement.href=URL.createObjectURL(blob)},'image/png')}}
if(art.complete&&art.naturalWidth)posters();else art.onload=posters;


document.querySelectorAll('.languages a').forEach(a=>a.onclick=()=>{a.hash=location.hash});
