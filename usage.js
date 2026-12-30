let enabled=false, connection;
const ca=()=>document.documentElement.lang!=='es';
const label=(a,b)=>ca()?a:b;
const panel=document.createElement('section');
panel.className='card';panel.setAttribute('aria-label','Estadístiques opcionals');
const info=document.createElement('p'), yes=document.createElement('button'), no=document.createElement('button');
panel.append(info,yes,no);
document.querySelector('main').append(panel);
function render(){info.textContent=label('Estadístiques opcionals: amb el teu permís comptem visites i descàrregues (tipus, idioma, eina i data). Firebase i reCAPTCHA de Google verifiquen les sol·licituds i poden tractar dades tècniques. No enviem la planificació.','Estadísticas opcionales: con tu permiso contamos visitas y descargas (tipo, idioma, herramienta y fecha). Firebase y reCAPTCHA de Google verifican las solicitudes y pueden tratar datos técnicos. No enviamos la planificación.');yes.textContent=enabled?label('Estadístiques activades','Estadísticas activadas'):label('Acceptar estadístiques','Aceptar estadísticas');yes.disabled=enabled;no.textContent=label('No acceptar / desactivar','No aceptar / desactivar');}
function send(type,language){if(!enabled)return;connection??=import('./firebase-connection.js');connection.then(m=>{if(enabled)return m.record(type,language)}).catch(e=>console.warn('FutbolPlan statistics unavailable',e.code||e.message));}
window.fpRecord=send;
let visited=false;
yes.onclick=()=>{enabled=true;render();if(!visited){visited=true;send('visit',ca()?'ca':'es')}};
no.onclick=()=>{enabled=false;render()};
new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
document.addEventListener('click',e=>{const a=e.target.closest('a.guide-download');if(a)send('pdf_download',ca()?'ca':'es')});
render();
