/* Melhorias — carregar depois de main.js */
/* Vídeos: toca só quando visível, sem som; botão liga o som. Se o arquivo não existir, o card some. */
/* MODO_PREVIA = true mantém os cards de vídeo visíveis mesmo sem os arquivos (para mostrar o layout). Mude para false ao publicar. */
const MODO_PREVIA = true;
(() => {
  const reels = [...document.querySelectorAll('.reel')];
  const hideIfEmpty = () => {
    if (!document.querySelector('.reel')) document.getElementById('videos')?.remove();
  };
  const io = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    e.isIntersecting ? v.play().catch(() => {}) : v.pause();
  }), { threshold: .5 });
  reels.forEach(r => {
    const v = r.querySelector('video'), b = r.querySelector('button');
    v.querySelector('source').addEventListener('error', () => { if (!MODO_PREVIA) { r.remove(); hideIfEmpty(); } else b.hidden = true; });
    b.onclick = () => {
      v.muted = !v.muted;
      b.textContent = v.muted ? '🔇' : '🔊';
      b.setAttribute('aria-label', v.muted ? 'Ligar o som' : 'Desligar o som');
    };
    io.observe(v);
  });
  hideIfEmpty();
})();
/* Lightbox: trava a rolagem da página e aceita deslizar o dedo */
(() => {
  const lb = document.getElementById('lb');
  new MutationObserver(() => document.body.classList.toggle('lock', lb.classList.contains('open')))
    .observe(lb, { attributes: true, attributeFilter: ['class'] });
  let x0 = null;
  lb.addEventListener('touchstart', e => x0 = e.touches[0].clientX, { passive: true });
  lb.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) lb.querySelector(dx > 0 ? '.p' : '.n').click();
    x0 = null;
  });
})();
/* Formulário: não deixa escolher data passada */
(() => {
  const d = document.querySelector('#f [name=d]');
  if (d) d.min = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
})();
/* Ano do rodapé sempre atual */
(() => { const a = document.getElementById('ano'); if (a) a.textContent = new Date().getFullYear(); })();