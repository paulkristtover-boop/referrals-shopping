-- Expand real-people packages (platform / service_kind / order meta)
alter table public.packages add column if not exists platform text default 'web';
alter table public.packages add column if not exists service_kind text default 'referral_signup';
alter table public.packages add column if not exists unit_label text default 'results';
alter table public.packages add column if not exists description text;
alter table public.packages add column if not exists order_category text default 'traffic';

update public.packages set active = false
where category = 'gambling' or name ilike '%deposit%';

-- Note: primary catalog is src/lib/catalog.ts; this seeds common DB rows for package_id match
insert into public.packages (name, category, referrals, price_usd, active, platform, service_kind, unit_label, description, order_category)
select v.* from (values
  ('Link signup 10', 'regular', 10, 800, true, 'web', 'referral_signup', 'signups', 'Real people', 'traffic'),
  ('Link signup 20', 'regular', 20, 1500, true, 'web', 'referral_signup', 'signups', 'Real people', 'traffic'),
  ('Link signup 50', 'regular', 50, 3500, true, 'web', 'referral_signup', 'signups', 'Real people', 'traffic'),
  ('Link signup 100', 'regular', 100, 6500, true, 'web', 'referral_signup', 'signups', 'Real people', 'traffic'),
  ('Link signup 250', 'regular', 250, 15000, true, 'web', 'referral_signup', 'signups', 'Real people', 'traffic'),
  ('IG follow 25', 'regular', 25, 3500, true, 'instagram', 'follow', 'follows', 'Real people', 'engagement'),
  ('IG follow 50', 'regular', 50, 6500, true, 'instagram', 'follow', 'follows', 'Real people', 'engagement'),
  ('IG follow 100', 'regular', 100, 12000, true, 'instagram', 'follow', 'follows', 'Real people', 'engagement'),
  ('TT follow 25', 'regular', 25, 4000, true, 'tiktok', 'follow', 'follows', 'Real people', 'engagement'),
  ('TG join 25', 'regular', 25, 3000, true, 'telegram', 'join', 'joins', 'Real people', 'community'),
  ('App install 15', 'regular', 15, 5000, true, 'app', 'install', 'installs', 'Real people', 'installs')
) as v(name, category, referrals, price_usd, active, platform, service_kind, unit_label, description, order_category)
where not exists (select 1 from public.packages p where p.name = v.name);
