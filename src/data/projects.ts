import type { Lang } from './content';

export interface Project {
  name: string | Record<Lang, string>;
  kind: Record<Lang, string>;
  lang: string;
  text: Record<Lang, string>;
  highlights?: Record<Lang, string[]>;
  stack: string[];
  repo?: string;
  live?: string;
}

// Client and employer work appears without client names, prompts, data or code links.
export const projects: Project[] = [
  {
    name: 'Monko',
    kind: { pt: 'Produto · com um sócio', en: 'Product · with a partner' },
    lang: 'TypeScript',
    text: {
      pt: 'CRM multi-clínica para clínicas de estética, com um assistente de IA que responde pacientes no WhatsApp e no Instagram. Construído com um sócio, guiado por specs.',
      en: 'Multi-tenant CRM for aesthetic clinics, with an AI assistant that answers patients on WhatsApp and Instagram. Built with a partner, spec-driven.',
    },
    highlights: {
      pt: [
        'Resposta da IA fora do webhook: espera o paciente terminar de digitar, trava a conversa contra resposta dupla, limita uso por conversa e por clínica e passa para um humano.',
        'Saída em JSON com schema estrito, filtro de saída, detecção de risco e medição de tokens e custo.',
        'Servidor MCP público só de leitura, com chaves por escopo e limite de requisições.',
        'RLS por clínica com teste de isolamento no CI, webhooks assinados e idempotentes, jobs agendados pelo n8n.',
      ],
      en: [
        'AI replies run outside the webhook: wait for the patient to finish typing, lock the conversation against double replies, cap usage per conversation and clinic, hand off to a human.',
        'Strict JSON-schema output, output filter, risk detection, and token and cost metering.',
        'Public read-only MCP server with scoped API keys and rate limiting.',
        'Per-clinic RLS with a tenant-isolation test in CI, signed idempotent webhooks, jobs scheduled by n8n.',
      ],
    },
    stack: ['Next.js', 'Supabase', 'OpenAI', 'MCP', 'Zod', 'Vitest', 'n8n'],
  },
  {
    name: 'DuzzFi',
    kind: { pt: 'Projeto pessoal', en: 'Personal project' },
    lang: 'TypeScript',
    text: {
      pt: 'Meu controle financeiro pessoal. As transações dos bancos entram sozinhas via Open Finance, e eu lanço gastos por voz ou pelo Claude, através de um servidor MCP.',
      en: 'My personal finance app. Bank transactions sync on their own through Open Finance, and I log expenses by voice or through Claude, via an MCP server.',
    },
    highlights: {
      pt: [
        'Servidor MCP com 8 ferramentas sobre HTTP, com autenticação por token.',
        'Lançamento por voz: atalho do iPhone → transcrição com Whisper local → frase vira transação (com testes).',
        'Sincronização com os bancos numa Edge Function agendada pelo pg_cron; RLS em todas as tabelas.',
      ],
      en: [
        'MCP server with 8 tools over HTTP, with token auth.',
        'Voice entry: iPhone Shortcut → local Whisper transcription → sentence becomes a transaction (tested).',
        'Bank sync in an Edge Function scheduled by pg_cron; RLS on every table.',
      ],
    },
    stack: ['React', 'Supabase', 'MCP', 'Whisper', 'Edge Functions'],
    repo: 'https://github.com/kaythejoker/DuzzFi',
  },
  {
    name: 'MesaClick',
    kind: { pt: 'Produto · com sócios', en: 'Product · with partners' },
    lang: 'TypeScript',
    text: {
      pt: 'Cardápio digital white label com pedido pela mesa via QR code, em piloto em restaurantes. Painéis separados para garçom, cozinha, bar, gestor e revenda.',
      en: 'White-label digital menu with table ordering by QR code, piloted in restaurants. Separate panels for waiter, kitchen, bar, manager and reseller.',
    },
    highlights: {
      pt: [
        'Pedidos em tempo real com Supabase Realtime e permissões por pessoa com RLS.',
        'Financeiro, divisão de conta, estoque, relatórios em CSV e domínio próprio por restaurante.',
        'Testes de ponta a ponta com Playwright, incluindo segurança e tempo real.',
      ],
      en: [
        'Real-time orders with Supabase Realtime and per-person permissions with RLS.',
        'Payments, bill splitting, stock, CSV reports and a custom domain per restaurant.',
        'End-to-end tests with Playwright, including security and real-time flows.',
      ],
    },
    stack: ['Next.js', 'Supabase', 'Realtime', 'Playwright', 'Vercel'],
    repo: 'https://github.com/kaythejoker/CardapioDigital',
  },
  {
    name: { pt: 'Validação de documentos com IA', en: 'AI document validation' },
    kind: { pt: 'Cliente · anônimo', en: 'Client · anonymized' },
    lang: 'TypeScript',
    text: {
      pt: 'Portal de candidatos a financiamento habitacional para uma construtora. O sistema pede os documentos certos para cada perfil, e um modelo com visão confere qualidade da imagem, consistência dos dados e validade.',
      en: 'Applicant portal for housing financing, built for a construction company. It asks for the right documents for each profile, and a vision model checks image quality, data consistency and expiry.',
    },
    stack: ['React', 'Supabase', 'OpenAI Vision'],
  },
  {
    name: { pt: 'Agente SDR no WhatsApp', en: 'WhatsApp SDR agent' },
    kind: { pt: 'Trabalho · EMPLO.IA', en: 'Work · EMPLO.IA' },
    lang: 'n8n',
    text: {
      pt: 'Agente de pré-venda que conversa com leads no WhatsApp, orquestrado em n8n, com importação de leads, transcrição de áudio e um modelo pequeno para manter o custo baixo. Mais um painel de prospecção com funil, campanhas e NPS.',
      en: 'Pre-sales agent that talks to leads on WhatsApp, orchestrated in n8n, with lead import, audio transcription and a small model to keep cost low. Plus a prospecting dashboard with funnel, campaigns and NPS.',
    },
    stack: ['n8n', 'OpenAI', 'Supabase', 'React'],
  },
  {
    name: 'batch-clubes',
    kind: { pt: 'Desafio técnico', en: 'Coding challenge' },
    lang: 'JavaScript',
    text: {
      pt: 'Conversor de JSONL para CSV em streaming, sem dependências, para bases grandes. Trata registros quebrados, escapa CSV conforme a RFC 4180 e documenta cada decisão.',
      en: 'Streaming JSONL-to-CSV converter with no dependencies, for large datasets. Handles malformed records, escapes CSV per RFC 4180 and documents every decision.',
    },
    stack: ['Node.js', 'Streams', 'RFC 4180'],
    repo: 'https://github.com/kaythejoker/batch-clubes',
  },
];
