let revealObserver;

export function setupReveal() {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
  }

  const targets = document.querySelectorAll(
    '.head,.col-card,.craft-card,.ed-visual,.ed-copy,.val,.cc,.form,.band,.it,.own,.ab-sculp,.ab-copy,.stone>*,.filters,.tcard'
  );

  targets.forEach((el) => {
    if (el.dataset.rv) return;
    el.dataset.rv = '1';
    el.classList.add('rv');
    const siblings = el.parentElement ? [...el.parentElement.children] : [];
    const idx = Math.max(0, siblings.indexOf(el));
    el.style.animationDelay = `${(idx % 4) * 80}ms`;
    revealObserver.observe(el);
  });
}
