-- Bucket para arquivos originais
insert into storage.buckets (id, name, public)
values ('presentations', 'presentations', false)
on conflict (id) do nothing;

-- Bucket para arquivos exportados
insert into storage.buckets (id, name, public)
values ('exports', 'exports', false)
on conflict (id) do nothing;

-- Políticas para presentations bucket

create policy "Users can upload own presentations"
  on storage.objects for insert
  with check (
    bucket_id = 'presentations' and auth.uid() is not null
  );

create policy "Users can view own presentations"
  on storage.objects for select
  using (
    bucket_id = 'presentations' and auth.uid() is not null
  );

create policy "Users can delete own presentations"
  on storage.objects for delete
  using (
    bucket_id = 'presentations' and auth.uid() is not null
  );

-- Políticas para exports bucket

create policy "Users can upload own exports"
  on storage.objects for insert
  with check (
    bucket_id = 'exports' and auth.uid() is not null
  );

create policy "Users can view own exports"
  on storage.objects for select
  using (
    bucket_id = 'exports' and auth.uid() is not null
  );

create policy "Users can delete own exports"
  on storage.objects for delete
  using (
    bucket_id = 'exports' and auth.uid() is not null
  );
