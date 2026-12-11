// Every fact here comes from Kayky's CV, LinkedIn or his own repositories.
// Company work is described without client names, prompts, data or internal links.

export type Lang = 'pt' | 'en';

export const links = {
  github: 'https://github.com/kaythejoker',
  linkedin: 'https://www.linkedin.com/in/kayky-dev-/',
  email: 'kaykyalmeida1598@gmail.com',
  cv: { pt: '/cv/Kayky_Almeida_Engenheiro_IA.pdf', en: '/cv/Kayky_Almeida_AI_Engineer.pdf' },
};

const pt = {
  meta: {
    title: 'Kayky Almeida — Engenheiro de IA',
    description:
      'Engenheiro de IA Pleno. Agentes de IA, RAG e LLMs em produção: mais de 30 mil conversas por mês. TypeScript, Python, Supabase e n8n.',
  },
  nav: { agent: 'O agente', work: 'Trabalho', lab: 'Custo', projects: 'Projetos', path: 'Trajetória', contact: 'Contato', switch: 'EN', switchHref: '/en/' },
  hero: {
    status: 'Aberto a vagas de AI Engineer · BH ou remoto',
    hi: 'Kayky Almeida',
    title: ['Construo agentes de IA', 'que rodam em produção.'],
    lead:
      'Engenheiro de IA Pleno na IA Sem Limites, responsável técnico pelo setor de novos produtos de IA. Desenho a arquitetura, escolho o modelo para cada caso, escrevo o código e cuido de qualidade, custo e latência depois que está no ar.',
    cta: { cv: 'Baixar currículo', contact: 'Falar comigo' },
    chips: ['tool_call()', 'RAG · pgvector', '30k+ conversas/mês'],
  },
  stats: [
    { value: '30k+', label: 'conversas por mês passam pelos agentes que construo e mantenho' },
    { value: '5 meses', label: 'de Analista a Engenheiro de IA Pleno' },
    { value: '3', label: 'provedores de LLM em produção: OpenAI, Anthropic e Gemini' },
    { value: 'NASA', label: 'Space Apps Challenge 2023, Global Nominee' },
  ],
  trace: {
    eyebrow: 'Por dentro',
    lead: 'O que acontece entre o cliente mandar uma mensagem e o agente responder. Cada passo é uma decisão de engenharia: qual modelo, qual ferramenta, de onde vem o dado e o que é checado antes de responder.',
    points: [
      { k: 'Roteamento', v: 'Modelo pequeno para classificar; o grande só onde a resposta chega no cliente.' },
      { k: 'Ferramentas', v: 'O modelo pede, o código valida a entrada e a saída.' },
      { k: 'RAG', v: 'A resposta sai da base do negócio, não da memória do modelo.' },
      { k: 'Guardrail', v: 'Uma checagem antes de qualquer coisa chegar no cliente.' },
    ],
    title: 'Uma mensagem, por dentro do agente',
    caption: 'Exemplo fictício. É o mesmo desenho dos agentes que construo: ferramentas validadas, RAG e uma checagem antes da resposta sair.',
    replay: 'Repetir',
    labels: { calls: 'chamadas', tokens: 'tokens', cost: 'custo', latency: 'latência' },
    steps: [
      { kind: 'user', text: 'Oi! Tem horário para limpeza na sexta de manhã?' },
      { kind: 'route', text: 'intenção: agendamento → modelo pequeno', meta: 'classify' },
      { kind: 'tool', text: 'buscar_horarios({ servico: "limpeza", dia: "sexta", periodo: "manha" })', meta: 'tool call' },
      { kind: 'result', text: '→ [ "09:00", "10:30" ]' },
      { kind: 'tool', text: 'buscar_conhecimento("preparo para limpeza")', meta: 'RAG · pgvector' },
      { kind: 'result', text: '→ 2 trechos da base: chegar 10 min antes; levar documento' },
      { kind: 'guard', text: 'checagem: sem promessa de preço · sem dado pessoal · horários vieram da ferramenta', meta: 'guardrail' },
      { kind: 'agent', text: 'Tem sim! Sexta temos 09:00 ou 10:30. Qual prefere? Só peço que chegue 10 minutos antes e traga um documento.' },
    ],
  },
  work: {
    eyebrow: 'Trabalho',
    title: 'O que eu construí',
    lead: 'Projetos da empresa contados sem nomes de clientes, prompts ou dados internos. O que importa aqui é o desenho e as decisões.',
    cases: [
      {
        tag: 'Agentes em produção',
        title: 'Agentes que atendem clientes reais no WhatsApp, em CRMs e em sistemas internos',
        metric: '30k+ conversas / mês',
        problem:
          'Atendimento e operação via WhatsApp, ligados a CRM e sistemas internos. Não é demo: se o agente erra, um cliente real recebe a resposta errada.',
        built: [
          'Agentes multi-step com tool calling e structured outputs. O modelo não "conversa" com o CRM: chama ferramentas com entrada e saída validadas.',
          'RAG sobre Supabase/PostgreSQL com pgvector, para a resposta sair da base do negócio e não da memória do modelo.',
          'Roteamento por caso de uso entre OpenAI, Anthropic Claude e Gemini, equilibrando qualidade, custo por interação e latência.',
          'Guardrails, prompts versionados e avaliados antes de cada publicação, auditoria de comportamento em conversas reais.',
          'Orquestração em n8n e serviços em TypeScript e Python, com webhooks para WhatsApp e CRM.',
        ],
        stack: ['TypeScript', 'Python', 'n8n', 'Supabase', 'pgvector', 'OpenAI', 'Claude', 'Gemini', 'Meta APIs'],
        diagram: true,
      },
      {
        tag: 'Produto',
        title: 'Agentor, a plataforma de agentes de IA da empresa',
        metric: 'full stack',
        problem: 'Um produto para criar e operar agentes de IA, construído do zero dentro do setor de novos produtos.',
        built: [
          'Desenvolvimento full stack em TypeScript, React e Supabase.',
          'Spec escrita para cada funcionalidade antes do código.',
          'Mapa de acesso por perfil e varredura de segurança documentada.',
          'Arquitetura desenhada do zero: modelagem de dados, banco, filas e integrações.',
        ],
        stack: ['TypeScript', 'React', 'Supabase', 'PostgreSQL'],
      },
      {
        tag: 'Ferramenta interna',
        title: 'GrowthSkills, o "cérebro" de processos da empresa',
        metric: 'pessoas + agentes',
        problem: 'Processos que só existiam na cabeça das pessoas. Nem um funcionário novo nem um agente conseguiam executar sem perguntar.',
        built: [
          'Cada processo vira uma skill padronizada: objetivo, entradas, passos, checklist e critério de aceite.',
          'App próprio com busca semântica por embeddings.',
          'Servidor MCP para os agentes consultarem e executarem as mesmas skills que as pessoas.',
          'Ciclo de feedback para a skill melhorar a cada uso.',
        ],
        stack: ['Embeddings', 'MCP', 'Supabase', 'TypeScript'],
      },
      {
        tag: 'Harness de agentes',
        title: 'Plugin com 7 skills para Claude Code, usado no curso da empresa',
        metric: '7 skills',
        problem:
          'Alunos sem experiência em programação precisavam entregar projetos reais para pequenos negócios usando agentes de código, do primeiro contato com o cliente à entrega.',
        built: [
          'Entrevista do cliente → arquivos de base do projeto, que as outras skills leem.',
          'Diagnóstico do negócio e proposta comercial em linguagem de dono.',
          'Página de negócio local e agente de WhatsApp, colocados no ar na VPS do aluno.',
          'Conferência antes de entregar e relatório mensal para o cliente.',
        ],
        stack: ['Claude Code', 'Skills', 'MCP', 'Evolution API'],
      },
    ],
    diagram: {
      channel: 'WhatsApp · CRM',
      webhook: 'webhook',
      orchestrator: 'orquestração',
      router: 'roteador LLM',
      tools: 'ferramentas',
      rag: 'RAG · pgvector',
      guard: 'guardrails',
      obs: 'logs · custo · latência',
    },
  },
  lab: {
    eyebrow: 'Ao vivo',
    title: 'Quanto custa uma conversa com IA?',
    lead:
      'A conta que eu faço antes de qualquer feature de IA ir para produção. Mexa nos números: a entrada quase sempre pesa mais que a saída, e um agente faz mais de uma chamada por mensagem.',
    fields: {
      conversations: 'Conversas por mês',
      messages: 'Mensagens do cliente por conversa',
      calls: 'Chamadas ao modelo por mensagem',
      input: 'Tokens de entrada por chamada',
      output: 'Tokens de saída por chamada',
      priceIn: 'US$ por 1M tokens de entrada',
      priceOut: 'US$ por 1M tokens de saída',
    },
    presets: { small: 'Modelo pequeno', large: 'Modelo grande' },
    result: { perConversation: 'por conversa', perMonth: 'por mês', share: 'da conta vem da entrada' },
    note: 'Preços de exemplo, edite com os do seu provedor.',
  },
  projects: {
    eyebrow: 'Projetos',
    title: 'Outros projetos',
    lead: 'Produtos meus, com sócios e para clientes. Trabalho de cliente aparece sem nome e sem código.',
    code: 'Código',
    live: 'No ar',
    all: 'Ver tudo no GitHub',
  },
  how: {
    eyebrow: 'Como trabalho',
    title: 'O que aprendi colocando LLMs em produção',
    items: [
      { title: 'Modelo pela tarefa, não pelo hype', text: 'Classificar, extrair ou rotear cabe num modelo menor. O modelo grande fica onde a resposta chega no cliente.' },
      { title: 'Custo calculado antes de escalar', text: 'Toda feature nova passa por uma conta de tokens: chamadas, contexto, histórico e o pior caso.' },
      { title: 'Prompt é código', text: 'Tem versão, revisão e teste. Conversa real que deu errado vira caso de teste antes da próxima mudança.' },
      { title: 'Ferramentas validadas', text: 'O agente chama a ferramenta; quem garante o formato da entrada e da saída é o código.' },
      { title: 'Checagem antes do cliente', text: 'Uma regra, outro modelo ou uma pessoa olham o resultado antes de ele chegar em alguém.' },
      { title: 'Observar em produção', text: 'Boa parte do trabalho é abrir a conversa que falhou e ajustar contexto, prompt ou integração.' },
    ],
    stackTitle: 'Stack',
    stack: [
      { group: 'IA', items: ['Agentes', 'Tool calling', 'Structured outputs', 'RAG', 'Embeddings', 'MCP', 'LangChain', 'Evals'] },
      { group: 'Modelos', items: ['OpenAI', 'Anthropic Claude', 'Google Gemini'] },
      { group: 'Código', items: ['TypeScript', 'Python', 'Node.js', 'Next.js', 'React'] },
      { group: 'Dados e infra', items: ['Supabase', 'PostgreSQL', 'pgvector', 'n8n', 'Vercel', 'VPS / Linux'] },
      { group: 'Ferramentas', items: ['Claude Code', 'Codex', 'Git', 'Meta APIs (WhatsApp, Instagram)'] },
    ],
  },
  path: {
    eyebrow: 'Trajetória',
    title: 'Do hardware à IA',
    lead: 'Antes dos agentes, trabalhei com sistemas que não podem falhar: firmware, robôs de linha de produção e infraestrutura militar.',
    items: [
      { when: 'Set/2026 — hoje', role: 'Engenheiro de IA Pleno', org: 'IA Sem Limites', text: 'Responsável técnico pelo setor de novos produtos de IA: arquitetura, escolha de modelos, orçamento de IA e padrões de engenharia do time.' },
      { when: 'Abr — Set/2026', role: 'Analista em IA e Automações', org: 'IA Sem Limites', text: 'Agentes em produção com mais de 30 mil conversas por mês, RAG e monitoramento de qualidade, custo e latência.' },
      { when: 'Ago/2025 — Abr/2026', role: 'Desenvolvedor de IA e Automações', org: 'EMPLO.IA', text: 'Agentes e fluxos que integram LLMs a CRMs e mensageria, substituindo rotinas manuais.' },
      { when: 'Fev — Ago/2025', role: 'Programador de CLP I', org: 'Stellantis', text: 'CLPs dos robôs de uma linha automotiva de alto volume.' },
      { when: 'Mar/2024 — Fev/2025', role: 'Desenvolvedor de Firmware', org: 'Sillion', text: 'Firmware embarcado em C e scripts de diagnóstico em Python que encurtaram o ciclo de testes.' },
      { when: 'Fev/2023 — Mar/2024', role: 'Aspirante a Oficial de Comunicações', org: 'Exército Brasileiro', text: 'Comando de tropa, normas de cibersegurança e infraestrutura de TI em ambiente de alta segurança.' },
    ],
    edu: [
      'Tecnólogo em Análise e Desenvolvimento de Sistemas — PUC Minas (previsão jul/2027)',
      'Técnico em Eletrônica — UFCI-MG (antigo CEFET-MG)',
      'Aceleração Microsoft AI Agents (Microsoft e DIO) · CS50 Web Programming (HarvardX)',
    ],
  },
  writing: {
    eyebrow: 'Escrita',
    title: 'Escrevo sobre o que aprendo',
    posts: [
      { title: 'O que aprendi com mais de 30 mil conversas por mês', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7533227116608241665/' },
      { title: 'Testar o agente antes de mudar o prompt', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7536734279582527488/' },
      { title: 'Quanto custa uma conversa com IA', href: 'https://www.linkedin.com/in/kayky-dev-/recent-activity/all/' },
    ],
  },
  contact: {
    eyebrow: 'Contato',
    title: 'Vamos conversar?',
    lead: 'Estou aberto a vagas de AI Engineer, presencial ou híbrido em Belo Horizonte, ou remoto.',
    copy: 'Copiar e-mail',
    copied: 'Copiado!',
  },
  footer: 'Feito com Astro, sem framework de UI. Código no GitHub.',
};

type Content = typeof pt;

const en: Content = {
  meta: {
    title: 'Kayky Almeida — AI Engineer',
    description:
      'Mid-level AI Engineer. AI agents, RAG and LLMs in production: 30,000+ conversations a month. TypeScript, Python, Supabase and n8n.',
  },
  nav: { agent: 'The agent', work: 'Work', lab: 'Cost', projects: 'Projects', path: 'Path', contact: 'Contact', switch: 'PT', switchHref: '/' },
  hero: {
    status: 'Open to AI Engineer roles · Remote',
    hi: 'Kayky Almeida',
    title: ['I build AI agents', 'that run in production.'],
    lead:
      'Mid-level AI Engineer at IA Sem Limites, technical owner of the new AI products area. I design the architecture, pick the model for each use case, write the code and own quality, cost and latency once it ships.',
    cta: { cv: 'Download CV', contact: 'Get in touch' },
    chips: ['tool_call()', 'RAG · pgvector', '30k+ conversations/mo'],
  },
  stats: [
    { value: '30k+', label: 'conversations a month go through the agents I build and maintain' },
    { value: '5 months', label: 'from Analyst to Mid-level AI Engineer' },
    { value: '3', label: 'LLM providers in production: OpenAI, Anthropic and Gemini' },
    { value: 'NASA', label: 'Space Apps Challenge 2023, Global Nominee' },
  ],
  trace: {
    eyebrow: 'Inside',
    lead: 'What happens between a customer sending a message and the agent replying. Every step is an engineering decision: which model, which tool, where the data comes from and what gets checked before answering.',
    points: [
      { k: 'Routing', v: 'A small model classifies; the large one only where the answer reaches the customer.' },
      { k: 'Tools', v: 'The model asks, the code validates input and output.' },
      { k: 'RAG', v: 'The answer comes from business data, not from the model’s memory.' },
      { k: 'Guardrail', v: 'A check before anything reaches the customer.' },
    ],
    title: 'One message, inside the agent',
    caption: 'Fictional example. Same design as the agents I build: validated tools, RAG and a check before the answer goes out.',
    replay: 'Replay',
    labels: { calls: 'calls', tokens: 'tokens', cost: 'cost', latency: 'latency' },
    steps: [
      { kind: 'user', text: 'Hi! Do you have a slot for a cleaning on Friday morning?' },
      { kind: 'route', text: 'intent: booking → small model', meta: 'classify' },
      { kind: 'tool', text: 'find_slots({ service: "cleaning", day: "friday", period: "morning" })', meta: 'tool call' },
      { kind: 'result', text: '→ [ "09:00", "10:30" ]' },
      { kind: 'tool', text: 'search_knowledge("cleaning preparation")', meta: 'RAG · pgvector' },
      { kind: 'result', text: '→ 2 chunks: arrive 10 min early; bring an ID' },
      { kind: 'guard', text: 'check: no price promises · no personal data · slots came from the tool', meta: 'guardrail' },
      { kind: 'agent', text: 'Yes! On Friday we have 09:00 or 10:30. Which one works for you? Please arrive 10 minutes early and bring an ID.' },
    ],
  },
  work: {
    eyebrow: 'Work',
    title: 'What I built',
    lead: 'Company projects told without client names, prompts or internal data. What matters here is the design and the decisions.',
    cases: [
      {
        tag: 'Agents in production',
        title: 'Agents that serve real customers on WhatsApp, CRMs and internal systems',
        metric: '30k+ conversations / month',
        problem:
          'Customer service and operations over WhatsApp, wired into a CRM and internal systems. Not a demo: if the agent is wrong, a real customer gets the wrong answer.',
        built: [
          'Multi-step agents with tool calling and structured outputs. The model does not "talk" to the CRM: it calls tools with validated inputs and outputs.',
          'RAG on Supabase/PostgreSQL with pgvector, so answers come from business data, not from the model’s memory.',
          'Per-use-case routing across OpenAI, Anthropic Claude and Gemini, balancing quality, cost per interaction and latency.',
          'Guardrails, versioned prompts evaluated before every release, and behavior audits on real conversations.',
          'Orchestration in n8n and services in TypeScript and Python, with webhooks to WhatsApp and the CRM.',
        ],
        stack: ['TypeScript', 'Python', 'n8n', 'Supabase', 'pgvector', 'OpenAI', 'Claude', 'Gemini', 'Meta APIs'],
        diagram: true,
      },
      {
        tag: 'Product',
        title: 'Agentor, the company’s AI agent platform',
        metric: 'full stack',
        problem: 'A product to create and run AI agents, built from scratch inside the new products area.',
        built: [
          'Full-stack development in TypeScript, React and Supabase.',
          'A written spec for every feature before the code.',
          'Role-based access map and a documented security review.',
          'Architecture designed from scratch: data model, database, queues and integrations.',
        ],
        stack: ['TypeScript', 'React', 'Supabase', 'PostgreSQL'],
      },
      {
        tag: 'Internal tool',
        title: 'GrowthSkills, the company’s process "brain"',
        metric: 'people + agents',
        problem: 'Processes that only lived in people’s heads. Neither a new hire nor an agent could run them without asking.',
        built: [
          'Each process becomes a standard skill: goal, inputs, steps, checklist and acceptance criteria.',
          'Its own app with semantic search over embeddings.',
          'An MCP server so agents can look up and run the same skills people use.',
          'A feedback loop so each skill gets better with use.',
        ],
        stack: ['Embeddings', 'MCP', 'Supabase', 'TypeScript'],
      },
      {
        tag: 'Agent harness',
        title: 'A 7-skill Claude Code plugin used in the company’s course',
        metric: '7 skills',
        problem:
          'Students with no programming background had to ship real projects for small businesses with coding agents, from the first client call to delivery.',
        built: [
          'Client interview → project base files that every other skill reads.',
          'Business diagnosis and a sales proposal written in plain owner language.',
          'Local business page and WhatsApp agent, deployed on the student’s own VPS.',
          'Pre-delivery check and a monthly report for the client.',
        ],
        stack: ['Claude Code', 'Skills', 'MCP', 'Evolution API'],
      },
    ],
    diagram: {
      channel: 'WhatsApp · CRM',
      webhook: 'webhook',
      orchestrator: 'orchestration',
      router: 'model router',
      tools: 'tools',
      rag: 'RAG · pgvector',
      guard: 'guardrails',
      obs: 'logs · cost · latency',
    },
  },
  lab: {
    eyebrow: 'Live',
    title: 'How much does an AI conversation cost?',
    lead:
      'The math I run before any AI feature goes to production. Play with the numbers: input almost always outweighs output, and an agent makes more than one call per message.',
    fields: {
      conversations: 'Conversations per month',
      messages: 'Customer messages per conversation',
      calls: 'Model calls per message',
      input: 'Input tokens per call',
      output: 'Output tokens per call',
      priceIn: 'US$ per 1M input tokens',
      priceOut: 'US$ per 1M output tokens',
    },
    presets: { small: 'Small model', large: 'Large model' },
    result: { perConversation: 'per conversation', perMonth: 'per month', share: 'of the bill is input' },
    note: 'Example prices, edit them with your provider’s.',
  },
  projects: {
    eyebrow: 'Projects',
    title: 'More projects',
    lead: 'My own products, products with partners, and client work. Client work shows up without names or code.',
    code: 'Code',
    live: 'Live',
    all: 'See everything on GitHub',
  },
  how: {
    eyebrow: 'How I work',
    title: 'What putting LLMs in production taught me',
    items: [
      { title: 'Model by task, not by hype', text: 'Classifying, extracting or routing fits a smaller model. The large model goes where the answer reaches the customer.' },
      { title: 'Cost before scale', text: 'Every new feature goes through a token budget: calls, context, history and the worst case.' },
      { title: 'Prompts are code', text: 'Versioned, reviewed and tested. A real conversation that went wrong becomes a test case before the next change.' },
      { title: 'Validated tools', text: 'The agent calls the tool; the code guarantees the shape of its input and output.' },
      { title: 'A check before the customer', text: 'A rule, another model or a person looks at the result before it reaches anyone.' },
      { title: 'Watch production', text: 'A good part of the job is opening the conversation that failed and fixing context, prompt or integration.' },
    ],
    stackTitle: 'Stack',
    stack: [
      { group: 'AI', items: ['Agents', 'Tool calling', 'Structured outputs', 'RAG', 'Embeddings', 'MCP', 'LangChain', 'Evals'] },
      { group: 'Models', items: ['OpenAI', 'Anthropic Claude', 'Google Gemini'] },
      { group: 'Code', items: ['TypeScript', 'Python', 'Node.js', 'Next.js', 'React'] },
      { group: 'Data & infra', items: ['Supabase', 'PostgreSQL', 'pgvector', 'n8n', 'Vercel', 'VPS / Linux'] },
      { group: 'Tools', items: ['Claude Code', 'Codex', 'Git', 'Meta APIs (WhatsApp, Instagram)'] },
    ],
  },
  path: {
    eyebrow: 'Path',
    title: 'From hardware to AI',
    lead: 'Before agents, I worked on systems that cannot fail: firmware, production-line robots and military infrastructure.',
    items: [
      { when: 'Sep 2026 — now', role: 'AI Engineer, Mid-level', org: 'IA Sem Limites', text: 'Technical owner of the new AI products area: architecture, model selection, AI budget and team engineering standards.' },
      { when: 'Apr — Sep 2026', role: 'AI & Automation Analyst', org: 'IA Sem Limites', text: 'Production agents handling 30,000+ conversations a month, RAG and monitoring of quality, cost and latency.' },
      { when: 'Aug 2025 — Apr 2026', role: 'AI & Automation Developer', org: 'EMPLO.IA', text: 'Agents and workflows integrating LLMs with CRMs and messaging, replacing manual routines.' },
      { when: 'Feb — Aug 2025', role: 'PLC Programmer I', org: 'Stellantis', text: 'PLC code for robots on a high-volume automotive line.' },
      { when: 'Mar 2024 — Feb 2025', role: 'Firmware Developer', org: 'Sillion', text: 'Embedded C firmware and Python diagnostic scripts that shortened the test cycle.' },
      { when: 'Feb 2023 — Mar 2024', role: 'Officer Cadet, Signals Corps', org: 'Brazilian Army', text: 'Led a signals troop, defined cybersecurity policies and ran IT infrastructure in a high-security environment.' },
    ],
    edu: [
      'Associate Degree in Systems Analysis and Development — PUC Minas (expected Jul 2027)',
      'Electronics Technician — UFCI-MG (formerly CEFET-MG)',
      'Microsoft AI Agents Acceleration (Microsoft & DIO) · CS50 Web Programming (HarvardX)',
    ],
  },
  writing: {
    eyebrow: 'Writing',
    title: 'I write about what I learn',
    posts: [
      { title: 'What 30,000+ conversations a month taught me (PT)', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7533227116608241665/' },
      { title: 'Test the agent before changing the prompt (PT)', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7536734279582527488/' },
      { title: 'How much does an AI conversation cost (PT)', href: 'https://www.linkedin.com/in/kayky-dev-/recent-activity/all/' },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Let’s talk?',
    lead: 'I’m open to AI Engineer roles, remote or in Belo Horizonte, Brazil.',
    copy: 'Copy email',
    copied: 'Copied!',
  },
  footer: 'Built with Astro, no UI framework. Code on GitHub.',
};

export const content: Record<Lang, Content> = { pt, en };
export type { Content };
