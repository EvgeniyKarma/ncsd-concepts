const root = document.documentElement;
const video = document.querySelector('.hero__video');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
root.classList.add('motion-enabled');

// Keep the poster visible if autoplay is unavailable or motion is disabled.
function updatePlayback() {
  const shouldPlay = !reducedMotion.matches && !document.hidden;
  video.autoplay = !reducedMotion.matches;
  if (shouldPlay) video.play().catch(() => {});
  else video.pause();
}
updatePlayback();
reducedMotion.addEventListener('change', updatePlayback);
document.addEventListener('visibilitychange', updatePlayback);
document.fonts.ready.then(() => {
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('is-ready')));
});
