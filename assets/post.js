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
