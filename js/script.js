const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const audio = $('#musica'), play = $('#play'), status = $('#status'), vol = $('#volume');

const tocar = () => audio.play().catch(() => status.textContent = 'Toque em ▶ para ouvir');
function estado() {
  const on = !audio.paused;
  play.textContent = on ? '❚❚' : '▶';
  play.setAttribute('aria-label', on ? 'Pausar música' : 'Tocar música');
  status.textContent = on ? 'Tocando Miphas Theme' : 'Música pausada';
  $('#player').classList.toggle('tocando', on);
}
audio.addEventListener('play', estado);
audio.addEventListener('pause', estado);
audio.addEventListener('error', () => status.textContent = 'Música não encontrada');
play.onclick = () => audio.paused ? tocar() : audio.pause();

// No iPhone o volume só muda pelos botões do aparelho
audio.volume = 0.7;
if (Math.abs(audio.volume - 0.7) > 0.01) vol.hidden = true;
vol.oninput = () => audio.volume = vol.value;

$('#abrir').onclick = () => {
  tocar();
  $('#abertura').classList.add('saindo');
  document.body.classList.remove('locked');
  $('#site').inert = false;
  $('#player').hidden = false;
  scrollTo(0, 0);
  setTimeout(() => $('#abertura').hidden = true, 1400);
};

$('#envelope').onclick = e => {
  const b = e.currentTarget, abrir = $('#carta').hidden;
  $('#carta').hidden = !abrir;
  b.setAttribute('aria-expanded', abrir);
  b.setAttribute('aria-label', abrir ? 'Fechar a cartinha' : 'Abrir a cartinha');
};

const zoom = $('#zoom');
$$('.foto').forEach(b => b.onclick = () => {
  const img = b.querySelector('img');
  zoom.querySelector('img').src = img.src;
  zoom.querySelector('img').alt = img.alt;
  zoom.showModal();
});
zoom.onclick = () => zoom.close();

function coracao(x, y) {
  const c = document.createElement('span');
  c.className = 'coracao'; c.textContent = '♥';
  c.style.left = x - 6 + 'px'; c.style.top = y - 12 + 'px';
  document.body.append(c);
  setTimeout(() => c.remove(), 1000);
}
addEventListener('pointerup', e => coracao(e.clientX, e.clientY));
$$('.presentes button').forEach(b => b.addEventListener('click', () => {
  const r = b.getBoundingClientRect();
  for (let i = 0; i < 6; i++) setTimeout(() => coracao(r.left + Math.random() * r.width, r.top), i * 90);
}));

const topo = $('#topo');
addEventListener('scroll', () => topo.hidden = scrollY < 500, { passive: true });
topo.onclick = () => scrollTo({ top: 0, behavior: 'smooth' });

for (let i = 0; i < 12; i++) {
  const l = document.createElement('i');
  l.style.setProperty('--c', ['#f2cd6b', '#c4384b', '#bcd6f5'][i % 3]);
  l.style.animationDelay = i % 4 * .4 + 's';
  $('.luzes').append(l);
}

if ('IntersectionObserver' in window) {
  const obs = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.remove('oculta'); obs.unobserve(e.target); }
  }));
  $$('section').forEach(s => { s.classList.add('oculta'); obs.observe(s); });
}

// Neve e estrelas
const cv = $('#ceu'), ctx = cv.getContext('2d');
let w, h;
const medir = () => { w = cv.width = innerWidth; h = cv.height = innerHeight; };
medir(); addEventListener('resize', medir);
const flocos = Array.from({ length: 55 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 2 + .8 }));
const estrelas = Array.from({ length: 30 }, () => ({ x: Math.random(), y: Math.random(), f: Math.random() * 6 }));
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
function desenhar(t) {
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#f2cd6b';
  estrelas.forEach(s => {
    ctx.globalAlpha = .15 + .5 * Math.abs(Math.sin(t / 900 + s.f));
    ctx.fillRect(s.x * w, s.y * h, 2, 2);
  });
  ctx.fillStyle = '#fff'; ctx.globalAlpha = .7;
  flocos.forEach(f => {
    f.y = (f.y + f.r * .0004) % 1;
    ctx.beginPath();
    ctx.arc(f.x * w + Math.sin(t / 1500 + f.r * 9) * 12, f.y * h, f.r, 0, 7);
    ctx.fill();
  });
  if (!calmo) requestAnimationFrame(desenhar);
}
requestAnimationFrame(desenhar);
