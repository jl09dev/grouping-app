-- 互補分組 App：Supabase 資料表、權限規則、即時同步
-- 用法：Supabase 後台 → SQL Editor → New query → 整段貼上 → Run
-- 可以重複執行（會先刪掉舊的規則再建立）

-- ========== 1. 資料表（對應 docs/SYSTEM.md 第 4 節）==========
-- id 一律用文字，因為前端會自己指定 id（例如 class-ABC123）

create table if not exists public.profiles (
  id text primary key,                       -- = 登入帳號的 id
  email text,
  display_name text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.classes (
  id text primary key default gen_random_uuid()::text,
  code text not null unique,
  name text not null,
  teacher_id text not null,
  class_size int not null check (class_size between 2 and 60),
  group_count int not null check (group_count >= 1),
  status text not null default 'collecting' check (status in ('collecting','grouping','grouped')),
  demo_fill boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.groups (
  id text primary key default gen_random_uuid()::text,
  class_id text not null references public.classes(id) on delete cascade,
  group_no int not null,
  current_stage text not null default 'plan',
  mascot_form text not null default 'egg',
  mascot_palette text not null default 'think',
  mascot_accessory text not null default 'pet-none',
  mascot_food int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.class_members (
  id text primary key default gen_random_uuid()::text,
  class_id text not null references public.classes(id) on delete cascade,
  user_id text not null,                     -- 真人 = 登入帳號 id；假同學 = fake- 開頭
  answers jsonb not null default '[]',
  roles jsonb not null default '[]',
  primary_role text,
  ready boolean not null default false,
  group_id text references public.groups(id) on delete set null,
  avatar jsonb not null default '{}',
  coins int not null default 0,
  created_at timestamptz not null default now(),
  unique (class_id, user_id)
);

create table if not exists public.tasks (
  id text primary key default gen_random_uuid()::text,
  group_id text not null references public.groups(id) on delete cascade,
  name text not null,
  stage text not null,
  fit_roles jsonb not null default '[]',
  effort int not null default 1,
  steps jsonb not null default '[]',
  assignee_id text,
  delivered_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.todo_checks (
  id text primary key default gen_random_uuid()::text,
  task_id text not null references public.tasks(id) on delete cascade,
  step_index int not null,
  checked_by text not null,
  checked_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  unique (task_id, step_index)
);

create table if not exists public.messages (
  id text primary key default gen_random_uuid()::text,
  group_id text not null references public.groups(id) on delete cascade,
  user_id text not null,
  text text not null check (char_length(text) between 1 and 500),
  created_at timestamptz not null default now()
);

create table if not exists public.notifications (
  id text primary key default gen_random_uuid()::text,
  user_id text not null,                     -- 收到通知的人
  type text not null,
  text text not null,
  read boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.reward_log (
  id text primary key default gen_random_uuid()::text,
  user_id text not null,
  reward_key text not null,
  amount int not null,
  created_at timestamptz not null default now(),
  unique (user_id, reward_key)               -- 同一個人同一個獎勵只能領一次
);

create table if not exists public.owned_items (
  id text primary key default gen_random_uuid()::text,
  user_id text not null,
  item_id text not null,
  created_at timestamptz not null default now(),
  unique (user_id, item_id)
);

-- ========== 2. 判斷「我屬於哪些班、哪些組」的小工具 ==========

create or replace function public.my_class_ids() returns setof text
language sql stable security definer set search_path = public as $$
  select class_id from class_members where user_id = auth.uid()::text
  union
  select id from classes where teacher_id = auth.uid()::text
$$;

create or replace function public.my_group_ids() returns setof text
language sql stable security definer set search_path = public as $$
  select group_id from class_members where user_id = auth.uid()::text and group_id is not null
  union
  select g.id from groups g join classes c on c.id = g.class_id where c.teacher_id = auth.uid()::text
$$;

-- ========== 3. 權限規則（RLS）==========

do $$ declare t text; p record; begin
  foreach t in array array['profiles','classes','groups','class_members','tasks','todo_checks','messages','notifications','reward_log','owned_items'] loop
    execute format('alter table public.%I enable row level security', t);
    for p in select policyname from pg_policies where schemaname = 'public' and tablename = t loop
      execute format('drop policy %I on public.%I', p.policyname, t);
    end loop;
  end loop;
end $$;

-- 使用者：登入的人都看得到暱稱；只能建立、修改自己的資料
create policy "profiles 讀取" on public.profiles for select to authenticated using (true);
create policy "profiles 新增自己" on public.profiles for insert to authenticated with check (id = auth.uid()::text);
create policy "profiles 修改自己" on public.profiles for update to authenticated using (id = auth.uid()::text);

-- 班級：登入的人都能用代碼查詢；自己當老師才能建立；班上的人和老師能修改狀態
create policy "classes 讀取" on public.classes for select to authenticated using (true);
-- 測試用課程代碼（config.js 的 TEST_CLASS_CODE）：可以建立「假老師」是自己的測試班
create policy "classes 建立" on public.classes for insert to authenticated with check (
  teacher_id = auth.uid()::text or teacher_id = 'fake-teacher-' || auth.uid()::text
);
create policy "classes 修改" on public.classes for update to authenticated using (id in (select public.my_class_ids()));

-- 班級成員：只看得到自己班；可以加入自己，或替自己班加入假同學；同班可以修改（分組時要寫入大家的組別）
create policy "class_members 讀取" on public.class_members for select to authenticated using (class_id in (select public.my_class_ids()));
create policy "class_members 加入" on public.class_members for insert to authenticated with check (
  user_id = auth.uid()::text or (user_id like 'fake-%' and class_id in (select public.my_class_ids()))
);
create policy "class_members 修改" on public.class_members for update to authenticated using (class_id in (select public.my_class_ids()));
create policy "class_members 刪除" on public.class_members for delete to authenticated using (class_id in (select public.my_class_ids()));

-- 組別：自己班的才能讀寫
create policy "groups 讀取" on public.groups for select to authenticated using (class_id in (select public.my_class_ids()));
create policy "groups 新增" on public.groups for insert to authenticated with check (class_id in (select public.my_class_ids()));
create policy "groups 修改" on public.groups for update to authenticated using (class_id in (select public.my_class_ids()));
create policy "groups 刪除" on public.groups for delete to authenticated using (class_id in (select public.my_class_ids()));

-- 任務、待辦：自己組的才能讀寫
create policy "tasks 全部" on public.tasks for all to authenticated
  using (group_id in (select public.my_group_ids())) with check (group_id in (select public.my_group_ids()));
create policy "todo_checks 全部" on public.todo_checks for all to authenticated
  using (task_id in (select id from public.tasks)) with check (task_id in (select id from public.tasks));

-- 聊天：只看得到自己組；只能用自己的身分發言
create policy "messages 讀取" on public.messages for select to authenticated using (group_id in (select public.my_group_ids()));
create policy "messages 發言" on public.messages for insert to authenticated
  with check (
    group_id in (select public.my_group_ids())
    and (
      user_id = auth.uid()::text
      -- demo：同組的假同學可以由組員代為發言（自動回話）
      or (user_id like 'fake-%' and exists (
        select 1 from public.class_members cm where cm.group_id = messages.group_id and cm.user_id = messages.user_id
      ))
    )
  );

-- 通知：只看得到、改得到自己的；登入的人可以寫通知給別人
create policy "notifications 讀取" on public.notifications for select to authenticated using (user_id = auth.uid()::text);
create policy "notifications 新增" on public.notifications for insert to authenticated with check (true);
create policy "notifications 修改" on public.notifications for update to authenticated using (user_id = auth.uid()::text);
create policy "notifications 刪除" on public.notifications for delete to authenticated using (user_id = auth.uid()::text);

-- 金幣紀錄、買過的商品：只有自己
create policy "reward_log 自己" on public.reward_log for all to authenticated
  using (user_id = auth.uid()::text) with check (user_id = auth.uid()::text);
create policy "owned_items 自己" on public.owned_items for all to authenticated
  using (user_id = auth.uid()::text) with check (user_id = auth.uid()::text);

grant select, insert, update, delete on all tables in schema public to authenticated;
grant execute on function public.my_class_ids(), public.my_group_ids() to authenticated;

-- ========== 4. 即時同步 ==========

do $$ declare t text; begin
  foreach t in array array['classes','class_members','groups','tasks','todo_checks','messages','notifications'] loop
    if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = t) then
      execute format('alter publication supabase_realtime add table public.%I', t);
    end if;
  end loop;
end $$;
