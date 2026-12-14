const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.textContent = open ? '×' : '☰';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); menuButton.setAttribute('aria-expanded','false'); menuButton.textContent='☰';
}));

document.getElementById('year').textContent = new Date().getFullYear();
const pixKey = '57.014.760/0001-75';
document.getElementById('copyPix').addEventListener('click', async () => {
  const feedback = document.getElementById('copyFeedback');
  try {
    await navigator.clipboard.writeText(pixKey);
    feedback.textContent = 'Chave Pix copiada!';
  } catch {
    const field = document.createElement('textarea'); field.value = pixKey; document.body.appendChild(field); field.select();
    const copied = document.execCommand('copy'); field.remove();
    feedback.textContent = copied ? 'Chave Pix copiada!' : 'Selecione e copie a chave acima.';
  }
});

const lightbox = document.getElementById('lightbox');
const lightboxImage = lightbox.querySelector('img');
document.querySelectorAll('.gallery-item').forEach(item => item.addEventListener('click', () => {
  lightboxImage.src = item.dataset.full; lightboxImage.alt = item.querySelector('img').alt;
  lightbox.classList.add('open'); lightbox.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden';
}));
function closeLightbox(){lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');document.body.style.overflow='';}
lightbox.querySelector('.lightbox-close').addEventListener('click',closeLightbox);
lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLightbox();});

// Melodia natalina original, sintetizada no navegador. Só começa após toque do visitante.
let audioContext=null, musicTimer=null, noteIndex=0;
const musicButton=document.getElementById('musicToggle');
const melody=[659.25,783.99,880,783.99,659.25,587.33,523.25,587.33,659.25,783.99,659.25,587.33];
function playBell(freq){
  if(!audioContext)return;
  const now=audioContext.currentTime;
  const osc=audioContext.createOscillator(); const gain=audioContext.createGain();
  osc.type='sine'; osc.frequency.setValueAtTime(freq,now);
  gain.gain.setValueAtTime(0.0001,now); gain.gain.exponentialRampToValueAtTime(0.075,now+0.025); gain.gain.exponentialRampToValueAtTime(0.0001,now+0.75);
  osc.connect(gain); gain.connect(audioContext.destination); osc.start(now); osc.stop(now+0.8);
}
function stopMusic(){if(musicTimer)clearInterval(musicTimer);musicTimer=null;if(audioContext){audioContext.close();audioContext=null;}musicButton.setAttribute('aria-pressed','false');musicButton.innerHTML='♫ <span>Ativar música</span>';musicButton.title='Ligar música natalina suave';}
async function startMusic(){
  const AudioCtx=window.AudioContext||window.webkitAudioContext;
  if(!AudioCtx){musicButton.querySelector('span').textContent='Áudio indisponível';return;}
  audioContext=new AudioCtx();await audioContext.resume();noteIndex=0;
  playBell(melody[noteIndex++]);musicTimer=setInterval(()=>{playBell(melody[noteIndex%melody.length]);noteIndex++;},620);
  musicButton.setAttribute('aria-pressed','true');musicButton.innerHTML='♫ <span>Desativar música</span>';musicButton.title='Desligar música natalina suave';
}
musicButton.addEventListener('click',()=>{if(musicTimer)stopMusic();else startMusic();});
