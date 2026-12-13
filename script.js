/* SPEECH TRACE — interactions */
(function () {
  'use strict';

  /* ---------- mobile menu ---------- */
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
        menuToggle.setAttribute('aria-label', '展开菜单');
      });
    });
  }

  /* ---------- active nav link ---------- */
  const navLinks = Array.from(document.querySelectorAll('.nav__link'));
  const sections = navLinks
    .filter((link) => (link.getAttribute('href') || '').startsWith('#'))
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  let ticking = false;
  function updateActiveNav() {
    const marker = window.scrollY + 140;
    let current = null;
    sections.forEach((section) => {
      if (section.offsetTop <= marker && section.offsetTop + section.offsetHeight > marker) {
        current = section.id;
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === '#' + current);
    });
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateActiveNav);
    }
  }, { passive: true });
  updateActiveNav();

  /* ---------- hero gallery carousel ---------- */
  const gallery = document.querySelector('.hero__gallery');
  if (gallery) {
    const slides = Array.from(gallery.querySelectorAll('.gallery-slide'));
    const dotsBox = document.getElementById('gallery-dots');
    const counter = document.getElementById('gallery-counter');
    const prevBtn = document.getElementById('gallery-prev');
    const nextBtn = document.getElementById('gallery-next');
    const galleryReduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pad2 = (n) => String(n).padStart(2, '0');
    let active = 0;
    let timer = null;

    const dots = slides.map((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'gallery-dot';
      dot.setAttribute('aria-label', '查看第 ' + (i + 1) + ' 张现场照片');
      dot.addEventListener('click', () => { goTo(i); restart(); });
      dotsBox?.appendChild(dot);
      return dot;
    });

    function render() {
      const total = slides.length;
      slides.forEach((slide, i) => {
        let offset = (i - active + total) % total;
        if (offset > total / 2) offset -= total;
        slide.classList.toggle('is-active', offset === 0);
        slide.classList.toggle('is-prev', offset === -1);
        slide.classList.toggle('is-next', offset === 1);
        slide.setAttribute('aria-hidden', offset === 0 ? 'false' : 'true');
      });
      dots.forEach((dot, i) => dot.classList.toggle('is-active', i === active));
      if (counter) counter.textContent = pad2(active + 1) + ' — ' + pad2(total);
    }

    function goTo(index) {
      active = (index + slides.length) % slides.length;
      render();
    }
    function next() { goTo(active + 1); }
    function prev() { goTo(active - 1); }
    function start() {
      if (!galleryReduce && !timer) timer = window.setInterval(next, 3200);
    }
    function stop() {
      if (timer) { window.clearInterval(timer); timer = null; }
    }
    function restart() { stop(); start(); }

    prevBtn?.addEventListener('click', () => { prev(); restart(); });
    nextBtn?.addEventListener('click', () => { next(); restart(); });
    gallery.addEventListener('mouseenter', stop);
    gallery.addEventListener('mouseleave', start);
    gallery.addEventListener('focusin', stop);
    gallery.addEventListener('focusout', start);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop(); else start();
    });

    render();
    start();
  }

  /* ---------- scroll reveal ---------- */
  const revealTargets = document.querySelectorAll(
    '.section-head, .about__prose, .about__facts, .stat, .talk-card, .thread__head, .thread__rail li'
  );
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if ('IntersectionObserver' in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    revealTargets.forEach((el) => {
      el.classList.add('reveal');
      revealObserver.observe(el);
    });
  }

  /* ---------- language switch ---------- */
  const I18N = {
    '跳到主要内容': 'Skip to main content',
    '周鹏的演讲档案': 'Zhou Peng · Talk Archive',
    '关于讲者': 'About the Speaker',
    '演讲档案': 'Talk Archive',
    '观点库': 'Idea Library',
    '主题脉络': 'Theme Thread',
    '商务合作': 'Business',
    '商务': 'Business ',
    '合作': 'Collaboration',
    '技术分享、活动共建、品牌合作，': 'For talks, event collaborations, and brand partnerships, ',
    '欢迎联系。': 'get in touch.',
    '扫二维码，添加我为朋友。': 'Scan the QR code to add me on WeChat.',
    '一起把复杂的技术问题讲清楚。': 'Let’s make complex technical problems clear together.',
    '邮箱': 'Email',
    '作品集': 'Portfolio',
    '微信': 'WeChat',
    'RiemannChow': 'RiemannChow',
    '长期欢迎交流云原生、Agent 工程与技术社区共建。': 'Always open to conversations about cloud native, Agent engineering, and tech community building.',
    '最近一场': 'Latest',
    '深圳 11.28': 'Shenzhen 11.28',
    '深圳 12.12': 'Shenzhen 12.12',
    '看回顾 ↗': 'View recap ↗',
    '现场影像': 'On-site',
    '浏览 05 场演讲': 'Browse 05 talks',
    '浏览 06 场演讲': 'Browse 06 talks',
    '认识作者': 'About the author',
    '数据治理': 'Data governance',
    '向下翻阅': 'Scroll down',
    '关于': 'About ',
    '讲者': 'the Speaker',
    '我叫周鹏，公众号「': 'I am Zhou Peng, creator of the ',
    '老周聊架构': 'Laozhou on Architecture',
    '」主理人，腾讯云架构师深圳同盟理事，AAIF Organizer。': ' column, and a council member of the Tencent Cloud Architect Shenzhen Alliance, an AAIF Organizer.',
    '常驻深圳，长期关注分布式系统、云原生架构、可观测性，以及这两年最让人着迷的 Agent 工程化。相比“新概念”，我更在意它能不能跑在生产环境里：为什么错、怎么定位、如何重构。': 'Based in Shenzhen, I focus on distributed systems, cloud-native architecture, observability, and—most recently—the engineering of agents. More than buzzwords, I care whether things hold up in production: why they fail, how to locate the problem, and how to rebuild.',
    '从 2026 年 5 月到 12 月，我把在社区和峰会现场讲过的话题留在这里——有硬核的底层存储设计，有辩论桌上的数据开放之问，也有多智能体从上下文膨胀到精准编排的一手实践。': 'From May to December 2026, I kept the topics I presented at community meetups and summits here—deep dives into storage internals, debates on data sharing, hands-on practice in taking multi-agent systems from context bloat to precise orchestration, and building an agent collaboration fabric over MQTT.',
    '往下看完整演讲档案': 'See the full talk archive',
    '身份': 'Role',
    '「老周聊架构」主理人': 'Creator of “Laozhou on Architecture”',
    '腾讯云架构师深圳同盟理事': 'Council member, Tencent Cloud Architect Shenzhen Alliance',
    '城市': 'City',
    '中国 · 深圳': 'China · Shenzhen',
    '关注': 'Focus',
    '云原生 / 分布式存储': 'Cloud native / Distributed storage',
    '可观测性 / Agent 工程化': 'Observability / Agent engineering',
    '在场': 'In the room',
    '技术社区分享者 & 圆桌嘉宾': 'Community speaker & panelist',
    '场公开分享': 'public talks',
    '演讲年份': 'Talk year',
    '个技术主题': 'technical topics',
    '座城市 · 深圳': 'city · Shenzhen',
    '演讲': 'Talk ',
    '档案': 'Archive',
    '按时间倒序 · 最新在前': 'Reverse chronological · newest first',
    '全部': 'All',
    '云原生与架构': 'Cloud native & architecture',
    'Agent 工程': 'Agent engineering',
    '数据与社区': 'Data & community',
    '共 05 场': '05 talks',
    '共 06 场': '06 talks',
    '周六': 'Sat',
    '周三': 'Wed',
    '架构范式': 'Architecture paradigm',
    '从 Cloud Native 到 AI Native：架构范式的跃迁与重构': 'From Cloud Native to AI Native: The Shift and Reinvention of Architecture Paradigms',
    '湾区重构：Agent 能跑，就算是破局了？': 'Bay Area Rebuild: Is an Agent That Runs a Breakthrough?',
    '当 Agent 从“能跑”走向“能扛事”，架构需要重构的不只是模型调用，而是数据、权限、组织与交付方式的整体范式。这场分享回看云原生的经验，也回答 AI Native 真正要改变什么。': 'As agents move from “running” to “carrying real work,” what needs rethinking is more than model calls—it is the whole paradigm of data, permissions, organizations, and delivery. This talk revisits lessons from cloud native and asks what AI Native really changes.',
    '时间': 'Date',
    '2026.11.28（周六）13:30 – 18:00': 'Nov 28, 2026 (Sat) 13:30 – 18:00',
    '地点': 'Venue',
    '深圳市宝安区壹方中心 B 座': 'Bao’an Center, Tower B, Shenzhen',
    'Agent 可观测': 'Agent observability',
    'seekdb 深度解读 × Agent-Hub 落地实践': 'seekdb Deep Dive × Agent-Hub in Practice',
    '深圳专场 · 蚂蚁集团 × 联想后海中心': 'Shenzhen session · Ant Group × Lenovo Houhai Center',
    '“做 Agent 最贵的不是 token，是‘不知道它为什么错’。”': '“The most expensive part of an agent isn’t tokens—it’s not knowing why it went wrong.”',
    '半天 7 个实战议题，全部来自一线团队的一手经验。我分享的是《seekdb 深度解读 × Agent-Hub 落地实践》，同场还包括：': 'Seven hands-on sessions over half a day, all from frontline teams. My session was a deep dive into seekdb × Agent-Hub, alongside:',
    '蚂蚁阿福怎么做线上诊断——从运行轨迹定位问题': 'How Ant Afu runs online diagnosis—locating issues from execution traces',
    'vivo 互联网在规模化落地中踩过哪些坑': 'Pitfalls vivo Internet hit while scaling agent adoption',
    '英伟达的观测实践：从数据采集到智能体观测': 'NVIDIA’s observability practice: from data collection to agent observability',
    'New API：打通请求与记忆的网关实践': 'New API: a gateway that connects requests and memory',
    '腾讯云视角：可观测性从云原生到 Agent 原生怎么演进': 'Tencent Cloud’s view: how observability evolves from cloud native to agent native',
    '2026.10.31（周六）13:00 – 17:30': 'Oct 31, 2026 (Sat) 13:00 – 17:30',
    '深圳 · 联想后海中心 · 蚂蚁集团': 'Shenzhen · Lenovo Houhai Center · Ant Group',
    '现场': 'On site',
    'Agent Engineering 实战课程发布': 'Launch of the Agent Engineering hands-on course',
    '多智能体': 'Multi-agent',
    'AgentScope 实战：从上下文膨胀到精准编排——多智能体系统的工程化落地': 'AgentScope in Practice: From Context Bloat to Precise Orchestration—Engineering Multi-Agent Systems',
    'AAIF Shenzhen Debut Night · 深圳首秀之夜': 'AAIF Shenzhen Debut Night',
    '聚焦多智能体系统真正落地时的“工程问题”：上下文如何不失控、角色与工具如何精准编排、系统如何从 Demo 走向可维护的生产实践。深圳首秀之夜，与社区开发者一起拆开看。': 'A close look at the real engineering problems of multi-agent systems: keeping context under control, orchestrating roles and tools precisely, and turning a demo into a maintainable production system. At Shenzhen’s debut night, we opened it up together.',
    '2026.09.23（周三）19:00 – 21:00': 'Sep 23, 2026 (Wed) 19:00 – 21:00',
    '深圳市南山区党群服务中心': 'Nanshan Party & Mass Service Center, Shenzhen',
    '圆桌嘉宾': 'Panelist',
    '数据安全': 'Data security',
    '骑楼辩论：在安全可控的情况下，企业是否应该共享数据？': 'Arcade Debate: Should Companies Share Data When It Can Be Kept Secure and Controlled?',
    '2026 腾讯云粤港澳大湾区架构师峰会 · 圆桌嘉宾': '2026 Tencent Cloud GBA Architect Summit · Panelist',
    '一场开放务实的正面交锋：当数据共享的收益与合规边界摆在同一张桌上，企业该如何在安全可控的前提下找到自己的答案。现场参与骑楼辩论，并从架构实践者的角度给出判断。': 'An open, head-on debate: with the benefits of data sharing and the limits of compliance on the same table, how should a company decide what is safe? I joined the arcade debate and offered an architect’s perspective.',
    '深圳前海 5 号楼': 'Qianhai Building 5, Shenzhen',
    '分布式存储': 'Distributed storage',
    'Apache Pulsar 存储计算分离架构设计': 'Apache Pulsar: Designing a Storage-Compute Separated Architecture',
    'Data Meets AI · 可观测性实战': 'Data Meets AI · Observability in Practice',
    '解析 Pulsar 如何把无状态的 Broker 与分布式 Bookie 解耦，实现各层独立弹性扩缩容与秒级故障恢复。深入 BookKeeper 的 Ledger 数据模型、读写分离缓存与多副本一致性，并覆盖 Namespace Bundle 动态负载均衡、ZooKeeper 元数据管理，以及跨集群复制与容错设计。': 'How Pulsar decouples stateless brokers from distributed Bookies to scale each layer independently and recover in seconds. A deep dive into BookKeeper’s Ledger model, read/write-separated caching, multi-replica consistency, Namespace Bundle load balancing, ZooKeeper metadata and locking, plus cross-cluster replication and fault tolerance.',
    '2026.05.30（周六）13:30 – 16:30': 'May 30, 2026 (Sat) 13:30 – 16:30',
    '深圳市南山区 · 南山云科技大厦 8 楼': 'Nanshan District, Shenzhen · Nanshan Cloud Tech Building, 8F',
    '亮点': 'Highlights',
    '硬核技术演讲 + 真实落地案例 + 行业人脉交流': 'Deep technical talks + real production cases + peer networking',
    '这个分类暂时没有演讲记录。': 'No talks in this category yet.',
    '从把系统拆开，': 'From taking systems apart,',
    '到让智能体': 'to getting agents ',
    '跑起来': 'running',
    '。': '.',
    '六场演讲其实是一条主线：先理解系统如何被组织，再理解智能体如何被组织。': 'The six talks follow one thread: first understand how systems are organized, then understand how agents are organized.',
    '08 / 共享之问': '08 / Data sharing',
    '智能体编排': 'Agent orchestration',
    '11 / 架构重构': '11 / Architecture reset',
    '下一场，现场见。': 'See you at the next one.',
    '回到顶部': 'Back to top',
    '© 2026 周鹏 ·「老周聊架构」': '© 2026 Zhou Peng · “Laozhou on Architecture”',
    'SHENZHEN, CHINA · 演讲档案 01—05': 'SHENZHEN, CHINA · Talk archive 01—05',
    'SHENZHEN, CHINA · 演讲档案 01—06': 'SHENZHEN, CHINA · Talk archive 01—06',
    'A2A over MQTT': 'A2A over MQTT',
    'Agent 协作底座': 'Agent collaboration fabric',
    '从 MQTT Broker 到 Agent 协作底座：GroveMQ 的 A2A over MQTT 实践': 'From MQTT Broker to an Agent Collaboration Fabric: GroveMQ’s A2A over MQTT Practice',
    'AAIF 深圳一周年 · Agentic AI For Makers Meetup': 'AAIF Shenzhen 1st Anniversary · Agentic AI For Makers Meetup',
    '当 Agent 之间需要协作，消息系统能不能成为它们的“底座”？这场分享从 MQTT Broker 出发，拆解 GroveMQ 如何承载 A2A over MQTT：消息持久化与恢复、Broker 在 Agent 协作中的角色，以及把协议能力翻译成工程实践的完整路径。': 'When agents need to collaborate, can the messaging system become their foundation? Starting from the MQTT Broker, this talk unpacks how GroveMQ carries A2A over MQTT: message persistence and recovery, the Broker’s role in agent collaboration, and the full path from protocol capabilities to engineering practice.',
    '2026.12.12（周六）': 'Dec 12, 2026 (Sat)',
    '深圳 · 华侨城创意园': 'OCT-LOFT, Shenzhen',
    'AAIF 深圳 1 周年 · Agentic AI For Makers': 'AAIF Shenzhen 1st Anniversary · Agentic AI For Makers',
    '06 / AAIF 深圳一周年 · Agentic AI For Makers Meetup · 2026.12.12': '06 / AAIF Shenzhen 1st Anniversary · Agentic AI For Makers Meetup · Dec 12, 2026',
    'AAIF 深圳一周年 Agentic AI For Makers Meetup 活动海报': 'AAIF Shenzhen 1st Anniversary Agentic AI For Makers Meetup poster',
    '查看第六场演讲海报大图': 'View the sixth talk poster in full',
    'AAIF 深圳一周年 Agentic AI For Makers Meetup 现场大合影': 'Group photo at AAIF Shenzhen 1st Anniversary Agentic AI For Makers Meetup',
    '周鹏在 AAIF 深圳活动现场分享 GroveMQ 的 A2A over MQTT 实践': 'Zhou Peng presenting GroveMQ’s A2A over MQTT practice at the AAIF Shenzhen event',
    'AAIF 深圳一周年活动现场，周鹏讲解 Agent 协作底座': 'Zhou Peng explaining the agent collaboration fabric at the AAIF Shenzhen 1st Anniversary event',
    'Agent 协作': 'Agent collaboration',
    '12 / GroveMQ': '12 / GroveMQ',
  };

  let currentLang = localStorage.getItem('speech-trace-lang') === 'en' ? 'en' : 'zh';
  const textRecords = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const tag = node.parentNode && node.parentNode.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE') continue;
    if (node.textContent.trim()) textRecords.push({ node, original: node.textContent });
  }

  function applyLang(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('.lang-switch button').forEach((button) => {
      button.classList.toggle('is-active', button.dataset.lang === lang);
    });
    textRecords.forEach(({ node, original }) => {
      if (lang === 'zh') { node.textContent = original; return; }
      const trimmed = original.trim();
      const translated = I18N[trimmed];
      node.textContent = translated ? original.replace(trimmed, translated) : original;
    });
    document.querySelectorAll('.gallery-dot').forEach((dot, i) => {
      dot.setAttribute('aria-label', lang === 'en' ? 'View photo ' + (i + 1) : '查看第 ' + (i + 1) + ' 张现场照片');
    });
    try { localStorage.setItem('speech-trace-lang', lang); } catch (e) { /* storage unavailable */ }
    if (window.QuotesUI) {
      window.QuotesUI.syncLang(lang);
      window.QuotesUI.refresh();
    }
    updateCount();
  }

  document.querySelectorAll('.lang-switch button').forEach((button) => {
    button.addEventListener('click', () => applyLang(button.dataset.lang));
  });

  /* ---------- talk filters ---------- */
  const filters = Array.from(document.querySelectorAll('.filter'));
  const talks = Array.from(document.querySelectorAll('.talk-card'));
  const countLabel = document.getElementById('archive-count');
  const emptyLabel = document.getElementById('archive-empty');

  function pad(n) { return String(n).padStart(2, '0'); }
  let visibleTalkCount = talks.length;

  function updateCount() {
    if (!countLabel) return;
    countLabel.textContent = currentLang === 'en'
      ? pad(visibleTalkCount) + ' talks'
      : '共 ' + pad(visibleTalkCount) + ' 场';
  }

  filters.forEach((button) => {
    button.addEventListener('click', () => {
      filters.forEach((b) => b.classList.toggle('is-active', b === button));
      const filter = button.dataset.filter;
      let visible = 0;
      talks.forEach((talk) => {
        const show = filter === 'all' || talk.dataset.category === filter;
        talk.classList.toggle('is-hidden', !show);
        if (show) {
          visible += 1;
          talk.classList.add('is-visible');
        }
      });
      visibleTalkCount = visible;
      updateCount();
      if (emptyLabel) emptyLabel.hidden = visible !== 0;
    });
  });

  /* ---------- image lightbox ---------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightbox-image');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  let lastFocused = null;

  function openLightbox(button) {
    if (!lightbox) return;
    lastFocused = document.activeElement;
    lightboxImage.src = button.dataset.full;
    lightboxImage.alt = button.querySelector('img')?.alt || '演讲现场图片';
    lightboxCaption.textContent = button.dataset.caption || '';
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lightboxClose?.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    lightboxImage.src = '';
    document.body.style.overflow = '';
    lastFocused?.focus();
  }

  document.querySelectorAll('.media-button').forEach((button) => {
    button.addEventListener('click', () => openLightbox(button));
  });
  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (event) => {
    if (event.target === lightbox || event.target.classList.contains('lightbox__figure')) closeLightbox();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeLightbox();
  });

  /* ---------- quote wall modules (on talk cards) ---------- */
  if (window.QuotesUI) {
    window.QuotesUI.syncLang(currentLang);
    window.QuotesUI.mountCards();
  }

  applyLang(currentLang);
})();
