const root = document.documentElement;
root.classList.add('motion-enabled');
document.fonts.ready.then(() => {
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('is-ready')));
});
