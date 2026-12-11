/* Renders the page from window.SITE and wires the interactions:
   project window (with #work/<id> links), section nav, copy email, theme toggle, pointer light. */
(function () {
  var S = window.SITE, root = document.documentElement;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(id) { return document.getElementById(id); }
  function all(sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function tags(list) { return '<ul class="tags">' + list.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>'; }

  var CHECK = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="6.3"/><path d="M5.4 8.2l1.8 1.8 3.5-3.7"/></svg>';
  var SPIN = '<svg class="spin" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" aria-hidden="true"><path d="M8 1.8v2.6M8 11.6v2.6M1.8 8h2.6M11.6 8h2.6M3.6 3.6l1.8 1.8M10.6 10.6l1.8 1.8M3.6 12.4l1.8-1.8M10.6 5.4l1.8-1.8"/></svg>';
  var OUT = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5l5-5M4.5 3.5h4v4"/></svg>';

  /* One colour per organisation, used for timeline tiles and sidebar ticks. */
  var ORG = { 'AHEAD': '#3d4451', 'Tech Mahindra': '#6b3fa0', 'EnsureCare.AI': '#2e7d5b', 'CMC.AI': '#a3367a', 'NeoRobotics': '#8a5a3c', 'San José State University': '#55606e' };
  var OWN = '#c62828';
  function hue(p) { if (ORG[p.org]) return ORG[p.org]; if (/coursework/i.test(p.org)) return ORG['San José State University']; return OWN; }
  /* Identity */
  $('name').textContent = S.name;
  $('role').textContent = S.role;
  $('line').innerHTML = '<b>' + esc(S.line[0]) + '</b>' + esc(S.line[1]);
  all('[data-email]').forEach(function (el) { el.textContent = S.contact.email; });
  S.contact.mailto = 'mailto:' + S.contact.email;
  all('[data-href]').forEach(function (a) { a.href = S.contact[a.getAttribute('data-href')]; });
  $('blurb').textContent = S.contact.blurb;
  $('open').textContent = S.open;

  /* Project window */
  var side = $('side'), pane = $('pane');
  side.innerHTML = S.groups.map(function (g) {
    return '<h3>' + esc(g[1]) + '</h3>' + S.projects.filter(function (p) { return p.group === g[0]; }).map(function (p) {
      return '<button type="button" class="tint" style="--c:' + hue(p) + '" data-id="' + p.id + '" aria-pressed="false">' + (p.group === 'now' ? SPIN : CHECK) + '<span>' + esc(p.name) + '</span></button>';
    }).join('');
  }).join('');

  function find(id) { return S.projects.filter(function (x) { return x.id === id; })[0]; }
  /* Sidebar order (grouped), used by the counter, prev/next and J/K. */
  var order = all('button', side).map(function (b) { return b.getAttribute('data-id'); });
  var current = null;
  /* Phones get a list that opens one project at a time ("list" mode) instead of the side-by-side window. */
  var win = document.querySelector('.win'), phone = matchMedia('(max-width: 640px)');
  function listMode(on) { win.classList.toggle('list', !!on); }

  /* Phones show the list as a row: bring the chosen one into view. (offsetLeft is not
     relative to the row, so measure against it.) */
  function align(instant) {
    var b = side.querySelector('[aria-pressed="true"]');
    if (!b || side.scrollWidth <= side.clientWidth) return;
    side.scrollTo({
      left: side.scrollLeft + b.getBoundingClientRect().left - side.getBoundingClientRect().left - 12,
      behavior: still || instant ? 'auto' : 'smooth'
    });
  }

  function show(id, quiet) {
    var p = find(id);
    if (!p) return;
    current = id;
    $('count').textContent = (order.indexOf(id) + 1) + ' / ' + order.length;
    all('button', side).forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-id') === id));
    });
    align(quiet);
    var src = p.links
      ? p.links.map(function (l) { return '<a href="' + esc(l[1]) + '" target="_blank" rel="noopener">' + esc(l[0]) + OUT + '</a>'; }).join('')
      : '<span>' + (p.code === 'company' ? 'Company code, not public' : 'Private repository') + '</span>';
    pane.classList.toggle('quiet', !!quiet);
    pane.style.setProperty('--c', hue(p));
    pane.classList.add('tint');
    pane.innerHTML = '<p class="pane-org">' + esc(p.org) + (p.year ? ' · ' + esc(p.year) : '') + '</p>' +
      '<h3>' + esc(p.name) + '</h3><p class="pane-desc">' + esc(p.desc) + '</p>' +
      '<ol class="steps">' + p.points.map(function (t, i) { return '<li style="--i:' + i + '">' + CHECK + '<span>' + esc(t) + '</span></li>'; }).join('') + '</ol>' +
      '<div class="pane-foot" style="--n:' + p.points.length + '">' +
        (p.stat ? '<div class="stat"><b>' + esc(p.stat[0]) + '</b><span>' + esc(p.stat[1]) + '</span></div>' : tags(p.tags || [])) +
        '<div class="src">' + src + '</div></div>';
  }

  /* Each project has its own link, #work/<id>. A click adds a history entry, so Back returns
     to the previous project; keyboard stepping replaces it instead of flooding history. */
  function go(id, replace) {
    if (id !== current) show(id);
    var url = '#work/' + id;
    if (location.hash !== url) history[replace ? 'replaceState' : 'pushState'](null, '', url);
  }
  function fromHash() {
    var m = /^#work\/([\w-]+)$/.exec(location.hash);
    return m && find(m[1]) ? m[1] : null;
  }
  /* Scroll to the window unless it is already on screen. */
  function toWork(top) {
    var r = $('work').getBoundingClientRect();
    if (top ? r.top > 0 && r.top < innerHeight * .5 : r.top > -40 && r.top < innerHeight * .5) return;
    $('work').scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
  }
  function step(by, replace) {
    var at = order.indexOf(current);
    go(order[(at + by + order.length) % order.length], replace);
  }

  side.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    go(b.getAttribute('data-id'));
    if (phone.matches) { listMode(false); toWork(true); }
  });
  $('back').addEventListener('click', function () {
    listMode(true);
    if (location.hash !== '#work') history.replaceState(null, '', '#work');
    toWork(true);
  });
  /* Arrow keys move through the list, like a file tree (left/right when it is a row on phones). */
  side.addEventListener('keydown', function (e) {
    var by = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!by) return;
    var list = all('button', side), at = list.indexOf(document.activeElement);
    if (at < 0) return;
    e.preventDefault();
    var next = list[Math.max(0, Math.min(list.length - 1, at + by))];
    next.focus();
    go(next.getAttribute('data-id'), true);
  });
  $('prev').addEventListener('click', function () { step(-1); });
  $('next').addEventListener('click', function () { step(1); });
  /* J and K step through projects from anywhere on the page. */
  addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented) return;
    if (e.target.closest && e.target.closest('input, textarea, select, [contenteditable]')) return;
    var by = { j: 1, k: -1 }[e.key];
    if (by) step(by, true);
  });
  /* Back/forward and typed URLs. Section links (#about) leave the project alone. A hash
     change fires popstate and then hashchange, so only the second one scrolls. */
  function route(scroll) {
    var id = fromHash();
    if (!id && location.hash && location.hash !== '#work') return;
    if ((id || S.projects[0].id) !== current) show(id || S.projects[0].id);
    listMode(!id);
    if (scroll && id) toWork();
  }
  addEventListener('popstate', function () { route(false); });
  addEventListener('hashchange', function () { route(true); });

  var first = fromHash();
  show(first || S.projects[0].id, true);
  listMode(!first);
  if (first) $('work').scrollIntoView({ block: 'start' });
  /* Web fonts change the tab widths after the first layout, so line the row up again. */
  if (document.fonts) document.fonts.ready.then(function () { align(true); });

  /* Experience */
  /* Experience as a first-person timeline, with school in its place. */
  var said = function (t) { return 'I ' + t.charAt(0).toLowerCase() + t.slice(1); };
  var rows = S.jobs.map(function (j) {
    return { when: j.when, title: j.title, org: j.org, tags: j.tags, projects: j.projects,
      text: j.what ? said(j.what) : 'I’m joining ' + j.org + ' as an ' + j.title + ' in January 2027.' };
  });
  var at = rows.findIndex(function (r) { return r.org === 'CMC.AI'; });
  rows.splice(at < 0 ? rows.length : at, 0, { when: 'Dec 2025', title: 'B.S. Data Science', org: 'San José State University', text: 'I graduated with a B.S. in Data Science.' });
  var INI = { 'AHEAD': 'AH', 'Tech Mahindra': 'TM', 'EnsureCare.AI': 'EC', 'CMC.AI': 'CM', 'NeoRobotics': 'NR', 'San José State University': 'SJ' };
  function initials(org) { return INI[org] || org.slice(0, 2).toUpperCase(); }
  $('exp').innerHTML = rows.map(function (j, k) {
    return '<div class="ent' + (k === 0 ? ' now' : '') + '" style="--c:' + (ORG[j.org] || OWN) + '"><span class="yr">' + esc(j.when.replace('Starting ', 'From ')) + '</span>' +
      '<span class="rail" aria-hidden="true"></span><span class="tilew"><span class="tile" aria-hidden="true">' + esc(initials(j.org)) + '</span></span><div class="txt">' +
      '<h3>' + esc(j.title) + '<span> · ' + esc(j.org) + '</span></h3><p>' + esc(j.text) + '</p>' + (j.tags ? tags(j.tags) : '') +
      (j.projects ? '<p class="job-work">' + j.projects.map(function (id) {
        return '<a href="#work/' + id + '" data-open="' + id + '">' + CHECK + esc(find(id).name) + '</a>';
      }).join('') + '</p>' : '') + '</div></div>';
  }).join('');
  /* A job's project links open that project in the window above. */
  $('exp').addEventListener('click', function (e) {
    var a = e.target.closest('[data-open]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    var id = a.getAttribute('data-open');
    go(id);
    listMode(false);
    toWork();
    var b = side.querySelector('[data-id="' + id + '"]');
    if (b) b.focus({ preventScroll: true });
  });

  /* About: the first sentence of each paragraph carries the weight, the rest steps back. */
  $('say').innerHTML = S.about.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('');
  $('facts').innerHTML = S.facts.filter(function (f) { return f[0] !== 'Outside work'; }).map(function (f) {
    return '<div><dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd></div>';
  }).join('');
  var hob = S.facts.filter(function (f) { return f[0] === 'Outside work'; })[0];
  $('hobby').textContent = hob ? hob[1] + '.' : '';

  /* Copy email. If the clipboard is refused, select the address so it can be copied by hand. */
  all('[data-copy]').forEach(function (btn) {
    var tip = btn.getAttribute('data-tip');
    btn.addEventListener('click', function () {
      function done() {
        btn.setAttribute('data-tip', 'Copied');
        setTimeout(function () { btn.setAttribute('data-tip', tip); }, 1600);
      }
      function select() {
        var r = document.createRange();
        r.selectNodeContents($('mail'));
        var sel = getSelection();
        sel.removeAllRanges();
        sel.addRange(r);
        $('mail').scrollIntoView({ block: 'center' });
      }
      try { navigator.clipboard.writeText(S.contact.email).then(done, select); } catch (err) { select(); }
    });
  });

  /* Theme toggle. No saved choice means follow the system. */
  var themeBtn = $('theme'), system = matchMedia('(prefers-color-scheme: dark)');
  function isDark() {
    var t = root.getAttribute('data-theme');
    return t ? t === 'dark' : system.matches;
  }
  function label() {
    themeBtn.setAttribute('aria-label', isDark() ? 'Switch to light theme' : 'Switch to dark theme');
    themeBtn.setAttribute('aria-pressed', String(isDark()));
  }
  themeBtn.addEventListener('click', function () {
    var next = isDark() ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    label();
  });
  if (system.addEventListener) system.addEventListener('change', label);
  label();

  /* Section nav: the active one is the last section whose top has passed 40% of the screen. */
  var links = all('.nav a'), secs = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  var queued = false;
  function track() {
    queued = false;
    var at = 0, edge = window.innerHeight * .4, i;
    for (i = 0; i < secs.length; i++) if (secs[i].getBoundingClientRect().top < edge) at = i;
    var doc = document.scrollingElement || document.documentElement;
    if (window.scrollY + window.innerHeight > doc.scrollHeight - 4) at = secs.length - 1;
    links.forEach(function (a, k) {
      a.classList.toggle('on', k === at);
      if (k === at) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  addEventListener('scroll', function () { if (!queued) { queued = true; requestAnimationFrame(track); } }, { passive: true });
  addEventListener('resize', track);
  track();

  /* A soft light follows the pointer (visible in the dark theme only). */
  var lit = false, mx = 0, my = 0;
  addEventListener('pointermove', function (e) {
    if (e.pointerType === 'touch') return;
    mx = e.clientX; my = e.clientY;
    if (lit) return;
    lit = true;
    requestAnimationFrame(function () {
      lit = false;
      root.style.setProperty('--mx', mx + 'px');
      root.style.setProperty('--my', my + 'px');
    });
  });
})();
