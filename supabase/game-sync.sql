-- 在 schema.sql 之後執行。可重複執行；不匯入舊瀏覽器的金幣。
begin;

-- 與 data/items.js 一致的伺服器商品目錄，價格不接受前端輸入。
create or replace function public.ga_item(p_id text) returns jsonb
language sql immutable set search_path = public as $$
  select value from jsonb_array_elements('[
    {"id":"skin-1","slot":"skin","price":0},{"id":"skin-2","slot":"skin","price":0},{"id":"skin-3","slot":"skin","price":0},
    {"id":"hair-short","slot":"hair","price":0},{"id":"hair-long","slot":"hair","price":0},
    {"id":"hair-bun","slot":"hair","price":30},{"id":"hair-spiky","slot":"hair","price":30},
    {"id":"hair-imp-navy-casual","slot":"hair","price":0},
    {"id":"hair-sh-pixel-look","slot":"hair","price":0},
    {"id":"hair-imp-pixel-look","slot":"hair","price":0},
    {"id":"hair-cf-pixel-look","slot":"hair","price":0},
    {"id":"hair-pl-pixel-look","slot":"hair","price":0},
    {"id":"hair-me-pixel-look","slot":"hair","price":0},
    {"id":"hair-sp-pixel-look","slot":"hair","price":0},
    {"id":"hair-co-pixel-look","slot":"hair","price":0},
    {"id":"hair-tw-pixel-look","slot":"hair","price":0},
    {"id":"hair-ri-pixel-look","slot":"hair","price":0},
    {"id":"outfit-tee","slot":"outfit","price":0},{"id":"outfit-hoodie","slot":"outfit","price":0},
    {"id":"outfit-suit","slot":"outfit","price":60},{"id":"outfit-lab","slot":"outfit","price":60},
    {"id":"outfit-imp-navy-casual","slot":"outfit","price":0},
    {"id":"outfit-sh-pixel-look","slot":"outfit","price":0},
    {"id":"outfit-imp-pixel-look","slot":"outfit","price":0},
    {"id":"outfit-cf-pixel-look","slot":"outfit","price":0},
    {"id":"outfit-pl-pixel-look","slot":"outfit","price":0},
    {"id":"outfit-me-pixel-look","slot":"outfit","price":0},
    {"id":"outfit-sp-pixel-look","slot":"outfit","price":0},
    {"id":"outfit-co-pixel-look","slot":"outfit","price":0},
    {"id":"outfit-tw-pixel-look","slot":"outfit","price":0},
    {"id":"outfit-ri-pixel-look","slot":"outfit","price":0},
    {"id":"shoes-default","slot":"shoes","price":0},
    {"id":"SH-shoes","slot":"shoes","price":0},
    {"id":"IMP-shoes","slot":"shoes","price":0},
    {"id":"PL-shoes","slot":"shoes","price":0},
    {"id":"CO-shoes","slot":"shoes","price":0},
    {"id":"TW-shoes","slot":"shoes","price":0},
    {"id":"hat-none","slot":"hat","price":0},{"id":"hat-cap","slot":"hat","price":20},{"id":"hat-crown","slot":"hat","price":120},{"id":"hat-grad","slot":"hat","price":80},
    {"id":"hat-beanie","slot":"hat","price":30},{"id":"hat-beret","slot":"hat","price":40},{"id":"hat-straw","slot":"hat","price":40},{"id":"hat-flower","slot":"hat","price":50},{"id":"hat-bunny","slot":"hat","price":60},{"id":"hat-witch","slot":"hat","price":100},
    {"id":"acc-none","slot":"acc","price":0},{"id":"acc-glasses","slot":"acc","price":20},{"id":"acc-laptop","slot":"acc","price":50},{"id":"acc-coffee","slot":"acc","price":15},
    {"id":"acc-boba","slot":"acc","price":20},{"id":"acc-book","slot":"acc","price":25},{"id":"acc-sunglasses","slot":"acc","price":30},{"id":"acc-balloon","slot":"acc","price":35},{"id":"acc-wand","slot":"acc","price":70},
    {"id":"acc-pixel-camera","slot":"acc","price":0},
    {"id":"acc-pixel-thermos","slot":"acc","price":0},
    {"id":"acc-pixel-plant","slot":"acc","price":0},
    {"id":"pet-none","slot":"pet","price":0},{"id":"pet-ribbon","slot":"pet","price":30},{"id":"pet-cap","slot":"pet","price":40},{"id":"pet-scarf","slot":"pet","price":40}
  ]'::jsonb) where value->>'id' = p_id
$$;

-- 獎勵與購物共用每帳號的資料庫交易鎖；唯一鍵也防止重送。
create or replace function public.ga_claim_reward(p_type text, p_key text) returns int
language plpgsql security definer set search_path = public as $$
declare
  uid text := auth.uid()::text;
  amount int;
  affected int;
  day_key text;
