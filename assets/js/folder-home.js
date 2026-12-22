/* 홈 화면: 폴더 탐색, 검색, 주제 모아 보기 */
(() => {
  const $ = (id) => document.getElementById(id);
  const data = JSON.parse($('fh-data').textContent);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const folders = new Map();

  (function walk(list, up) {
    list.forEach((f) => {
      folders.set(f.id, f);
      f.trail = up ? [...up.trail, f] : [f];
      walk(f.children, f);
    });
  })(data.folders, null);

  const inFolder = (f) => {
    const list = data.posts.filter((p) => p.folder === f.id || p.folder?.startsWith(`${f.id}-`));
    return f.order === 'lecture'
      ? list.sort((a, b) => (a.lecture ?? Infinity) - (b.lecture ?? Infinity))
      : list;
  };

  const counts = new Map();
  data.posts.forEach((p) => p.tags.forEach((t) => counts.set(t, (counts.get(t) || 0) + 1)));
  const topics = [...counts].filter((t) => t[1] > 1).sort((a, b) => b[1] - a[1]).slice(0, 8);

  let query = '';
  let topic = '';
  let current = null;
  let bodies = null;

  /* 본문 검색 자료는 검색을 시작할 때 한 번만 받습니다. */
  const loadBodies = () => {
    if (bodies) return;
    bodies = new Map();
    fetch(data.search)
      .then((r) => r.json())
      .then((list) => {
        list.forEach((p) => bodies.set(p.url, p.content.toLowerCase()));
        if (query) draw();
      })
      .catch(() => {});
  };

  const mark = (text) => {
    const words = query.trim();
    const at = words ? text.toLowerCase().indexOf(words.toLowerCase()) : -1;
    if (at < 0) return esc(text);
    const end = at + words.length;
    return `${esc(text.slice(0, at))}<mark>${esc(text.slice(at, end))}</mark>${esc(text.slice(end))}`;
  };

  const no = (p) => (p.lecture ? `<b class="fh-no">${esc(p.lecture)}강</b>` : '');

  const row = (p) => {
    const f = folders.get(p.folder);
    const path = f ? `<a href="#${f.id}">${f.trail.map((x) => esc(x.name)).join(' / ')}</a> · ` : '';
    const tags = p.tags.length ? ` · ${p.tags.map(mark).join(', ')}` : '';
    return `<article class="fh-row"><h3>${no(p)}<a href="${esc(p.url)}">${mark(p.title)}</a></h3>
      <p>${mark(p.summary)}</p><small>${path}${p.date}${tags}</small></article>`;
  };

  const card = (f) => {
    const list = inFolder(f);
    const subs = f.children.filter((c) => c.count);
    const sheet = subs.length
      ? subs.map((c) => `<a class="fh-sub" href="#${c.id}"><span class="fd-icon"></span>${esc(c.name)}<small>${c.count}</small></a>`)
      : list.slice(0, 3).map((p) => `<a href="${esc(p.url)}">${no(p)}${esc(p.title)}</a>`);
    const more = !subs.length && list.length > 3 ? `<a class="fh-more" href="#${f.id}">나머지 ${list.length - 3}개 보기</a>` : '';
    return `<section class="fh-card"><h3><a href="#${f.id}">${esc(f.name)}</a><small>글 ${f.count}개</small></h3>
      <div class="fh-sheet">${sheet.join('')}${more}</div></section>`;
  };

  const cards = (list) => `<div class="fh-cards">${list.filter((f) => f.count).map(card).join('')}</div>`;
  const empty = (text) => `<div class="fh-empty">${text}<br><a href="#">전체 폴더 보기</a></div>`;

  const series = () =>
    (data.series || [])
      .map((s) => {
        const list = s.posts.map((u) => data.posts.find((p) => p.url === data.base + u)).filter(Boolean);
        return list.length > 1
          ? `<section class="fh-series"><h3>순서대로 읽기: ${esc(s.name)}</h3><ol>${list
              .map((p) => `<li><a href="${esc(p.url)}">${esc(p.title)}</a></li>`)
              .join('')}</ol></section>`
          : '';
      })
      .join('');

  function results() {
    const words = query.trim().toLowerCase();
    const list = data.posts.filter((p) => {
      if (topic && !p.tags.includes(topic)) return false;
      const path = folders.get(p.folder)?.trail.map((f) => f.name).join(' ') || '';
      const text = [p.title, p.summary, path, ...p.tags].join(' ').toLowerCase();
      return text.includes(words) || bodies?.get(p.url)?.includes(words);
    });
    const title = topic ? esc(topic) : '검색 결과';
    const what = words ? `‘${esc(query.trim())}’에 맞는 ` : '';
    return `<h2>${title}</h2><p class="fh-desc">${what}글 ${list.length}개</p>${
      list.map(row).join('') || empty('맞는 글이 없습니다. 다른 낱말로 찾거나 폴더에서 골라 보세요.')
    }`;
  }

  function folder(f) {
    const up = f.trail.slice(0, -1).map((x) => `<a href="#${x.id}">${esc(x.name)}</a> / `).join('');
    const subs = f.children.some((c) => c.count);
    const own = subs ? data.posts.filter((p) => p.folder === f.id) : inFolder(f);
    return `<nav class="fh-crumb" aria-label="현재 위치"><a href="#">전체 글</a> / ${up}${esc(f.name)}</nav>
      <h2>${esc(f.name)}</h2><p class="fh-desc">${esc(f.desc)}</p>
      ${subs ? cards(f.children) : ''}${own.map(row).join('')}${f.count ? '' : empty('아직 글이 없습니다.')}`;
  }

  function draw() {
    const searching = query.trim() || topic;
    $('fh-clear').hidden = !query && !topic;
    $('fh-topics').innerHTML = topics
      .map(([t, n]) => `<button type="button" data-topic="${esc(t)}" aria-pressed="${t === topic}">${esc(t)} ${n}</button>`)
      .join('');
    document.querySelectorAll('.folder-tree a').forEach((a) => {
      a.classList.toggle('active', !searching && a.dataset.folder === current?.id);
    });
    document.querySelector('#sidebar .nav-item')?.classList.toggle('active', !searching && !current);
    $('fh-view').innerHTML = searching
      ? results()
      : current
        ? folder(current)
        : data.folders
            .filter((f) => f.count)
            .map((f) => `<section class="fh-group"><h2><a href="#${f.id}">${esc(f.name)}</a></h2><p class="fh-desc">${esc(f.desc)}</p>${cards(f.children.length ? f.children : [f])}</section>`)
            .join('') + series();
  }

  function reset() {
    query = topic = '';
    $('fh-q').value = '';
  }

  function route() {
    current = folders.get(location.hash.slice(1)) || null;
    draw();
  }

  $('fh-q').addEventListener('focus', loadBodies);
  $('fh-q').addEventListener('input', (e) => {
    query = e.target.value;
    loadBodies();
    draw();
  });
  $('fh-clear').addEventListener('click', () => {
    reset();
    draw();
    $('fh-q').focus();
  });
  $('fh-topics').addEventListener('click', (e) => {
    const t = e.target.closest('button')?.dataset.topic;
    if (!t) return;
    topic = topic === t ? '' : t;
    draw();
    [...document.querySelectorAll('[data-topic]')].find((b) => b.dataset.topic === t)?.focus();
  });

  /* 폴더 링크는 같은 페이지 안에서 바꾸고, 휴대폰에서는 사이드바를 닫습니다. */
  document.addEventListener('click', (e) => {
    const a = e.target.closest('#folder-home a[href^="#"], .folder-tree a');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    const hash = a.hash;
    if (location.hash !== hash) history.pushState(null, '', hash || location.pathname);
    reset();
    route();
    if (document.body.hasAttribute('sidebar-display')) $('mask')?.click();
    if (a.closest('#fh-view') || innerWidth < 992) $('fh-view').scrollIntoView();
  });
  addEventListener('popstate', () => {
    reset();
    route();
  });
  route();
})();
