/* SPEECH TRACE — shared quote wall / idea library UI */
(function (root, doc) {
  'use strict';

  const DATA = root.SpeechQuotes;
  const STORAGE_KEY = 'speech-trace-lang';

  const UI = {
    zh: {
      wall: '金句墙',
      index: '观点索引',
      expand: '展开金句',
      collapse: '收起金句',
      count: (n) => '金句墙 · ' + pad(n) + ' 条',
      copy: '复制引用',
      copied: '已复制 ✓',
      copyFail: '复制失败',
      search: '搜索金句、主题或演讲…',
      allTopics: '全部主题',
      allTalks: '全部演讲',
      gridView: '卡片',
      listView: '列表',
      result: (n) => '共 ' + pad(n) + ' 条观点',
      empty: '没有匹配的金句，试试别的关键词。',
      source: '出自',
      back: '返回演讲档案',
      libraryTitle: '观点',
      libraryLead: '把每场演讲里最值得记住的句子，按主题重新排列。',
      allIdeas: '全部观点',
      date: '日期',
      theme: '主题',
      talk: '演讲',
      clear: '清除筛选'
    },
    en: {
      wall: 'Quote wall',
      index: 'Idea index',
      expand: 'Show quotes',
      collapse: 'Hide quotes',
      count: (n) => 'Quote wall · ' + pad(n),
      copy: 'Copy quote',
      copied: 'Copied ✓',
      copyFail: 'Copy failed',
      search: 'Search quotes, topics or talks…',
      allTopics: 'All topics',
      allTalks: 'All talks',
      gridView: 'Cards',
      listView: 'List',
      result: (n) => pad(n) + ' ideas',
      empty: 'No matching quotes. Try another keyword.',
      source: 'From',
      back: 'Back to talk archive',
      libraryTitle: 'Idea',
      libraryLead: 'The lines worth remembering from every talk, rearranged by theme.',
      allIdeas: 'All ideas',
      date: 'Date',
      theme: 'Topic',
      talk: 'Talk',
      clear: 'Clear filters'
    }
  };

  function pad(n) { return String(n).padStart(2, '0'); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[c]);
  }

  let lang = (function () {
    try { return localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'zh'; }
    catch (e) { return 'zh'; }
  })();

  function t() { return UI[lang]; }
  function isEn() { return lang === 'en'; }
  function L(zh, en) { return isEn() ? en : zh; }

  /* ---------- data helpers ---------- */
  function quoteText(q) { return isEn() ? q.en : q.zh; }
  function quoteTopic(q) { return isEn() ? q.topicEn : q.topic; }
  function quoteContext(q) { return isEn() ? q.contextEn : q.context; }
  function talkTitle(id) {
    const talk = DATA.talks[id];
    if (!talk) return '';
    return isEn() ? talk.titleEn : talk.title;
  }
  function talkShort(id) {
    const talk = DATA.talks[id];
    if (!talk) return '';
    return isEn() ? talk.shortEn : talk.shortZh;
  }
  function byTalk(talkId) { return DATA.quotes.filter((q) => q.talkId === talkId); }

  function citation(q) {
    const line = quoteText(q);
    const title = talkTitle(q.talkId);
    const speaker = isEn() ? DATA.speaker.en : DATA.speaker.zh;
    if (isEn()) return '"' + line + '"\n— ' + speaker + ', "' + title + '", ' + q.date;
    return '「' + line + '」\n—— ' + speaker + '《' + title + '》' + q.date;
  }

  function copyText(text) {
    if (navigator.clipboard && root.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise((resolve, reject) => {
      const ta = doc.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;left:-9999px;top:0;';
      doc.body.appendChild(ta);
      ta.select();
      try {
        const ok = doc.execCommand('copy');
        doc.body.removeChild(ta);
        ok ? resolve() : reject(new Error('copy failed'));
      } catch (e) {
        doc.body.removeChild(ta);
        reject(e);
      }
    });
  }

  /* ---------- quote item markup ---------- */
  function quoteItem(q, opts) {
    opts = opts || {};
    const compact = !!opts.compact;
    return ''
      + '<figure class="quote-item' + (compact ? ' quote-item--compact' : '') + '" data-quote-id="' + esc(q.id) + '">'
      +   '<span class="quote-item__mark" aria-hidden="true">❝</span>'
      +   '<blockquote class="quote-item__text">' + esc(quoteText(q)) + '</blockquote>'
      +   '<figcaption class="quote-item__foot">'
      +     '<span class="quote-item__topic">#' + esc(quoteTopic(q)) + '</span>'
      +     '<span class="quote-item__ctx">' + esc(quoteContext(q)) + '</span>'
      +     '<button class="quote-copy" type="button" data-copy="' + esc(q.id) + '" aria-label="' + esc(t().copy) + '">' + esc(t().copy) + '</button>'
      +   '</figcaption>'
      +   '<div class="quote-item__source"><span>' + esc(t().source) + '</span> · ' + esc(talkShort(q.talkId)) + ' · ' + esc(q.date) + '</div>'
      + '</figure>';
  }

  function indexView(quotes) {
    const groups = [];
    quotes.forEach((q) => {
      const key = q.topic;
      let g = groups.find((x) => x.key === key);
      if (!g) { g = { key: key, en: q.topicEn, items: [] }; groups.push(g); }
      g.items.push(q);
    });
    return '<div class="quote-index">' + groups.map((g) => ''
      + '<div class="quote-index__group">'
      +   '<h4 class="quote-index__topic">#' + esc(isEn() ? g.en : g.key) + '<sup>' + pad(g.items.length) + '</sup></h4>'
      +   '<ul>' + g.items.map((q) => '<li><span>' + esc(quoteText(q)) + '</span><button class="quote-copy quote-copy--mini" type="button" data-copy="' + esc(q.id) + '" aria-label="' + esc(t().copy) + '">' + esc(t().copy) + '</button></li>').join('') + '</ul>'
      + '</div>').join('') + '</div>';
  }

  /* ---------- mount records ---------- */
  const mounts = [];

  function bindCopy(scope) {
    scope.querySelectorAll('[data-copy]').forEach((btn) => {
      if (btn.__quoteBound) return;
      btn.__quoteBound = true;
      btn.addEventListener('click', () => {
        const q = DATA.quotes.find((x) => x.id === btn.dataset.copy);
        if (!q) return;
        const label = btn.textContent;
        copyText(citation(q)).then(() => {
          btn.textContent = t().copied;
          btn.classList.add('is-copied');
        }).catch(() => {
          btn.textContent = t().copyFail;
        }).finally(() => {
          window.setTimeout(() => { btn.textContent = label; btn.classList.remove('is-copied'); }, 1800);
        });
      });
    });
  }

  /* ---------- card mode ---------- */
  function mountCard(el, talkId) {
    const quotes = byTalk(talkId);
    if (!quotes.length) return;

    const state = { open: false, view: 'wall' };

    function render() {
      el.className = 'quotes-block';
      el.innerHTML = ''
        + '<button class="quotes-toggle" type="button" aria-expanded="' + state.open + '">'
        +   '<span class="quotes-toggle__mark" aria-hidden="true">✳</span>'
        +   '<span class="quotes-toggle__label">' + esc(t().count(quotes.length)) + '</span>'
        +   '<span class="quotes-toggle__hint">' + esc(state.open ? t().collapse : t().expand) + '</span>'
        +   '<span class="quotes-toggle__arrow" aria-hidden="true">' + (state.open ? '↑' : '↓') + '</span>'
        + '</button>'
        + '<div class="quotes-block__panel"' + (state.open ? '' : ' hidden') + '>'
        +   '<div class="quotes-tabs" role="tablist">'
        +     '<button type="button" class="' + (state.view === 'wall' ? 'is-active' : '') + '" data-view="wall" role="tab" aria-selected="' + (state.view === 'wall') + '">' + esc(t().wall) + '</button>'
        +     '<button type="button" class="' + (state.view === 'index' ? 'is-active' : '') + '" data-view="index" role="tab" aria-selected="' + (state.view === 'index') + '">' + esc(t().index) + '</button>'
        +   '</div>'
        +   '<div class="quotes-view quotes-view--wall"' + (state.view === 'wall' ? '' : ' hidden') + '>' + quotes.map((q) => quoteItem(q)).join('') + '</div>'
        +   '<div class="quotes-view quotes-view--index"' + (state.view === 'index' ? '' : ' hidden') + '>' + indexView(quotes) + '</div>'
        + '</div>';

      const tgl = el.querySelector('.quotes-toggle');
      const pnl = el.querySelector('.quotes-block__panel');
      tgl.addEventListener('click', () => {
        state.open = pnl.hidden;
        pnl.hidden = !state.open;
        tgl.setAttribute('aria-expanded', String(state.open));
        tgl.querySelector('.quotes-toggle__hint').textContent = state.open ? t().collapse : t().expand;
        tgl.querySelector('.quotes-toggle__arrow').textContent = state.open ? '↑' : '↓';
      });
      el.querySelectorAll('.quotes-tabs button').forEach((tab) => {
        tab.addEventListener('click', () => {
          state.view = tab.dataset.view;
          el.querySelectorAll('.quotes-tabs button').forEach((b) => {
            const on = b === tab;
            b.classList.toggle('is-active', on);
            b.setAttribute('aria-selected', String(on));
          });
          const showWall = state.view === 'wall';
          el.querySelector('.quotes-view--wall').hidden = !showWall;
          el.querySelector('.quotes-view--index').hidden = showWall;
        });
      });
      bindCopy(el);
    }

    render();
    mounts.push({ el: el, type: 'card', render: render });
  }

  /* ---------- library mode ---------- */
  function mountLibrary(el) {
    const topics = DATA.topics;
    const talks = ['talk-05', 'talk-04', 'talk-03', 'talk-02', 'talk-01'];
    const state = { q: '', topic: 'all', talk: 'all', layout: 'grid' };

    function filtered() {
      const term = state.q.trim().toLowerCase();
      return DATA.quotes.filter((item) => {
        if (state.topic !== 'all' && item.topic !== state.topic) return false;
        if (state.talk !== 'all' && item.talkId !== state.talk) return false;
        if (!term) return true;
        const hay = [
          item.zh, item.en, item.topic, item.topicEn, item.context, item.contextEn,
          talkTitle(item.talkId), item.date
        ].join(' ').toLowerCase();
        return hay.indexOf(term) !== -1;
      });
    }

    function shell() {
      el.className = 'quotes-library';
      el.innerHTML = ''
        + '<div class="quotes-toolbar">'
        +   '<label class="quotes-searchbox">'
        +     '<span aria-hidden="true">⌕</span>'
        +     '<input type="search" class="quotes-search" value="' + esc(state.q) + '" placeholder="' + esc(t().search) + '" aria-label="' + esc(t().search) + '" />'
        +   '</label>'
        +   '<div class="quotes-viewswitch" role="group" aria-label="view">'
        +     '<button type="button" data-layout="grid" class="' + (state.layout === 'grid' ? 'is-active' : '') + '">' + esc(t().gridView) + '</button>'
        +     '<button type="button" data-layout="list" class="' + (state.layout === 'list' ? 'is-active' : '') + '">' + esc(t().listView) + '</button>'
        +   '</div>'
        + '</div>'
        + '<div class="quotes-chiprows">'
        +   '<div class="quotes-chiprow"><span class="quotes-chiprow__label">' + esc(t().theme) + '</span><div class="quotes-chips" data-group="topic">'
        +     chip('topic', 'all', t().allTopics) + topics.map((tp) => chip('topic', tp.zh, '#' + (isEn() ? tp.en : tp.zh))).join('')
        +   '</div></div>'
        +   '<div class="quotes-chiprow"><span class="quotes-chiprow__label">' + esc(t().talk) + '</span><div class="quotes-chips" data-group="talk">'
        +     chip('talk', 'all', t().allTalks) + talks.map((id) => chip('talk', id, talkShort(id))).join('')
        +   '</div></div>'
        + '</div>'
        + '<div class="quotes-results">'
        +   '<p class="quotes-result">' + esc(t().result(filtered().length)) + '</p>'
        +   '<button type="button" class="quotes-clear">' + esc(t().clear) + '</button>'
        + '</div>'
        + '<div class="quotes-grid" data-layout="' + state.layout + '"></div>'
        + '<p class="quotes-empty" hidden>' + esc(t().empty) + '</p>';

      const search = el.querySelector('.quotes-search');
      search.addEventListener('input', () => { state.q = search.value; paint(); });
      el.querySelectorAll('.quotes-chips button').forEach((btn) => {
        btn.addEventListener('click', () => {
          state[btn.dataset.group] = btn.dataset.value;
          el.querySelectorAll('.quotes-chips button[data-group="' + btn.dataset.group + '"]').forEach((b) => {
            b.classList.toggle('is-active', b === btn);
          });
          paint();
        });
      });
      el.querySelectorAll('.quotes-viewswitch button').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.layout = btn.dataset.layout;
          el.querySelectorAll('.quotes-viewswitch button').forEach((b) => b.classList.toggle('is-active', b === btn));
          el.querySelector('.quotes-grid').dataset.layout = state.layout;
        });
      });
      el.querySelector('.quotes-clear').addEventListener('click', () => {
        state.q = ''; state.topic = 'all'; state.talk = 'all';
        search.value = '';
        el.querySelectorAll('.quotes-chips button').forEach((b) => {
          b.classList.toggle('is-active', b.dataset.value === 'all');
        });
        paint();
      });
    }

    function chip(group, value, label) {
      const on = state[group] === value;
      return '<button type="button" class="quotes-chip' + (on ? ' is-active' : '') + '" data-group="' + group + '" data-value="' + esc(value) + '">' + esc(label) + '</button>';
    }

    function paint() {
      const list = filtered();
      const grid = el.querySelector('.quotes-grid');
      grid.innerHTML = list.map((q) => quoteItem(q)).join('');
      el.querySelector('.quotes-result').textContent = t().result(list.length);
      el.querySelector('.quotes-empty').hidden = list.length !== 0;
      bindCopy(grid);
    }

    shell();
    paint();
    mounts.push({ el: el, type: 'library', render: function () { shell(); paint(); } });
  }

  /* ---------- generic static i18n (for standalone pages) ---------- */
  function applyStaticI18N(dict) {
    const records = [];
    const walker = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const tag = node.parentNode && node.parentNode.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE') continue;
      if (node.textContent.trim()) records.push({ node: node, original: node.textContent });
    }
    records.forEach(({ node, original }) => {
      if (lang === 'zh') { node.textContent = original; return; }
      const trimmed = original.trim();
      const translated = dict[trimmed];
      node.textContent = translated ? original.replace(trimmed, translated) : original;
    });
  }

  /* ---------- public API ---------- */
  const API = {
    getLang: function () { return lang; },
    syncLang: function (next) {
      lang = next === 'en' ? 'en' : 'zh';
      doc.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
    },
    initLanguage: function (options) {
      options = options || {};
      const dict = options.dict || {};
      function apply(next) {
        API.syncLang(next);
        try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* noop */ }
        doc.querySelectorAll('.lang-switch button').forEach((b) => {
          b.classList.toggle('is-active', b.dataset.lang === lang);
        });
        applyStaticI18N(dict);
        API.refresh();
      }
      doc.querySelectorAll('.lang-switch button').forEach((button) => {
        button.addEventListener('click', () => apply(button.dataset.lang));
      });
      apply(lang);
    },
    applyStaticI18N: applyStaticI18N,
    mountCards: function (root) {
      (root || doc).querySelectorAll('[data-quotes-for]').forEach((el) => mountCard(el, el.dataset.quotesFor));
    },
    mountLibrary: function (el) { if (el) mountLibrary(el); },
    refresh: function () { mounts.forEach((m) => m.render()); },
    citation: citation,
    quotes: function () { return DATA.quotes; }
  };

  root.QuotesUI = API;

  doc.addEventListener('speechtrace:langchange', (event) => {
    API.syncLang(event.detail && event.detail.lang);
    API.refresh();
  });
})(typeof window !== 'undefined' ? window : globalThis, document);
