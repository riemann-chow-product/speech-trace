/* SPEECH TRACE — quote & idea library data */
(function (root) {
  'use strict';

  /* ---------- talk references ---------- */
  const TALKS = {
    'talk-06': {
      title: '从 MQTT Broker 到 Agent 协作底座：GroveMQ 的 A2A over MQTT 实践',
      titleEn: 'From MQTT Broker to an Agent Collaboration Fabric: GroveMQ’s A2A over MQTT Practice',
      date: '2026.12.12',
      shortZh: 'GroveMQ',
      shortEn: 'GroveMQ'
    },
    'talk-05': {
      title: '从 Cloud Native 到 AI Native：架构范式的跃迁与重构',
      titleEn: 'From Cloud Native to AI Native: The Shift and Reinvention of Architecture Paradigms',
      date: '2026.11.28',
      shortZh: 'AI Native',
      shortEn: 'AI Native'
    },
    'talk-04': {
      title: 'seekdb 深度解读 × Agent-Hub 落地实践',
      titleEn: 'seekdb Deep Dive × Agent-Hub in Practice',
      date: '2026.10.31',
      shortZh: 'seekdb',
      shortEn: 'seekdb'
    },
    'talk-03': {
      title: 'AgentScope 实战：从上下文膨胀到精准编排',
      titleEn: 'AgentScope in Practice: From Context Bloat to Precise Orchestration',
      date: '2026.09.23',
      shortZh: 'AgentScope',
      shortEn: 'AgentScope'
    },
    'talk-02': {
      title: '骑楼辩论：在安全可控的情况下，企业是否应该共享数据？',
      titleEn: 'Arcade Debate: Should Companies Share Data When It Can Be Kept Secure and Controlled?',
      date: '2026.08.15',
      shortZh: '数据共享',
      shortEn: 'Data sharing'
    },
    'talk-01': {
      title: 'Apache Pulsar 存储计算分离架构设计',
      titleEn: 'Apache Pulsar: Designing a Storage-Compute Separated Architecture',
      date: '2026.05.30',
      shortZh: 'Pulsar',
      shortEn: 'Pulsar'
    }
  };

  /* ---------- topic taxonomy ---------- */
  const TOPICS = [
    { zh: '架构范式', en: 'Architecture' },
    { zh: '上下文工程', en: 'Context engineering' },
    { zh: '智能体编排', en: 'Agent orchestration' },
    { zh: '可观测性', en: 'Observability' },
    { zh: '数据底座', en: 'Data infrastructure' },
    { zh: '工程实践', en: 'Engineering practice' },
    { zh: '分布式系统', en: 'Distributed systems' },
    { zh: '数据治理', en: 'Data governance' }
  ];

  /* ---------- quotes ---------- */
  const QUOTES = [
    /* talk 06 — GroveMQ / A2A over MQTT */
    {
      id: 'qn06-01', talkId: 'talk-06', date: '2026.12.12',
      zh: 'Agent 之间要协作，缺的不是又一个 API，而是一层所有 Agent 都听得懂的消息底座。',
      en: 'What agents need for collaboration is not another API, but a messaging fabric every agent can understand.',
      topic: '智能体编排', topicEn: 'Agent orchestration',
      context: '开场 · 为什么是 MQTT', contextEn: 'Opening · Why MQTT'
    },
    {
      id: 'qn06-02', talkId: 'talk-06', date: '2026.12.12',
      zh: 'A2A over MQTT 的关键，是把「对话」沉淀成可持久化、可回放的消息，而不是一次性的请求。',
      en: 'The key to A2A over MQTT is turning conversations into durable, replayable messages rather than one-off requests.',
      topic: '数据底座', topicEn: 'Data infrastructure',
      context: '协议设计', contextEn: 'Protocol design'
    },
    {
      id: 'qn06-03', talkId: 'talk-06', date: '2026.12.12',
      zh: '重启之后状态还在，Agent 的协作才算真正开始。',
      en: 'Only when state survives a restart does agent collaboration truly begin.',
      topic: '分布式系统', topicEn: 'Distributed systems',
      context: '持久化与恢复', contextEn: 'Persistence and recovery'
    },
    {
      id: 'qn06-04', talkId: 'talk-06', date: '2026.12.12',
      zh: 'Broker 不只是转发消息，它在 Agent 协作里承担的是身份、秩序与可追溯性。',
      en: 'A broker does more than forward messages—it provides identity, order, and traceability in agent collaboration.',
      topic: '智能体编排', topicEn: 'Agent orchestration',
      context: 'Broker 的角色', contextEn: 'The broker’s role'
    },
    {
      id: 'qn06-05', talkId: 'talk-06', date: '2026.12.12',
      zh: '把协议能力翻译成工程实践，才谈得上让 Agent 真正跑在生产的消息系统之上。',
      en: 'Only by translating protocol capabilities into engineering practice can agents truly run on a production messaging system.',
      topic: '工程实践', topicEn: 'Engineering practice',
      context: '结语', contextEn: 'Closing'
    },

    /* talk 05 — AI Native */
    {
      id: 'qn05-01', talkId: 'talk-05', date: '2026.11.28',
      zh: 'Cloud Native 解决的是如何高效地运行确定性的代码；AI Native 要解决的是如何可靠地运行不确定性的智能。',
      en: 'Cloud Native is about running deterministic code efficiently; AI Native is about running nondeterministic intelligence reliably.',
      topic: '架构范式', topicEn: 'Architecture',
      context: '开场 · 不是加法', contextEn: 'Opening · Not addition'
    },
    {
      id: 'qn05-02', talkId: 'talk-05', date: '2026.11.28',
      zh: '架构的基本单元从服务变成能力体：模型 + 上下文 + 工具 + 护栏，四者一起交付。',
      en: 'The basic unit of architecture shifts from a service to a capability body: model + context + tools + guardrails, delivered together.',
      topic: '架构范式', topicEn: 'Architecture',
      context: '开场 · 单元换了', contextEn: 'Opening · The unit changed'
    },
    {
      id: 'qn05-03', talkId: 'talk-05', date: '2026.11.28',
      zh: '类型系统保证不了语义正确，于是契约的载体从结构定义变成可自动执行的评测。',
      en: 'Type systems cannot guarantee semantic correctness, so the contract moves from structural definitions to executable evaluations.',
      topic: '工程实践', topicEn: 'Engineering practice',
      context: '契约的迁移：从 Schema 到 Eval', contextEn: 'Contract shift: from Schema to Eval'
    },
    {
      id: 'qn05-04', talkId: 'talk-05', date: '2026.11.28',
      zh: '先建评测，再谈智能；先设闸门，再放自主。',
      en: 'Build evaluations before talking about intelligence; set guardrails before granting autonomy.',
      topic: '工程实践', topicEn: 'Engineering practice',
      context: '结语', contextEn: 'Closing'
    },
    {
      id: 'qn05-05', talkId: 'talk-05', date: '2026.11.28',
      zh: '跃迁不是换掉技术栈，而是换掉验收标准：从服务可用换成能力可信。',
      en: 'The leap is not replacing the tech stack but replacing the acceptance criteria: from service available to capability trustworthy.',
      topic: '架构范式', topicEn: 'Architecture',
      context: '演进路线', contextEn: 'Evolution roadmap'
    },

    /* talk 04 — seekdb */
    {
      id: 'qn04-01', talkId: 'talk-04', date: '2026.10.31',
      zh: '做 Agent 最贵的不是 token，是不知道它为什么错。',
      en: 'The most expensive thing about an Agent is not tokens—it is not knowing why it went wrong.',
      topic: '可观测性', topicEn: 'Observability',
      context: '活动主题', contextEn: 'Event theme'
    },
    {
      id: 'qn04-02', talkId: 'talk-04', date: '2026.10.31',
      zh: '轻量不等于阉割，AI 原生才是 seekdb 的护城河。',
      en: 'Lightweight does not mean stripped down; AI-native is seekdb’s real moat.',
      topic: '数据底座', topicEn: 'Data infrastructure',
      context: '用户视角 · Q5', contextEn: 'User view · Q5'
    },
    {
      id: 'qn04-03', talkId: 'talk-04', date: '2026.10.31',
      zh: '静默降级是检索质量的头号杀手，失败必须冒泡。',
      en: 'Silent degradation is the number-one killer of retrieval quality; failures must bubble up.',
      topic: '工程实践', topicEn: 'Engineering practice',
      context: '踩坑实录 #1', contextEn: 'Field notes #1'
    },
    {
      id: 'qn04-04', talkId: 'talk-04', date: '2026.10.31',
      zh: '把排版交给前端，模型只负责选工具与写结论。',
      en: 'Let the frontend handle layout; the model only chooses tools and writes the conclusion.',
      topic: '工程实践', topicEn: 'Engineering practice',
      context: '踩坑实录 #6', contextEn: 'Field notes #6'
    },
    {
      id: 'qn04-05', talkId: 'talk-04', date: '2026.10.31',
      zh: '工程上把不可见的默认变成显式的选择，是 Agent × Database 集成的关键动作。',
      en: 'Turning invisible defaults into explicit choices is the key engineering move in Agent × Database integration.',
      topic: '工程实践', topicEn: 'Engineering practice',
      context: '落地清单', contextEn: 'Checklist'
    },

    /* talk 03 — AgentScope */
    {
      id: 'qn03-01', talkId: 'talk-03', date: '2026.09.23',
      zh: '你不管理它，它就会反过来管理你。',
      en: 'If you don’t manage it, it will manage you.',
      topic: '上下文工程', topicEn: 'Context engineering',
      context: '开场 · 为什么先谈上下文', contextEn: 'Opening · Why context first'
    },
    {
      id: 'qn03-02', talkId: 'talk-03', date: '2026.09.23',
      zh: '上下文是智能体的工作记忆，是 LLM 在每一步推理时看到的全部消息。',
      en: 'Context is an agent’s working memory—the full set of messages the LLM sees at each reasoning step.',
      topic: '上下文工程', topicEn: 'Context engineering',
      context: '开场 · 引自 AgentScope 文档', contextEn: 'Opening · cited from AgentScope docs'
    },
    {
      id: 'qn03-03', talkId: 'talk-03', date: '2026.09.23',
      zh: '调用内 = 纵向压缩（token 窗口内部）；跨会话 = 横向沉淀（会话与会话之间）。',
      en: 'In-call = vertical compression inside the token window; cross-session = horizontal accumulation between sessions.',
      topic: '上下文工程', topicEn: 'Context engineering',
      context: '上下文管理 · 最重要的一个区分', contextEn: 'Context management · The key distinction'
    },
    {
      id: 'qn03-04', talkId: 'talk-03', date: '2026.09.23',
      zh: 'AgentScope 编排的本质是去中心化——无中心调度器，编排权交给 LLM。',
      en: 'The essence of AgentScope orchestration is decentralization: no central scheduler, orchestration authority handed to the LLM.',
      topic: '智能体编排', topicEn: 'Agent orchestration',
      context: '编排的本质', contextEn: 'The essence of orchestration'
    },
    {
      id: 'qn03-05', talkId: 'talk-03', date: '2026.09.23',
      zh: '静态配置 → 动态编排，编排权持续下沉到模型侧。',
      en: 'From static configuration to dynamic orchestration—authority keeps shifting down to the model.',
      topic: '智能体编排', topicEn: 'Agent orchestration',
      context: '编排的本质', contextEn: 'The essence of orchestration'
    },

    /* talk 02 — data sharing debate */
    {
      id: 'qn02-01', talkId: 'talk-02', date: '2026.08.15',
      zh: '数据共享的问题从来不是要不要，而是在什么边界内、以什么代价共享。',
      en: 'The question of data sharing is never whether to share, but within what boundaries and at what cost.',
      topic: '数据治理', topicEn: 'Data governance',
      context: '圆桌观点 · 基于议题整理', contextEn: 'Panel view · based on the topic'
    },
    {
      id: 'qn02-02', talkId: 'talk-02', date: '2026.08.15',
      zh: '安全可控不是共享的对立面，而是共享能走多远的设计变量。',
      en: 'Security and control are not the opposite of sharing—they are the design variables that decide how far sharing can go.',
      topic: '数据治理', topicEn: 'Data governance',
      context: '圆桌观点 · 基于议题整理', contextEn: 'Panel view · based on the topic'
    },
    {
      id: 'qn02-03', talkId: 'talk-02', date: '2026.08.15',
      zh: '当收益和合规摆在同一张桌上，架构师要给的不是一个立场，而是一条可执行的边界。',
      en: 'When benefits and compliance sit at the same table, what an architect owes is not a stance but an enforceable boundary.',
      topic: '数据治理', topicEn: 'Data governance',
      context: '圆桌观点 · 基于议题整理', contextEn: 'Panel view · based on the topic'
    },

    /* talk 01 — Pulsar */
    {
      id: 'qn01-01', talkId: 'talk-01', date: '2026.05.30',
      zh: '存储计算分离不是把两个组件搬开，而是让每一层都能按自己的节奏伸缩。',
      en: 'Storage-compute separation is not about moving two components apart—it is about letting each layer scale at its own pace.',
      topic: '架构范式', topicEn: 'Architecture',
      context: '架构主线', contextEn: 'Architecture thesis'
    },
    {
      id: 'qn01-02', talkId: 'talk-01', date: '2026.05.30',
      zh: '把无状态的 Broker 与有状态的 Bookie 解耦，扩缩容与故障恢复才能各算各的账。',
      en: 'Decouple stateless brokers from stateful Bookies, and scaling and recovery can finally be accounted for separately.',
      topic: '分布式系统', topicEn: 'Distributed systems',
      context: '架构主线', contextEn: 'Architecture thesis'
    },
    {
      id: 'qn01-03', talkId: 'talk-01', date: '2026.05.30',
      zh: 'Ledger 是 BookKeeper 的数据模型，也是它做多副本一致性的基本单位。',
      en: 'The Ledger is BookKeeper’s data model and the basic unit of its multi-replica consistency.',
      topic: '分布式系统', topicEn: 'Distributed systems',
      context: 'BookKeeper 存储原理', contextEn: 'Inside BookKeeper'
    },
    {
      id: 'qn01-04', talkId: 'talk-01', date: '2026.05.30',
      zh: 'Namespace Bundle 让负载均衡有了可迁移的最小单元。',
      en: 'Namespace Bundles give load balancing a minimum migratable unit.',
      topic: '分布式系统', topicEn: 'Distributed systems',
      context: '动态负载均衡', contextEn: 'Dynamic load balancing'
    },
    {
      id: 'qn01-05', talkId: 'talk-01', date: '2026.05.30',
      zh: '跨集群复制考验的不是带宽，而是元数据与一致性协议的设计。',
      en: 'Cross-cluster replication tests not bandwidth, but the design of metadata and consistency protocols.',
      topic: '分布式系统', topicEn: 'Distributed systems',
      context: '容错设计', contextEn: 'Fault tolerance'
    }
  ];

  root.SpeechQuotes = {
    talks: TALKS,
    topics: TOPICS,
    quotes: QUOTES,
    speaker: { zh: '周鹏', en: 'Zhou Peng' }
  };
})(typeof window !== 'undefined' ? window : globalThis);
