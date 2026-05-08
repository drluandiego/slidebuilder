# SlideBuilder — Guia de Deploy

## 1. Supabase Setup

### 1.1 Criar projeto
1. Acesse [supabase.com](https://supabase.com) e crie uma conta
2. Crie um novo projeto
3. Anote a **Project URL** e a **anon public API key**

### 1.2 Auth — Email + Senha
1. No dashboard do Supabase, vá em **Authentication > Providers**
2. Habilite **Email** provider
3. Em **Authentication > URL Configuration**, configure:
   - Site URL: `https://seu-app.netlify.app`
   - Redirect URLs: `https://seu-app.netlify.app/*`

### 1.3 Rodar migrations
```bash
# Instalar Supabase CLI se não tiver
npm install -g supabase

# Login
supabase login

# Linkar projeto
supabase link --project-ref SEU_PROJECT_REF

# Push das migrations
supabase db push
```

Ou rode manualmente no SQL Editor do Supabase:
1. Vá em **SQL Editor > New query**
2. Cole o conteúdo de `supabase/migrations/001_initial_schema.sql`
3. Execute
4. Repita para `002_rls_policies.sql` e `003_storage_buckets.sql`

### 1.4 Storage Buckets
As migrations já criam os buckets `presentations` e `exports`. Verifique em **Storage** no dashboard.

### 1.5 Edge Functions
```bash
# Deploy das Edge Functions
supabase functions deploy ai-restylize

# Configurar secrets
supabase secrets set OPENAI_API_KEY=sk-...
supabase secrets set SUPABASE_URL=https://SEU-PROJECT.supabase.co
supabase secrets set SUPABASE_SERVICE_ROLE_KEY=eyJ...
```

## 2. Netlify Setup

### 2.1 Deploy do frontend
1. Acesse [netlify.com](https://netlify.com)
2. **Add new site > Import an existing project**
3. Conecte seu repositório Git
4. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`

### 2.2 Environment Variables
No Netlify, vá em **Site settings > Environment variables** e adicione:
```
VITE_SUPABASE_URL=https://SEU-PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...
```

## 3. OpenAI API Key
1. Acesse [platform.openai.com](https://platform.openai.com)
2. Crie uma API key
3. Configure no Supabase secrets (passo 1.5)

## 4. Testar
1. Acesse seu app no Netlify
2. Crie uma conta (email + senha)
3. Faça upload de um PPTX ou PDF
4. Acompanhe o processamento no dashboard

## Estrutura final do projeto
```
slidebuilder/
├── src/                 # Frontend React + Tailwind Bento
├── supabase/
│   ├── functions/       # Edge Functions (ai-restylize)
│   └── migrations/      # Schema + RLS + Storage
├── dist/                # Build output (Netlify)
├── netlify.toml         # Configuração Netlify
└── DEPLOY.md            # Este arquivo
```
