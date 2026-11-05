const imageDialog = document.getElementById('image-dialog');
const imageTitle = document.getElementById('image-title');
const imageFull = document.getElementById('image-full');
const imageCaption = document.getElementById('image-caption');
let imageTrigger = null;

document.querySelectorAll('[data-lightbox]').forEach(link => {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (!imageDialog || typeof imageDialog.showModal !== 'function') return;
    event.preventDefault();
    imageTrigger = link;
    imageTitle.textContent = link.dataset.title;
    imageFull.src = link.href;
    imageFull.alt = link.querySelector('img')?.alt || link.dataset.title;
    imageCaption.textContent = link.dataset.caption;
    imageDialog.showModal();
  });
});

imageDialog.querySelector('.dialog-close').addEventListener('click', () => imageDialog.close());
imageDialog.addEventListener('click', event => {
  if (event.target !== imageDialog) return;
  const bounds = imageDialog.getBoundingClientRect();
  const outside = event.clientX < bounds.left || event.clientX > bounds.right
    || event.clientY < bounds.top || event.clientY > bounds.bottom;
  if (outside) imageDialog.close();
});
imageDialog.addEventListener('close', () => imageTrigger?.focus({preventScroll: true}));
