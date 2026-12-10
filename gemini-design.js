(() => {
  if (new URLSearchParams(location.search).has('design')) return;
  document.body.classList.add('gemini-mode');
  const hero = document.querySelector('.hero-visual');
  if (hero) {
    hero.setAttribute('aria-label', 'A client request becomes a structured, confirmed project scope.');
    hero.innerHTML = `<div class="gemini-hero-head"><span>LIVE SCOPE REVIEW</span><span>PROJECT 01 / 03</span></div>
      <div class="gemini-stack" aria-hidden="true">
        <div class="scope-orbit orbit-one"></div><div class="scope-orbit orbit-two"></div>
        <div class="scope-card scope-card-back"><small>OPEN DECISIONS</small><b>07</b><span>Need your input</span></div>
        <div class="scope-card scope-card-mid"><small>CLIENT REQUEST</small><p>“Build a modern website quickly.”</p><span class="scope-flag">2 phrases need clarity</span></div>
        <div class="scope-card scope-card-front"><small>BRIEF STATUS <i>● LIVE</i></small><b>Scope, in focus.</b><div class="scope-progress"><i></i></div><footer><span>CONFIRMED <strong>04</strong></span><span>TO REVIEW <strong>07</strong></span></footer></div>
        <span class="scope-spark spark-a">✳</span><span class="scope-spark spark-b">+</span>
      </div><div class="gemini-hero-foot"><span>CLARITY LEVEL <b id="heroPct">18%</b></span><span>SCROLL TO EXPLORE ↓</span></div>`;
  }
  const spotlight = document.createElement('div');
  spotlight.className = 'ambient-spotlight';
  spotlight.setAttribute('aria-hidden', 'true');
  document.body.append(spotlight);
  let pointerTick = false;
  document.addEventListener('pointermove', event => {
    if (pointerTick) return;
    pointerTick = true;
    requestAnimationFrame(() => {
      document.documentElement.style.setProperty('--pointer-x', `${event.clientX}px`);
      document.documentElement.style.setProperty('--pointer-y', `${event.clientY}px`);
      pointerTick = false;
    });
  }, {passive:true});
  const cards = [...document.querySelectorAll('.method-card,.request-card,.meter-card,.finding,.question-row,.brief-card,.source-card')];
  cards.forEach(card => card.classList.add('gemini-tilt-card'));
  let queued = false;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  function updateDepth() {
    if (reduced.matches) { cards.forEach(card => card.style.removeProperty('--depth')); return; }
    const h = innerHeight || 1;
    for (const card of cards) {
      const rect = card.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const distance = (center - h * .5) / h;
      const visible = Math.max(0, 1 - Math.abs(distance) * 1.4);
      card.style.setProperty('--depth-y', `${((1-visible)*9).toFixed(2)}px`);
      card.style.setProperty('--depth-x', `${(distance*-3).toFixed(2)}deg`);
      card.style.setProperty('--depth-turn', `${(distance*2).toFixed(2)}deg`);
    }
    queued = false;
  }
  addEventListener('scroll', () => { if (!queued) { queued=true; requestAnimationFrame(updateDepth); } }, {passive:true});
  addEventListener('resize', updateDepth, {passive:true});
  updateDepth();
})();
