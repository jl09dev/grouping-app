-- 新增 6 頂帽子、5 個配件到伺服器商品目錄（可重複執行）。
create or replace function public.ga_item(p_id text) returns jsonb
language sql immutable set search_path = public as $$
  select value from jsonb_array_elements('[
    {"id":"skin-1","slot":"skin","price":0},{"id":"skin-2","slot":"skin","price":0},{"id":"skin-3","slot":"skin","price":0},
    {"id":"hair-short","slot":"hair","price":0},{"id":"hair-long","slot":"hair","price":0},
    {"id":"hair-bun","slot":"hair","price":30},{"id":"hair-spiky","slot":"hair","price":30},
    {"id":"outfit-tee","slot":"outfit","price":0},{"id":"outfit-hoodie","slot":"outfit","price":0},
    {"id":"outfit-suit","slot":"outfit","price":60},{"id":"outfit-lab","slot":"outfit","price":60},
    {"id":"hat-none","slot":"hat","price":0},{"id":"hat-cap","slot":"hat","price":20},{"id":"hat-crown","slot":"hat","price":120},{"id":"hat-grad","slot":"hat","price":80},
    {"id":"hat-beanie","slot":"hat","price":30},{"id":"hat-beret","slot":"hat","price":40},{"id":"hat-straw","slot":"hat","price":40},{"id":"hat-flower","slot":"hat","price":50},{"id":"hat-bunny","slot":"hat","price":60},{"id":"hat-witch","slot":"hat","price":100},
    {"id":"acc-none","slot":"acc","price":0},{"id":"acc-glasses","slot":"acc","price":20},{"id":"acc-laptop","slot":"acc","price":50},{"id":"acc-coffee","slot":"acc","price":15},
    {"id":"acc-boba","slot":"acc","price":20},{"id":"acc-book","slot":"acc","price":25},{"id":"acc-sunglasses","slot":"acc","price":30},{"id":"acc-balloon","slot":"acc","price":35},{"id":"acc-wand","slot":"acc","price":70},
    {"id":"pet-none","slot":"pet","price":0},{"id":"pet-ribbon","slot":"pet","price":30},{"id":"pet-cap","slot":"pet","price":40},{"id":"pet-scarf","slot":"pet","price":40}
  ]'::jsonb) where value->>'id' = p_id
$$;
