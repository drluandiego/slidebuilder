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
