(function () {
  const loader = document.getElementById('loader');
  const fill = document.getElementById('loaderFill');
  const percent = document.getElementById('loaderPercent');

  let progress = 0;
  const target = 100;

  function tick() {
    // ease toward 100, hold briefly, then finish once page is ready
    const increment = (target - progress) * 0.08 + 0.6;
    progress = Math.min(progress + increment, 99.5);
    fill.style.width = progress + '%';
    percent.textContent = Math.floor(progress) + '%';
    if (progress < 99.5) {
      requestAnimationFrame(tick);
    }
  }
  requestAnimationFrame(tick);

  window.addEventListener('load', () => {
    setTimeout(() => {
      progress = 100;
      fill.style.width = '100%';
      percent.textContent = '100%';
      loader.classList.add('loader-blur-out');
      if (window.gsap) {
        gsap.to(loader, {
          opacity: 0,
          duration: 0.8,
          delay: 0.3,
          ease: 'power2.out',
          onComplete: () => {
            loader.style.display = 'none';
            document.body.classList.add('loaded');
            window.dispatchEvent(new Event('portfolio:ready'));
          }
        });
      } else {
        loader.style.transition = 'opacity 0.6s ease';
        loader.style.opacity = '0';
        setTimeout(() => {
          loader.style.display = 'none';
          document.body.classList.add('loaded');
          window.dispatchEvent(new Event('portfolio:ready'));
        }, 600);
      }
    }, 400);
  });

  // Safety fallback in case load event is delayed by slow external scripts
  setTimeout(() => {
    if (!document.body.classList.contains('loaded')) {
      window.dispatchEvent(new Event('load'));
    }
  }, 4000);
})();