begin
  if uid is null then raise exception '請先登入'; end if;
  perform pg_advisory_xact_lock(hashtextextended(uid, 0));
  amount := case p_type when 'finishAvatar' then 10 when 'icebreakerDone' then 20
    when 'todoChecked' then 5 when 'taskDelivered' then 30 when 'stageHandoff' then 50
    when 'minigameWin' then 15 when 'chatFirstMessage' then 5 end;
  if amount is null or p_key is null or length(p_key) = 0 then raise exception '無效的獎勵'; end if;
  if exists(select 1 from reward_log where user_id=uid and reward_key=p_type||':'||p_key) then return 0; end if;
  if p_type='minigameWin' then
    day_key := (now() at time zone 'UTC')::date::text;
    if (select count(*) from reward_log where user_id=uid and reward_key like 'minigameWin:%'
        and (created_at at time zone 'UTC')::date=day_key::date) >= 3 then return 0; end if;
  end if;
  insert into reward_log(user_id,reward_key,amount) values(uid,p_type||':'||p_key,amount)
    on conflict (user_id,reward_key) do nothing;
  get diagnostics affected = row_count;
  if affected=0 then return 0; end if;
  update class_members set coins=(select coalesce(sum(r.amount),0) from reward_log r where r.user_id=uid) where user_id=uid;
  return amount;
end $$;

-- 一筆交易同時扣款與給物品，失敗會一起回滾；並發不同商品也不會超支。
create or replace function public.ga_purchase_item(p_item text) returns boolean
language plpgsql security definer set search_path = public as $$
declare uid text := auth.uid()::text; item jsonb; price int; balance bigint;
begin
  if uid is null then raise exception '請先登入'; end if;
  perform pg_advisory_xact_lock(hashtextextended(uid,0));
  item := ga_item(p_item);
  if item is null then raise exception '找不到商品'; end if;
  price := (item->>'price')::int;
  if price=0 or exists(select 1 from owned_items where user_id=uid and item_id=p_item) then return false; end if;
  select coalesce(sum(amount),0) into balance from reward_log where user_id=uid;
  if balance<price then return false; end if;
  insert into reward_log(user_id,reward_key,amount) values(uid,'purchase:'||p_item,-price);
  insert into owned_items(user_id,item_id) values(uid,p_item);
  update class_members set coins=balance-price where user_id=uid;
  return true;
end $$;

-- 使用既有 class_members.avatar，不新增 profiles 欄位；只接受自己的部件。
create or replace function public.ga_save_avatar(p_member text, p_avatar jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare uid text := auth.uid()::text; slot text; item jsonb; saved jsonb; primary_role_id text;
begin
  if uid is null then raise exception '請先登入'; end if;
  perform pg_advisory_xact_lock(hashtextextended(uid,0));
  select primary_role into primary_role_id from class_members where id=p_member and user_id=uid;
  if not found then raise exception '找不到自己的班級資料'; end if;
  foreach slot in array array['skin','hair','outfit','hat','acc','shoes'] loop
    item := ga_item(case when slot = 'shoes' then coalesce(p_avatar->>slot, 'shoes-default') else p_avatar->>slot end);
    if item is null or item->>'slot'<>slot then raise exception '無效的穿搭部位'; end if;
    if (item->>'price')::int>0 and not exists(select 1 from owned_items where user_id=uid and item_id=item->>'id') then
      raise exception '尚未擁有這個部件';
    end if;
  end loop;
  if coalesce(p_avatar->>'hairColor','') not in ('black','brown','blonde','pink','blue','silver')
    or coalesce(p_avatar->>'outfitColor','') not in ('sky','lemon','mint','peach','lilac','cream') then raise exception '無效的穿搭顏色'; end if;
  select jsonb_object_agg(key,value) into saved from jsonb_each(p_avatar)
    where key in ('skin','hair','outfit','hat','acc','hairColor','outfitColor','shoes');
  saved := saved || jsonb_build_object('role',primary_role_id,'saved',true);
  update class_members set avatar=saved where id=p_member and user_id=uid;
  return saved;
end $$;

-- 金幣與物品只能經交易函式寫入；保留自己的讀取權限。
drop policy if exists "reward_log 自己" on public.reward_log;
drop policy if exists "owned_items 自己" on public.owned_items;
drop policy if exists "reward_log 讀取自己" on public.reward_log;
drop policy if exists "owned_items 讀取自己" on public.owned_items;
create policy "reward_log 讀取自己" on public.reward_log for select to authenticated using (user_id=auth.uid()::text);
create policy "owned_items 讀取自己" on public.owned_items for select to authenticated using (user_id=auth.uid()::text);
revoke all on function public.ga_item(text), public.ga_claim_reward(text,text), public.ga_purchase_item(text), public.ga_save_avatar(text,jsonb) from public, anon;
grant execute on function public.ga_claim_reward(text,text), public.ga_purchase_item(text), public.ga_save_avatar(text,jsonb) to authenticated;

do $$ declare t text; begin
  foreach t in array array['reward_log','owned_items'] loop
    if not exists(select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename=t) then
      execute format('alter publication supabase_realtime add table public.%I',t);
    end if;
  end loop;
end $$;
commit;
