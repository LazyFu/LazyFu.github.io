// Reuse Kramdown's IDs so existing links and duplicate headings keep working.
const article = document.querySelector('.e-content');
const headings = article.querySelectorAll('h1[id], h2[id], h3[id], h4[id], h5[id], h6[id]');
const outline = document.createElement('ol');
const parents = [];

for (const heading of headings) {
  const title = heading.textContent.trim();
  const href = '#' + encodeURIComponent(heading.id);
  const anchor = document.createElement('a');
  anchor.href = href;
  anchor.className = 'heading-anchor';
  anchor.textContent = '#';
  anchor.setAttribute('aria-label', '链接到' + title);
  heading.append(anchor);

  if (headings.length < 2) continue;

  // Nest under the nearest preceding heading of a higher rank, even across skipped levels.
  const level = Number(heading.tagName[1]);
  while (parents.length && parents[parents.length - 1].level >= level) parents.pop();
  const parent = parents[parents.length - 1];
  if (parent && !parent.children) {
    parent.children = document.createElement('ol');
    parent.item.append(parent.children);
  }

  const item = document.createElement('li');
  const link = document.createElement('a');
  link.href = href;
  link.textContent = title;
  item.append(link);
  (parent ? parent.children : outline).append(item);
  parents.push({ level, item });
}

if (outline.childElementCount) {
  const toc = document.createElement('details');
  toc.className = 'post-toc';
  const summary = document.createElement('summary');
  summary.textContent = '文章目录';
  toc.append(summary, outline);
  article.before(toc);
}

const preview = document.querySelector('.image-preview');
if (preview.showModal) {
  const viewport = preview.querySelector('.image-viewport');
  const close = preview.querySelector('.image-close');
  const prev = preview.querySelector('.image-prev');
  const next = preview.querySelector('.image-next');
  const count = preview.querySelector('.image-count');
  const images = Array.from(article.querySelectorAll('img')).filter(img => !img.closest('a, button'));
  prev.hidden = next.hidden = count.hidden = images.length < 2;
  let current;
  const photo = new Image();
  viewport.append(photo);
  let zoom = 1;

  function resize(scale, point) {
    if (!photo.naturalWidth) return;
    const before = photo.getBoundingClientRect();
    zoom = Math.max(0.5, Math.min(4, scale));
    photo.style.width = Math.min(viewport.clientWidth, viewport.clientHeight *
      photo.naturalWidth / photo.naturalHeight) * zoom + 'px';
    // Keep the same part of the image under the pointer.
    if (point && before.width) {
      const after = photo.getBoundingClientRect();
      const delta = after.width / before.width - 1;
      viewport.scrollBy(after.left - before.left + (point.clientX - before.left) * delta,
                        after.top - before.top + (point.clientY - before.top) * delta);
    }
  }

  photo.onload = () => {
    resize(1);
    viewport.scrollTo(0, 0);
  };

  function showImage(index) {
    current = (index + images.length) % images.length;
    const image = images[current];
    count.textContent = `${current + 1} / ${images.length}`;
    photo.alt = image.alt;
    photo.src = image.currentSrc || image.src;
  }

  for (const [index, image] of images.entries()) {
    image.tabIndex = 0;
    image.setAttribute('role', 'button');
    image.setAttribute('aria-label', '预览图片 ' + image.alt);
    image.addEventListener('click', () => {
      if (!image.naturalWidth) return;
      preview.showModal();
      showImage(index);
      close.focus();
    });
    image.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        image.click();
      }
    });
  }

  viewport.addEventListener('wheel', event => {
    event.preventDefault();
    const pixels = event.deltaY * (event.deltaMode ? 16 : 1);
    resize(zoom * Math.exp(-pixels * (event.ctrlKey ? 0.01 : 0.002)), event);
  }, { passive: false });

  // Safari sends trackpad pinches as gesture events instead of wheel events.
  let initialZoom;
  viewport.addEventListener('gesturestart', event => {
    event.preventDefault();
    initialZoom = zoom;
  });
  viewport.addEventListener('gesturechange', event => {
    event.preventDefault();
    resize(initialZoom * event.scale, event);
  });

  photo.draggable = false;
  photo.onpointerdown = event => {
    if (event.button !== 0 || event.pointerType !== 'mouse') return;
    photo.setPointerCapture(event.pointerId);
    const x = viewport.scrollLeft + event.clientX;
    const y = viewport.scrollTop + event.clientY;
    photo.onpointermove = move => viewport.scrollTo(x - move.clientX, y - move.clientY);
  };
  photo.onlostpointercapture = () => { photo.onpointermove = null; };

  prev.onclick = () => showImage(current - 1);
  next.onclick = () => showImage(current + 1);
  preview.onkeydown = event => {
    if (images.length > 1 && ['ArrowLeft', 'ArrowRight'].includes(event.key)) {
      event.preventDefault();
      showImage(current + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  };
  close.onclick = () => preview.close();
  preview.onclick = event => {
    if (event.target === preview || event.target === viewport) preview.close();
  };
  window.addEventListener('resize', () => {
    if (preview.open) resize(zoom);
  });
}
