/* SPEECH TRACE — idea library page bootstrap */
(function () {
  'use strict';

  const I18N = {
    '跳到主要内容': 'Skip to main content',
    '周鹏的演讲档案': 'Zhou Peng · Talk Archive',
    '关于讲者': 'About the Speaker',
    '演讲档案': 'Talk Archive',
    '观点库': 'Idea Library',
    '主题脉络': 'Theme Thread',
    '商务合作': 'Business',
    '展开菜单': 'Open menu',
    '收起菜单': 'Close menu',
    '观点': 'Idea ',
    '库': 'Library',
    '把每场演讲里最值得记住的句子，按主题重新排列。': 'The lines worth remembering from every talk, rearranged by theme.',
    '金句墙用来读，观点索引用来找，引用卡片用来带走。': 'Read them on the quote wall, find them in the idea index, take them as citation cards.',
    '条观点': 'ideas',
    '个主题': 'topics',
    '场演讲': 'talks',
    '← 返回演讲档案': '← Back to talk archive',
    '下一场，现场见。': 'See you at the next one.',
    '回到顶部': 'Back to top',
    '© 2026 周鹏 ·「老周聊架构」': '© 2026 Zhou Peng · “Laozhou on Architecture”',
    'SHENZHEN, CHINA · 演讲档案 01—05': 'SHENZHEN, CHINA · Talk archive 01—05'
  };

  /* mobile menu */
  const menuToggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('nav');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? '收起菜单' : '展开菜单');
    });
    nav.querySelectorAll('.nav__link').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* quote count in hero */
  const countEl = document.getElementById('hero-quote-count');
  if (countEl && window.SpeechQuotes) {
    countEl.textContent = String(window.SpeechQuotes.quotes.length).padStart(2, '0');
  }

  /* mount library */
  if (window.QuotesUI) {
    window.QuotesUI.mountLibrary(document.getElementById('quotes-app'));
    window.QuotesUI.initLanguage({ dict: I18N });
  }

  /* keep document title in sync with language */
  function syncTitle() {
    const en = window.QuotesUI && window.QuotesUI.getLang() === 'en';
    document.title = en ? 'Idea Library · Zhou Peng’s Talk Archive' : '观点库 · 周鹏的演讲档案';
  }
  document.querySelectorAll('.lang-switch button').forEach((b) => {
    b.addEventListener('click', () => window.setTimeout(syncTitle, 0));
  });
  syncTitle();
})();
