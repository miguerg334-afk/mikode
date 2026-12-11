import { mountProfileCard } from './profile-card.js';
import { mountMagicRings } from './magic-rings.js';
import Lenis from 'lenis';
// Motion adapted for Astro from React Bits, David Haz. See THIRD_PARTY_NOTICES.md.
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
let lenis:Lenis|undefined;
function motionSetup(){lenis?.destroy();lenis=undefined;if(!reduced.matches){lenis=new Lenis({lerp:.04,anchors:true});}}
motionSetup();reduced.addEventListener('change',motionSetup);
// One-time paper fold. Accessible heading remains present exactly once.
async function fold(){await Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,900))]);if(reduced.matches)return;document.querySelectorAll<HTMLElement>('[data-fold]').forEach((line,row)=>{const value=line.textContent||'';line.textContent='';Array.from(value).forEach((char,index)=>{const piece=document.createElement('span');piece.className='fold-piece';piece.textContent=char===' '?'\u00a0':char;piece.style.setProperty('--delay',`${row*.18+index*.05}s`);line.append(piece);});line.classList.add('fold-ready');});}
fold();

function tick(time:number){lenis?.raf(time);requestAnimationFrame(tick);}
requestAnimationFrame(tick);

// Decorative Magic Rings background: no pointer capture or layout changes.
const ringsCanvas=document.querySelector<HTMLCanvasElement>('[data-magic-rings]');
let stopRings:(()=>void)|undefined;
function setupRings(){
 stopRings?.();stopRings=undefined;
 if(!ringsCanvas?.parentElement)return;
 try{stopRings=mountMagicRings(ringsCanvas.parentElement,ringsCanvas,{
  color:'#4d7dff',colorTwo:'#9567ff',ringCount:5,motion:'breathe',
  speed:.5,lineThickness:1.7,glow:1.0,baseRadius:.23,radiusStep:.09,
  expansion:.06,taper:1.2,tilt:22,rotation:-12,spin:.04,
  opacity:.8,followMouse:false,hoverScale:1.025,hoverIntensity:.25,
  parallax:.015,clickBurst:false,intro:false,theme:'dark',maxDevicePixelRatio:1.25
 });}catch{ringsCanvas.dataset.status='fallback';}
}
setupRings();reduced.addEventListener('change',setupRings);
window.addEventListener('mikode:rings-restored',setupRings);
window.addEventListener('pagehide',()=>stopRings?.(),{once:true});

const form = document.querySelector<HTMLFormElement>('.inquiry-form');
form?.addEventListener('submit', (event) => {
 event.preventDefault();
 const data = new FormData(form);
 const name = String(data.get('nombre') ?? '').trim();
 const service = String(data.get('servicio') ?? '');
 const project = String(data.get('proyecto') ?? '').trim();
 if (!name || !project) {
  const field = form.querySelector<HTMLInputElement | HTMLTextAreaElement>(
   !name ? '#nombre' : '#proyecto'
  );
  field?.setCustomValidity('Completa este campo antes de continuar.');
  field?.reportValidity();
  field?.addEventListener('input', () => field.setCustomValidity(''), { once: true });
  return;
 }
 const url = new URL(form.dataset.whatsapp!);
 url.searchParams.set('text', [
  `Hola, Mikode. Soy ${name}.`,
  `Me interesa: ${service}.`,
  `Mi proyecto: ${project}`,
 ].join('\n'));
 window.location.assign(url.toString());
});

const profileCard = document.querySelector<HTMLElement>('[data-profile-card]');
if (profileCard) {
 const stopProfile = mountProfileCard(profileCard);
 window.addEventListener('pagehide', () => stopProfile?.(), { once: true });
}
