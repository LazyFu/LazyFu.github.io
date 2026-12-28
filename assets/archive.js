const search = document.querySelector('.archive-search');
const input = search.querySelector('input');
const filter = search.querySelector('select');
const statusLine = search.querySelector('[role="status"]');
const navigation = document.querySelector('.archive-nav');

const groups = Array.from(document.querySelectorAll('.archive-group'), group => {
  const section = group.querySelector('h2').textContent;
  const posts = Array.from(group.querySelectorAll('li'), row => {
    const tags = Array.from(row.querySelectorAll('[data-tag]'), link => link.dataset.tag);
    const body = row.querySelector('template').content.textContent;
    const text = [section, row.textContent, body].join(' ').toLowerCase();
    const snippet = document.createElement('div');
    snippet.className = 'search-snippet';
    row.querySelector('.post-meta').before(snippet);
    return { row, tags, text, body, snippet };
  });
  return { group, posts };
});

function showSnippet(snippet, body, pattern) {
  snippet.replaceChildren();
  const hit = pattern.exec(body);
  if (!hit) return;

  const start = Math.max(0, hit.index - 28);
  const end = hit.index + hit[0].length + 52;
  if (start) snippet.append('…');
  // The capturing group keeps matched words at odd indices.
  body.slice(start, end).split(pattern).forEach((part, index) => {
    if (index % 2) {
      const mark = document.createElement('mark');
      mark.textContent = part;
      snippet.append(mark);
    } else snippet.append(part);
  });
  if (end < body.length) snippet.append('…');
}

function filterPosts() {
  const terms = input.value.toLowerCase().split(/\s+/).filter(Boolean);
  const escaped = terms.map(term => term.replace(/[.*+?^$()|[\]\\]/g, '\\$&'));
  const pattern = terms.length && new RegExp('(' + escaped.join('|') + ')', 'iu');
  const active = !!(terms.length || filter.value);
  navigation.hidden = active;
  let count = 0;
  for (const { group, posts } of groups) {
    let matches = 0;
    for (const { row, tags, text, body, snippet } of posts) {
      row.hidden = (filter.value && !tags.includes(filter.value)) ||
        !terms.every(term => text.includes(term));
      if (row.hidden) continue;
      matches++;
      if (pattern) showSnippet(snippet, body, pattern);
      else snippet.replaceChildren();
    }
    group.hidden = matches === 0;
    count += matches;
  }
  statusLine.textContent = !active ? '' : count ? `找到 ${count} 篇文章` : '没有匹配的文章，试试其他关键词或标签。';
}

function restoreFilter() {
  const params = new URLSearchParams(location.search);
  input.value = params.get('q') || '';
  filter.value = params.get('tag') || '';
  if (filter.selectedIndex < 0) filter.selectedIndex = 0;
  filterPosts();
}

function updateFilter() {
  const url = new URL(location.href);
  url.hash = '';
  for (const [key, value] of [['q', input.value.trim()], ['tag', filter.value]]) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  history.replaceState(null, '', url);
  filterPosts();
}

input.addEventListener('input', updateFilter);
filter.addEventListener('change', updateFilter);
window.addEventListener('pageshow', restoreFilter);
restoreFilter();
search.hidden = false;
