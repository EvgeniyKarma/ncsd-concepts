const root = document.documentElement;
root.classList.add('motion-enabled');
const photo = document.querySelector('.hero__photo');
const imageReady = photo.complete ? Promise.resolve() : new Promise(resolve => {
  photo.addEventListener('load', resolve, {once: true});
  photo.addEventListener('error', resolve, {once: true});
});
Promise.all([document.fonts.ready, imageReady]).then(() => {
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('is-ready')));
});
photo.addEventListener('animationend', () => {photo.style.willChange = 'auto';});
