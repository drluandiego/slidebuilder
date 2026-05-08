# SlideBuilder — Planejamento Completo & Robusto

> WebApp pessoal para upload de apresentações (PPTX/PDF), extração de conteúdo, reestilização via IA (OpenAI) e geração de novos decks com templates customizáveis.
> 
> **Stack:** React + Vite + TypeScript + Tailwind (Bento Premium) | Supabase | OpenAI API | slides-grab | Netlify

---

## 📋 Sumário

1. [Visão Geral & Escopo](#1-visão-geral--escopo)
2. [Aprendizados da Skill presentation-builder](#2-aprendizados-da-skill-presentation-builder)
3. [Stack Tecnológica Definitiva](#3-stack-tecnológica-definitiva)
4. [Arquitetura de Sistema](#4-arquitetura-de-sistema)
5. [Modelo de Dados (Supabase)](#5-modelo-de-dados-supabase)
6. [Fluxo de Processamento de Apresentação](#6-fluxo-de-processamento-de-apresentação)
7. [Design System — Bento Grid Premium](#7-design-system--bento-grid-premium)
8. [Estrutura de Pastas do Projeto](#8-estrutura-de-pastas-do-projeto)
9. [MVP — Funcionalidades por Fase](#9-mvp--funcionalidades-por-fase)
10. [APIs & Integrações](#10-apis--integrações)
11. [Segurança & Permissões](#11-segurança--permissões)
12. [Custos & Rate Limits](#12-custos--rate-limits)
13. [Deploy & CI/CD](#13-deploy--cicd)
14. [Roadmap & Próximos Passos](#14-roadmap--próximos-passos)

---

## 1. Visão Geral & Escopo

### Problema
Apresentações antigas ou de plataformas como GammaApp ficam desatualizadas visualmente ou precisam ser adaptadas a novos templates corporativos. Refazer slide a slide é trabalhoso.

### Solução
Um webapp pessoal onde você:
1. Faz upload de um `.pptx` ou `.pdf` (apresentação)
2. Define um **Brand Kit** e/ou escolhe um **Design Style** (dentre 35 coleções)
3. Preenche um **Deck Brief** (público, objetivo, duração)
4. A IA analisa o conteúdo, reestrutura, melhora textos e aplica o novo estilo
5. O sistema gera **slides em HTML** (preview perfeito no browser) + exporta para **PPTX**, **PDF** ou **PNG**
6. Você edita visualmente os slides HTML antes de exportar

### Diferenciais
- **HTML-first**: slides gerados como HTML/CSS (fácil preview, fácil edição, fácil exportação)
- **35 Design Styles** prontos (Glassmorphism, Neo-Brutalism, Bento Grid, Cyberpunk, Minimalist, etc.)
- **Brand Kit estruturado**: cores, fontes, logo placement, tone, corners, shadows
- **Deck Brief**: audience, goal, duration, slide-by-slide plan
- **Editor visual lado a lado**: original × HTML gerado
- **Exportação multi-formato**: PPTX, PDF, PNG
- **Design UI premium** (Bento Grid)

### Escopo — App Pessoal
- **Sem planos de pagamento**, sem limites de créditos
- **Login simples** com email/senha (Supabase Auth) — apenas para proteger o acesso
- Uso ilimitado (você controla seus custos OpenAI)

---

## 2. Aprendizados da Skill presentation-builder

A skill `presentation-builder` (supercent-io/skills-template) utiliza o engine **slides-grab** (vkehfdl1/slides-grab). Os conceitos-chave que incorporamos:

### 2.1 HTML-First Workflow
Slides são criados como arquivos HTML auto-contidos com CSS inline. Isso permite:
- Preview perfeito no browser (sem conversão)
- Edição visual com ferramentas padrão
- Exportação para múltiplos formatos a partir de uma única fonte
- Dimensão padrão: **720pt × 405pt** (16:9)

### 2.2 Brand Kit Estruturado
```yaml
brand_kit:
  colors:
    primary: "#2563EB"
    secondary: "#6366F1"
    accent: "#F59E0B"
    background: "#FFFFFF"
    text: "#1F2937"
  fonts:
    heading: "Inter"
    body: "Inter"
    mono: "JetBrains Mono"
  logo:
    placement: "top-left" | "bottom-right"
    size: "small" | "medium"
  style:
    tone: "minimal" | "bold" | "executive"
    corners: "sharp" | "rounded"
    shadows: true | false
```

### 2.3 Deck Brief
```yaml
deck_brief:
  meta:
    title: "Título do Deck"
    audience: "Público-alvo"
    goal: "Objetivo — pitch, produto, relatório"
    duration: "Tempo de apresentação"
  slides:
    - number: 1
      type: "title"
      title: "Company Name"
      key_message: "Tagline"
    - number: 2
      type: "agenda"
      title: "Today's Agenda"
      key_message: "3-5 bullet points"
```

### 2.4 35 Design Styles Embutidos
Derivados de `corazzon/pptx-design-styles` (MIT) + 5 originais slides-grab:

| # | Estilo | Mood | Best For |
|---|--------|------|----------|
| 01 | Glassmorphism | Premium · Tech | SaaS, AI |
| 02 | Neo-Brutalism | Bold · Startup | Pitch decks |
| 03 | Bento Grid | Modular · Structured | Product features |
| 04 | Minimalist | Clean · Professional | Corporate |
| 05 | Cyberpunk | Edgy · Gaming | Tech, Entertainment |
| ... | ... | ... | ... |
| 35 | (outros) | ... | ... |

Cada estilo especifica: `background`, `colors[]`, `fonts[]`, `layout[]`, `signature[]`, `avoid[]`

### 2.5 Tipos de Slide (Templates HTML)
- `cover` — Capa com título, subtítulo, metadados
- `content` — Conteúdo com grid/two-column
- `chart` — Gráficos e dados
- `quote` — Citação destacada
- `section-divider` — Divisória de seção
- `split-layout` — Layout dividido
- `statistics` — Números e KPIs
- `team` — Apresentação de time
- `timeline` — Linha do tempo
- `closing` — Slide final

### 2.6 Exportação Multi-Formato
- **PDF** — via renderização HTML (captura ou modo print/texto selecionável)
- **PPTX** — via `pptxgenjs` (html2pptx converter) — *experimental mas funcional*
- **PNG** — renderização por slide (útil para redes sociais/card news)

---

## 3. Stack Tecnológica Definitiva

| Camada | Tecnologia | Motivo |
|--------|-----------|--------|
| **Frontend** | React 19 + Vite 6 + TypeScript | Performance, tipagem, DX |
| **Estilo** | Tailwind CSS v4 + shadcn/ui (base) | Bento Premium, consistência |
| **Fonte** | Outfit (Google Fonts) | Identidade premium |
| **Estado Global** | Zustand + TanStack Query | Leve, server state + client state |
| **Roteamento** | React Router v7 | SPA com rotas aninhadas |
| **Auth** | Supabase Auth (Email + Senha) | Login simples para proteção |
| **Database** | Supabase PostgreSQL | Relacional, RLS |
| **Storage** | Supabase Storage | Upload de PPTX/PDF e assets |
| **Backend** | Supabase Edge Functions (Deno) | Serverless, seguro |
| **IA** | OpenAI API (GPT-4o / GPT-4o-mini) | Reestilização e geração de conteúdo |
| **Parse PPTX** | `pptx-parser` / unzip + XML manual | Extração de texto e estrutura |
| **Parse PDF** | `pdf-parse` ou `pdfjs-dist` | Extração de texto de PDFs |
| **Engine Slides** | `slides-grab` (npm) | HTML-first, 35 styles, templates |
| **Geração PPTX** | `pptxgenjs` + `html2pptx` (do slides-grab) | Conversão HTML → PPTX |
| **Export PDF** | `html2pdf.js` ou Playwright (Edge Function) | Renderização HTML → PDF |
| **Validação** | Zod | Schemas de dados |
| **Formulários** | React Hook Form + Zod | UX e validação |
| **Deploy** | Netlify (SPA) | Hospedagem frontend |
| **Supabase** | Supabase Cloud | DB, Auth, Storage, Edge Functions |

---

## 4. Arquitetura de Sistema

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              CLIENTE (BROWSER)                               │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐ │
│  │   React App │  │ slides-grab │  │  TanStack   │  │    Zustand Store    │ │
│  │  (Bento UI) │  │  (engine)   │  │   Query     │  │  (auth, UI state)   │ │
│  └──────┬──────┘  └─────────────┘  └──────┬──────┘  └─────────────────────┘ │
│         │                                  │                                  │
│         │ HTTPS / REST / Realtime          │                                  │
│         ▼                                  ▼                                  │
├─────────────────────────────────────────────────────────────────────────────┤
│                            SUPABASE PLATFORM                                 │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐ │
│  │    Auth     │  │  PostgreSQL │  │   Storage   │  │   Edge Functions    │ │
│  │(Email+Senha)│  │   + RLS     │  │  (buckets)  │  │   (Deno/TS)         │ │
│  └─────────────┘  └──────┬──────┘  └──────┬──────┘  └──────────┬──────────┘ │
│                          │                │                    │             │
│                          ▼                ▼                    ▼             │
│  ┌─────────────────────────────────────────────────────────────────────────┐│
│  │                         EDGE FUNCTIONS                                  ││
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌─────────────┐ ││
│  │  │ extract-pptx │  │ extract-pdf  │  │ ai-restylize │  │  export-pdf │ ││
│  │  │   (parser)   │  │   (parser)   │  │   (OpenAI)   │  │(Playwright) │ ││
│  │  └──────────────┘  └──────────────┘  └──────────────┘  └─────────────┘ ││
│  └─────────────────────────────────────────────────────────────────────────┘│
│                                                                             │
│                              ┌─────────────┐                                │
│                              │   OpenAI    │                                │
│                              │    API      │                                │
│                              └─────────────┘                                │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Padrão de Comunicação
- **Frontend ↔ Supabase:** Client SDK para Auth, DB queries, Storage
- **Frontend ↔ Edge Functions:** HTTP calls para processamento pesado
- **Edge Functions ↔ OpenAI:** API Key segura (nunca exposta ao cliente)
- **Exportação PPTX:** Client-side via `pptxgenjs` + JSON estruturado
- **Exportação PDF:** Edge Function com Playwright (ou client-side com `html2pdf.js`)

---

## 5. Modelo de Dados (Supabase)

### 5.1 Tabelas Principais

```sql
-- Perfis (estende auth.users)
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  email text not null,
  full_name text,
  avatar_url text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Apresentações (decks)
create table presentations (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade not null,
  title text not null,
  description text,
  original_filename text not null,
  original_file_path text, -- storage path
  original_file_size int,
  original_file_type text, -- 'pptx' | 'pdf'
  status status default 'uploaded', -- uploaded, extracting, processing, completed, failed
  brand_kit_id uuid references brand_kits(id),
  design_style_id text, -- ex: 'glassmorphism', 'neo-brutalism'
  deck_brief jsonb, -- { title, audience, goal, duration }
  total_slides int,
  html_slides jsonb, -- array de { slide_index, html_content, type }
  generated_file_path text, -- storage path do novo PPTX/PDF
  error_message text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Slides (conteúdo extraído e gerado)
create table slides (
  id uuid default gen_random_uuid() primary key,
  presentation_id uuid references presentations(id) on delete cascade not null,
  slide_index int not null,
  slide_type text default 'content', -- title, content, section, quote, chart, team, timeline, closing, agenda, statistics, split-layout, diagram
  original_title text,
  original_content text,
  original_notes text,
  generated_title text,
  generated_content text,
  generated_html text, -- HTML final do slide (para preview e export)
  layout_type text, -- title-only, title-content, two-column, image-right, full-image, etc.
  image_prompts text[], -- prompts para imagens (futuro)
  status text default 'pending', -- pending, generated, approved
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Brand Kits (templates de estilo salvos)
create table brand_kits (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade not null,
  name text not null,
  description text,
  colors jsonb, -- { primary, secondary, accent, background, text }
  fonts jsonb, -- { heading, body, mono }
  logo jsonb, -- { placement, size }
  style jsonb, -- { tone, corners, shadows }
  design_style_id text, -- vinculado aos 35 styles do slides-grab (opcional)
  is_default boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Jobs de processamento (fila simples)
create table jobs (
  id uuid default gen_random_uuid() primary key,
  presentation_id uuid references presentations(id) on delete cascade not null,
  job_type job_type not null, -- extract, restyle, export_pdf
  status job_status default 'pending',
  payload jsonb,
  result jsonb,
  error_message text,
  attempts int default 0,
  max_attempts int default 3,
  started_at timestamptz,
  completed_at timestamptz,
  created_at timestamptz default now()
);

-- Tipos enumerados
create type status as enum ('uploaded', 'extracting', 'processing', 'completed', 'failed');
create type job_type as enum ('extract', 'restyle', 'export_pdf');
create type job_status as enum ('pending', 'processing', 'completed', 'failed');
```

### 5.2 Políticas RLS (Row Level Security)

```sql
-- Profiles
alter table profiles enable row level security;
create policy "Users can view own profile"
  on profiles for select using (auth.uid() = id);
create policy "Users can update own profile"
  on profiles for update using (auth.uid() = id);

-- Presentations
alter table presentations enable row level security;
create policy "Users can CRUD own presentations"
  on presentations for all using (auth.uid() = user_id);

-- Slides
alter table slides enable row level security;
create policy "Users can CRUD slides of own presentations"
  on slides for all using (
    auth.uid() in (
      select user_id from presentations where id = slides.presentation_id
    )
  );

-- Brand Kits
alter table brand_kits enable row level security;
create policy "Users can CRUD own brand kits"
  on brand_kits for all using (auth.uid() = user_id);

-- Jobs
alter table jobs enable row level security;
create policy "Users can view own jobs"
  on jobs for select using (
    auth.uid() in (
      select user_id from presentations where id = jobs.presentation_id
    )
  );
```

### 5.3 Storage Buckets

- `presentations`: arquivos originais (PPTX/PDF)
  - Política: upload/delete apenas pelo dono
  - Tamanho máx: 50MB
- `exports`: arquivos PPTX/PDF/PNG gerados
  - Política: download pelo dono

---

## 6. Fluxo de Processamento de Apresentação

```
┌──────────┐     ┌──────────────┐     ┌───────────────┐     ┌──────────────┐
│  UPLOAD  │────▶│   STORAGE    │────▶│  DB RECORD    │────▶│  EXTRACT     │
│ PPTX/PDF │     │  Supabase    │     │ presentations │     │ Edge Function│
└──────────┘     └──────────────┘     └───────────────┘     └──────┬───────┘
                                                                    │
                                                                    ▼
┌──────────┐     ┌──────────────┐     ┌───────────────┐     ┌──────────────┐
│  EXPORT  │◀────│   CLIENTE    │◀────│  HTML SLIDES  │◀────│   OPENAI     │
│PPTX/PDF/ │     │(slides-grab) │     │  (preview)    │     │  RESTYLE     │
│   PNG    │     │              │     │               │     │              │
└──────────┘     └──────────────┘     └───────────────┘     └──────────────┘
```

### Passo a Passo Detalhado

1. **Upload**
   - Usuário seleciona arquivo PPTX ou PDF
   - Frontend faz upload direto para Supabase Storage
   - Frontend insere registro em `presentations` com status `uploaded`

2. **Extração (Edge Function)**
   - PPTX: Descompacta OOXML, parseia `ppt/slides/*.xml`, extrai títulos, parágrafos, shapes, notas
   - PDF: Usa `pdf-parse` para extrair texto paginado
   - Retorna array de slides com: `slide_index`, `title`, `content`, `notes`, `type`
   - Salva em `slides` table; atualiza `presentations.status = extracting`

3. **Reestilização (Edge Function: `ai-restylize`)**
   - Envia: slides extraídos + **Brand Kit** + **Design Style** + **Deck Brief**
   - OpenAI retorna JSON estruturado com slides reestilizados
   - Para cada slide, gera o **HTML** usando o template apropriado (cover, content, chart, etc.) aplicando o Brand Kit
   - Salva `generated_html` em cada slide
   - Atualiza `presentations.status = completed`

4. **Preview & Edição (Cliente)**
   - Lista de slides com preview do HTML renderizado
   - Editor WYSIWYG simples (editar texto inline no HTML)
   - Side-by-side: original × gerado

5. **Exportação**
   - **PPTX**: Client-side via `pptxgenjs` + `html2pptx` converter (ou reconstrução a partir do HTML)
   - **PDF**: Edge Function com Playwright renderizando os HTMLs (ou `html2pdf.js` client-side)
   - **PNG**: Renderização por slide

---

## 7. Design System — Bento Grid Premium

Baseado na skill `premium-bento-design`.

### 7.1 Tokens de Design

```css
/* index.css — Tailwind v4 @theme */
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');
@import "tailwindcss";

@theme {
  --color-cream-50: #fdfbf7;
  --color-cream-100: #f9f6f0;
  --color-cream-200: #f0ebe0;
  --color-dark-900: #1a1a1a;
  --color-dark-800: #2a2a2a;
  --color-dark-700: #3a3a3a;
  --color-accent: #FFD166;
  --color-accent-hover: #e6bc5c;
  --color-accent-light: rgba(255, 209, 102, 0.15);
  --shadow-bento: 0 4px 6px -1px rgba(0, 0, 0, 0.02), 0 2px 4px -1px rgba(0, 0, 0, 0.02);
  --shadow-bento-hover: 0 8px 16px -2px rgba(0, 0, 0, 0.04), 0 4px 6px -1px rgba(0, 0, 0, 0.03);
  --font-sans: 'Outfit', 'Inter', system-ui, sans-serif;
}

body {
  font-family: 'Outfit', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  background-color: var(--color-cream-50);
  color: var(--color-dark-900);
  -webkit-font-smoothing: antialiased;
  min-height: 100vh;
  line-height: 1.6;
}

h1, h2, h3, h4, h5, h6 {
  font-family: 'Outfit', sans-serif;
  letter-spacing: -0.02em;
  font-weight: 700;
  color: var(--color-dark-900);
}
```

### 7.2 Layout Macro

```
┌──────────────────────────────────────────────────────────┐
│  [Sidebar Pill]   [Floating Header]                       │
│     72px            rounded-full                           │
│                   ┌────────────────────────────────────┐  │
│                   │      Main Content (max-w-6xl)      │  │
│                   │  ┌──────────────┐  ┌─────────────┐ │  │
│                   │  │   Bento Card │  │ Dark Widget │ │  │
│                   │  │   (upload)   │  │  (stats)    │ │  │
│                   │  └──────────────┘  └─────────────┘ │  │
│                   │  ┌────────────────────────────────┐ │  │
│                   │  │      Bento Card (list/grid)    │ │  │
│                   │  └────────────────────────────────┘ │  │
│                   └────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────┘
```

### 7.3 Componentes Principais da UI

| Componente | Estilo Bento |
|-----------|-------------|
| Sidebar | `hidden md:flex flex-col items-center gap-2 bg-white py-6 px-3 w-[72px] shrink-0 rounded-[2.5rem] shadow-bento` |
| Header | `bg-white rounded-full shadow-bento px-6 py-3 flex items-center justify-between` |
| Cards | `bg-white rounded-[2rem] shadow-bento p-6 transition-all duration-200 hover:shadow-bento-hover` |
| Dark Widget | `bg-dark-900 text-white rounded-[2rem] shadow-bento p-8 relative overflow-hidden` |
| Inputs | `w-full bg-cream-50 hover:bg-cream-100 focus:bg-white rounded-full px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 border-none` |
| Textareas | `rounded-[1rem] bg-cream-50 ...` |
| Botão Primário | `bg-accent text-dark-900 font-semibold py-3 px-6 rounded-full shadow-sm hover:opacity-90 transition-all` |
| Botão Secundário | `bg-cream-50 hover:bg-cream-100 text-dark-700 font-semibold py-3 px-6 rounded-full transition-colors` |
| Botão Escuro | `bg-dark-900 hover:bg-dark-800 text-white font-semibold py-3 px-6 rounded-full shadow-md transition-all` |
| Badge | `text-xs px-3 py-1 rounded-full font-semibold border border-white shadow-[0_1px_3px_rgba(0,0,0,0.04)]` |
| Overlay Loading | `fixed inset-0 flex items-center justify-center z-50 bg-[rgba(253,251,247,0.92)] backdrop-blur-[8px]` |

### 7.4 Telas Principais

1. **Login** — Email + senha, design Bento simples
2. **Dashboard / Home**
   - Grid bento: upload dropzone, estatísticas, apresentações recentes
3. **Nova Apresentação**
   - Passo 1: Upload do arquivo
   - Passo 2: Selecionar/criar Brand Kit
   - Passo 3: Escolher Design Style (grid com 35 opções)
   - Passo 4: Preencher Deck Brief
4. **Editor de Slides**
   - Layout split: lista de slides (esquerda) + preview HTML (direita)
   - Edição inline do HTML gerado
   - Botões de exportação (PPTX, PDF, PNG)
5. **Brand Kits**
   - Grid de kits salvos
   - Formulário com campos: cores, fontes, logo, estilo
6. **Configurações**
   - Dados do usuário
   - Alterar senha

---

## 8. Estrutura de Pastas do Projeto

```
slidebuilder/
├── .env.example
├── .gitignore
├── netlify.toml
├── package.json
├── vite.config.ts
├── tsconfig.json
├── index.html
├── tailwind.config.ts          # Se v3, ou index.css se v4
├── supabase/
│   ├── config.toml
│   ├── functions/
│   │   ├── extract-pptx/
│   │   │   └── index.ts
│   │   ├── extract-pdf/
│   │   │   └── index.ts
│   │   ├── ai-restylize/
│   │   │   └── index.ts
│   │   ├── export-pdf/
│   │   │   └── index.ts
│   │   └── _shared/
│   │       ├── cors.ts
│   │       ├── db.ts
│   │       ├── openai.ts
│   │       ├── slides-grab.ts  # Helpers dos 35 styles
│   │       └── types.ts
│   └── migrations/
│       ├── 001_initial_schema.sql
│       ├── 002_rls_policies.sql
│       └── 003_storage_buckets.sql
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css               # Tailwind v4 @theme + globals
│   ├── lib/
│   │   ├── supabase.ts
│   │   ├── queryClient.ts
│   │   └── utils.ts
│   ├── types/
│   │   ├── database.ts
│   │   ├── presentation.ts
│   │   ├── slide.ts
│   │   ├── brandKit.ts
│   │   └── designStyle.ts      # Tipos dos 35 styles
│   ├── data/
│   │   └── designStyles.ts     # 35 design styles embutidos
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   ├── usePresentations.ts
│   │   ├── useSlides.ts
│   │   ├── useBrandKits.ts
│   │   └── useUpload.ts
│   ├── stores/
│   │   ├── authStore.ts
│   │   └── uiStore.ts
│   ├── components/
│   │   ├── layout/
│   │   │   ├── RootLayout.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   ├── MobileDrawer.tsx
│   │   │   ├── FloatingHeader.tsx
│   │   │   └── MainContent.tsx
│   │   ├── ui/
│   │   │   ├── BentoCard.tsx
│   │   │   ├── DarkWidget.tsx
│   │   │   ├── BentoButton.tsx
│   │   │   ├── BentoInput.tsx
│   │   │   ├── BentoTextarea.tsx
│   │   │   ├── Badge.tsx
│   │   │   └── LoadingOverlay.tsx
│   │   ├── upload/
│   │   │   ├── UploadDropzone.tsx
│   │   │   ├── FilePreview.tsx
│   │   │   └── TemplateSelector.tsx
│   │   ├── brand-kit/
│   │   │   ├── BrandKitCard.tsx
│   │   │   ├── BrandKitForm.tsx
│   │   │   └── ColorPicker.tsx
│   │   ├── design-style/
│   │   │   ├── DesignStyleGrid.tsx
│   │   │   ├── DesignStyleCard.tsx
│   │   │   └── DesignStylePreview.tsx
│   │   ├── slides/
│   │   │   ├── SlideList.tsx
│   │   │   ├── SlideEditor.tsx
│   │   │   ├── SlideCard.tsx
│   │   │   └── SlidePreview.tsx      # Renderiza HTML do slide
│   │   ├── deck-brief/
│   │   │   └── DeckBriefForm.tsx
│   │   └── auth/
│   │       ├── LoginForm.tsx
│   │       └── RegisterForm.tsx
│   ├── pages/
│   │   ├── LoginPage.tsx
│   │   ├── DashboardPage.tsx
│   │   ├── UploadPage.tsx
│   │   ├── EditorPage.tsx
│   │   ├── BrandKitsPage.tsx
│   │   ├── PresentationsPage.tsx
│   │   └── SettingsPage.tsx
│   ├── services/
│   │   ├── presentations.service.ts
│   │   ├── slides.service.ts
│   │   ├── brandKits.service.ts
│   │   ├── upload.service.ts
│   │   └── edgeFunctions.service.ts
│   └── utils/
│       ├── pptxExtractor.ts
│       ├── pptxGenerator.ts        # Wrapper pptxgenjs
│       ├── pdfExtractor.ts
│       ├── htmlSlideBuilder.ts     # Gera HTML dos slides
│       └── formatters.ts
├── public/
│   └── favicon.svg
└── slides-grab-assets/             # Templates e styles do slides-grab
    ├── templates/
    │   ├── cover.html
    │   ├── content.html
    │   ├── chart.html
    │   ├── quote.html
    │   └── ...
    └── design-styles/
        └── preview.html
```

---

## 9. MVP — Funcionalidades por Fase

### Fase 1 — Foundation (Semana 1)
- [ ] Setup projeto: Vite + React + TS + Tailwind v4
- [ ] Configuração Tailwind Bento Premium
- [ ] Layout macro: Sidebar pílula + Header flutuante + Mobile drawer
- [ ] Supabase project setup + Auth (Email + Senha)
- [ ] Migrations iniciais (schema + RLS)
- [ ] Tela de Login/Register

### Fase 2 — Core Upload & Extract (Semana 2)
- [ ] Upload de arquivos para Supabase Storage
- [ ] Edge Function `extract-pptx`: parse básico de texto/estrutura
- [ ] Edge Function `extract-pdf`: extração de texto paginado
- [ ] Tela de upload com dropzone e wizard (passo a passo)
- [ ] Dashboard listando apresentações

### Fase 3 — Brand Kit & Design Styles (Semana 3)
- [ ] Implementar os **35 Design Styles** no frontend (data/designStyles.ts)
- [ ] CRUD de **Brand Kits** (cores, fontes, logo, estilo)
- [ ] Seletor de Design Style no wizard (grid com preview)
- [ ] Formulário de Deck Brief

### Fase 4 — IA & Reestilização (Semana 4)
- [ ] Integração OpenAI na Edge Function `ai-restylize`
- [ ] Prompt engineering com Brand Kit + Design Style + Deck Brief
- [ ] Geração de HTML para cada slide usando templates
- [ ] Tela editor com preview HTML renderizado
- [ ] Edição inline dos slides

### Fase 5 — Exportação & Deploy (Semana 5)
- [ ] Exportação PPTX via `pptxgenjs`
- [ ] Exportação PDF (client-side com `html2pdf.js` ou Edge Function)
- [ ] Exportação PNG por slide
- [ ] Dashboard final com estatísticas
- [ ] Deploy no Netlify + Supabase

### Fase 6 — Polish (Semana 6)
- [ ] Animações (Framer Motion leve)
- [ ] Toast notifications (Sonner)
- [ ] Preview lado a lado (original × gerado)
- [ ] Testes e ajustes finos

---

## 10. APIs & Integrações

### 10.1 OpenAI API — Estratégia de Prompts

**Modelo:** `gpt-4o` (qualidade) / `gpt-4o-mini` (economia)

**Prompt de Reestilização:**

```
Você é um especialista em design de apresentações e storytelling visual.

BRAND KIT:
{brand_kit_json}

DESIGN STYLE:
{design_style_json}

DECK BRIEF:
{deck_brief_json}

SLIDES ORIGINAIS (extraídos):
{slides_json}

INSTRUÇÕES:
1. Melhore os títulos para serem mais impactantes e claros
2. Reescreva o conteúdo mantendo a mensagem original mas com linguagem mais persuasiva
3. Atribua um layout apropriado para cada slide baseado no Design Style escolhido
4. Se houver bullets densos, transforme em storytelling ou divida em múltiplos slides
5. Gere o HTML de cada slide usando o template apropriado (cover, content, chart, quote, etc.)
6. Retorne JSON no formato:

{
  "slides": [
    {
      "slide_index": 0,
      "slide_type": "cover|content|chart|quote|section|team|timeline|closing|agenda|statistics",
      "generated_title": "...",
      "generated_content": "...",
      "generated_html": "<html>...</html>",
      "layout_type": "title-only|title-content|two-column|image-right|full-image"
    }
  ]
}
```

### 10.2 Edge Functions

| Endpoint | Método | Descrição |
|----------|--------|-----------|
| `/functions/v1/extract-pptx` | POST | Extrai conteúdo de PPTX do Storage |
| `/functions/v1/extract-pdf` | POST | Extrai conteúdo de PDF do Storage |
| `/functions/v1/ai-restylize` | POST | Reestiliza slides via OpenAI |
| `/functions/v1/export-pdf` | POST | Renderiza HTMLs e retorna PDF |

---

## 11. Segurança & Permissões

### 11.1 Princípios
- **API Key OpenAI** NUNCA no cliente. Só em Edge Functions.
- **RLS** habilitado em TODAS as tabelas.
- **Storage policies** restritivas.
- **Service Role Key** das Edge Functions NUNCA exposta.
- **Validação** de todos inputs com Zod.

### 11.2 Environment Variables

```bash
# Frontend (.env)
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...

# Edge Functions (Supabase Secrets)
SUPABASE_URL=https://xxxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJ...
OPENAI_API_KEY=sk-...
```

### 11.3 Validação de Arquivos
- Tipos: `.pptx`, `.pdf`
- Tamanho máximo: 50MB
- Verificação MIME type no cliente e servidor

---

## 12. Custos & Rate Limits

### 12.1 OpenAI
- **GPT-4o:** ~$5 / 1M tokens input, ~$15 / 1M tokens output
- **GPT-4o-mini:** ~$0.15 / 1M tokens input, ~$0.60 / 1M tokens output
- Deck de 20 slides: ~$0.05 a $0.50

### 12.2 Supabase (Free Tier)
- DB: 500MB
- Storage: 1GB
- Edge Function invocations: 500K/mês

### 12.3 Netlify
- Build minutes: 300 min/mês
- Bandwidth: 100GB/mês

---

## 13. Deploy & CI/CD

### 13.1 Netlify Configuration

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[build.environment]
  NODE_VERSION = "20"
```

### 13.2 Deploy Flow
1. Push para `main`
2. Netlify build (Vite SPA)
3. Supabase Edge Functions: `supabase functions deploy`
4. Migrations: `supabase db push`

---

## 14. Roadmap & Próximos Passos

### Imediato
1. Criar projeto Vite + React + TypeScript
2. Instalar dependências
3. Configurar Tailwind Bento Premium
4. Criar layout macro

### Curto prazo
5. Setup Supabase + Auth Email/Senha
6. Tela de upload com wizard
7. Implementar 35 Design Styles

### Médio prazo
8. Edge Functions de extração
9. Integração OpenAI
10. Editor HTML + exportação

---

## 📎 Anexos

### A. Estrutura JSON do Slide

```typescript
interface SlideData {
  slide_index: number;
  slide_type: 'cover' | 'content' | 'chart' | 'quote' | 'section' | 'team' | 'timeline' | 'closing' | 'agenda' | 'statistics' | 'split-layout' | 'diagram';
  original_title?: string;
  original_content?: string;
  original_notes?: string;
  generated_title?: string;
  generated_content?: string;
  generated_html?: string;
  layout_type?: 'title-only' | 'title-content' | 'two-column' | 'image-right' | 'full-image' | 'quote';
}

interface BrandKit {
  id: string;
  name: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
  };
  fonts: {
    heading: string;
    body: string;
    mono?: string;
  };
  logo?: {
    placement: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
    size: 'small' | 'medium' | 'large';
  };
  style: {
    tone: 'minimal' | 'bold' | 'executive' | 'friendly' | 'technical';
    corners: 'sharp' | 'rounded' | 'pill';
    shadows: boolean;
  };
}

interface DeckBrief {
  title: string;
  audience: string;
  goal: string;
  duration: string;
}

interface DesignStyle {
  number: string;
  title: string;
  mood: string;
  bestFor: string;
  id: string;
  background: string[];
  colors: { role: string; label: string; hex: string }[];
  fonts: string[];
  layout: string[];
  signature: string[];
  avoid: string[];
}
```

### B. Exemplo de Design Style — Glassmorphism

```json
{
  "number": "01",
  "title": "Glassmorphism",
  "mood": "Premium · Tech",
  "bestFor": "SaaS, AI",
  "id": "glassmorphism",
  "background": [
    "Deep 3-color gradient: #1A1A4E → #6B21A8 → #1E3A5F",
    "Or deep single-tone blue: #0F0F2D"
  ],
  "colors": [
    { "role": "Title text", "label": "White", "hex": "#FFFFFF" },
    { "role": "Body text", "label": "Soft white", "hex": "#E0E0F0" }
  ],
  "fonts": [
    "Title: Segoe UI Light / Calibri Light, 36–44pt, bold",
    "Body: Segoe UI, 14–16pt, regular",
    "KPI numbers: 52–64pt bold"
  ],
  "layout": [
    "Card-based: use frosted-glass rectangles as content containers",
    "Rounded corners (radius 12–20px equivalent)",
    "Layer cards slightly offset and rotated ±5° for depth",
    "Add large blurred circles/ellipses behind cards for glow effect"
  ],
  "signature": [
    "Translucent card (fill 15–20%, white border 25%)",
    "Blurred glow blobs in background",
    "All containers use the same glass treatment"
  ],
  "avoid": [
    "White backgrounds (kills the effect)",
    "Fully opaque cards",
    "Bright saturated solid colors"
  ]
}
```

### C. HTML Template — Cover Slide (720pt × 405pt)

```html
<!DOCTYPE html>
<html>
<head>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      width: 720pt; height: 405pt;
      font-family: 'Pretendard', sans-serif;
      background: #f5f5f0;
      padding: 32pt 48pt;
      display: flex; flex-direction: column;
    }
  </style>
</head>
<body>
  <div style="flex: 1; display: flex; flex-direction: column; justify-content: center;">
    <h1 style="font-size: 72pt; font-weight: 500; color: #1a1a1a; letter-spacing: -0.02em; line-height: 1.1;">
      {{title}}
    </h1>
    <p style="font-size: 14pt; color: #666; margin-top: 24pt;">
      <span style="color: #999;">Presented by</span> <span style="font-weight: 500; color: #1a1a1a;">{{presenter}}</span>
    </p>
  </div>
  <div style="display: flex; gap: 64pt;">
    <div>
      <p style="font-size: 9pt; color: #999; margin-bottom: 4pt;">Date</p>
      <p style="font-size: 11pt; font-weight: 500; color: #1a1a1a;">{{date}}</p>
    </div>
  </div>
</body>
</html>
```

### D. Checklist de Qualidade

- [ ] UI segue fielmente o Bento Premium
- [ ] Nenhuma API key exposta no cliente
- [ ] RLS ativo em todas as tabelas
- [ ] Upload limitado a 50MB e tipos válidos
- [ ] Tratamento de erro em todas as chamadas async
- [ ] Estados de loading em processos longos
- [ ] Responsive (mobile e desktop)
- [ ] Login funcional com email/senha
- [ ] 35 Design Styles disponíveis
- [ ] Brand Kit configurável
- [ ] Deck Brief funcional
- [ ] Preview HTML renderizado corretamente
- [ ] Exportação PPTX funcionando
- [ ] Exportação PDF funcionando
