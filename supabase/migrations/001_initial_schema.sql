-- Tipos enumerados
create type presentation_status as enum ('uploaded', 'extracting', 'processing', 'completed', 'failed');
create type job_type as enum ('extract', 'restyle', 'export_pdf');
create type job_status as enum ('pending', 'processing', 'completed', 'failed');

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
  original_file_path text,
  original_file_size int,
  original_file_type text check (original_file_type in ('pptx', 'pdf')),
  status presentation_status default 'uploaded',
  brand_kit_id uuid,
  design_style_id text,
  deck_brief jsonb,
  total_slides int,
  html_slides jsonb,
  generated_file_path text,
  error_message text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Slides (conteúdo extraído e gerado)
create table slides (
  id uuid default gen_random_uuid() primary key,
  presentation_id uuid references presentations(id) on delete cascade not null,
  slide_index int not null,
  slide_type text default 'content',
  original_title text,
  original_content text,
  original_notes text,
  generated_title text,
  generated_content text,
  generated_html text,
  layout_type text,
  image_prompts text[],
  status text default 'pending',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Brand Kits (templates de estilo salvos)
create table brand_kits (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade not null,
  name text not null,
  description text,
  colors jsonb not null,
  fonts jsonb not null,
  logo jsonb,
  style jsonb not null,
  design_style_id text,
  is_default boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Jobs de processamento (fila simples)
create table jobs (
  id uuid default gen_random_uuid() primary key,
  presentation_id uuid references presentations(id) on delete cascade not null,
  job_type job_type not null,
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

-- Trigger: criar perfil automaticamente ao criar usuário
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
