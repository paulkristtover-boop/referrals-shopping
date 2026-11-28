-- Real-people catalog: platform + service (not only referral links)
-- price_usd column stores NGN (legacy name)

alter table public.packages
  add column if not exists platform text not null default 'web';

alter table public.packages
  add column if not exists service_kind text not null default 'referral_signup';

alter table public.packages
  add column if not exists unit_label text not null default 'results';

alter table public.packages
  add column if not exists description text;

comment on column public.packages.platform is 'web|telegram|whatsapp|instagram|tiktok|youtube|facebook|x|app';
comment on column public.packages.service_kind is 'referral_signup|referral_deposit|follow|like|view|join|install|comment';

-- Keep existing referral packs tagged
update public.packages
  set platform = 'web',
      service_kind = case when category = 'gambling' then 'referral_deposit' else 'referral_signup' end,
      unit_label = case when category = 'gambling' then 'deposits' else 'signups' end
  where coalesce(platform, 'web') = 'web'
    and service_kind in ('referral_signup', 'referral_deposit')
    or service_kind = 'referral_signup';

-- Upsert helper pattern: deactivate old social test rows then insert catalog
update public.packages set active = false
  where name like 'RP %' or name like 'Real ·%';

-- Real-people social / channel packages (₦) — higher than bot panels, proof-based
insert into public.packages (name, category, referrals, price_usd, active, platform, service_kind, unit_label, description)
select * from (values
  -- Instagram
  ('Real · IG follow 25', 'regular', 25, 3500, true, 'instagram', 'follow', 'follows', 'Real people follow your IG · screenshot proof'),
  ('Real · IG follow 50', 'regular', 50, 6500, true, 'instagram', 'follow', 'follows', 'Real people follow your IG · screenshot proof'),
  ('Real · IG follow 100', 'regular', 100, 12000, true, 'instagram', 'follow', 'follows', 'Real people follow your IG · screenshot proof'),
  ('Real · IG like 50', 'regular', 50, 2500, true, 'instagram', 'like', 'likes', 'Real people like a post · proof required'),
  ('Real · IG like 100', 'regular', 100, 4500, true, 'instagram', 'like', 'likes', 'Real people like a post · proof required'),
  -- TikTok
  ('Real · TT follow 25', 'regular', 25, 4000, true, 'tiktok', 'follow', 'follows', 'Real people follow your TikTok'),
  ('Real · TT follow 50', 'regular', 50, 7500, true, 'tiktok', 'follow', 'follows', 'Real people follow your TikTok'),
  ('Real · TT like 50', 'regular', 50, 2800, true, 'tiktok', 'like', 'likes', 'Real people like a TikTok video'),
  ('Real · TT view 200', 'regular', 200, 3000, true, 'tiktok', 'view', 'views', 'Real people watch · lighter proof'),
  -- Telegram / WhatsApp / X
  ('Real · TG join 25', 'regular', 25, 3000, true, 'telegram', 'join', 'joins', 'Real people join your Telegram group/channel'),
  ('Real · TG join 50', 'regular', 50, 5500, true, 'telegram', 'join', 'joins', 'Real people join your Telegram group/channel'),
  ('Real · WA join 25', 'regular', 25, 3200, true, 'whatsapp', 'join', 'joins', 'Real people join WhatsApp group/channel'),
  ('Real · X follow 25', 'regular', 25, 3500, true, 'x', 'follow', 'follows', 'Real people follow on X'),
  -- YouTube / Facebook / App
  ('Real · YT sub 20', 'regular', 20, 5000, true, 'youtube', 'follow', 'subs', 'Real people subscribe · proof'),
  ('Real · FB follow 25', 'regular', 25, 3000, true, 'facebook', 'follow', 'follows', 'Real people follow FB page'),
  ('Real · App install 20', 'regular', 20, 6000, true, 'app', 'install', 'installs', 'Real people install + open app · strong proof'),
  -- Referral line (named clearly in catalog)
  ('Signup 20', 'regular', 20, 1500, true, 'web', 'referral_signup', 'signups', 'CPA: real people sign up via your link'),
  ('Signup 50', 'regular', 50, 3500, true, 'web', 'referral_signup', 'signups', 'CPA: real people sign up via your link'),
  ('Signup 100', 'regular', 100, 6500, true, 'web', 'referral_signup', 'signups', 'CPA: real people sign up via your link'),
  ('Deposit 20', 'gambling', 20, 2700, true, 'web', 'referral_deposit', 'deposits', 'CPA: signup + deposit via your link'),
  ('Deposit 50', 'gambling', 50, 6300, true, 'web', 'referral_deposit', 'deposits', 'CPA: signup + deposit via your link')
) as v(name, category, referrals, price_usd, active, platform, service_kind, unit_label, description)
where not exists (
  select 1 from public.packages p where p.name = v.name
);

-- If name exists, refresh price/meta
update public.packages p set
  price_usd = v.price_usd,
  referrals = v.referrals,
  active = true,
  platform = v.platform,
  service_kind = v.service_kind,
  unit_label = v.unit_label,
  description = v.description,
  category = v.category
from (values
  ('Real · IG follow 25', 25, 3500, 'instagram', 'follow', 'follows', 'Real people follow your IG · screenshot proof', 'regular'),
  ('Real · IG follow 50', 50, 6500, 'instagram', 'follow', 'follows', 'Real people follow your IG · screenshot proof', 'regular'),
  ('Real · IG follow 100', 100, 12000, 'instagram', 'follow', 'follows', 'Real people follow your IG · screenshot proof', 'regular'),
  ('Real · IG like 50', 50, 2500, 'instagram', 'like', 'likes', 'Real people like a post · proof required', 'regular'),
  ('Real · IG like 100', 100, 4500, 'instagram', 'like', 'likes', 'Real people like a post · proof required', 'regular'),
  ('Real · TT follow 25', 25, 4000, 'tiktok', 'follow', 'follows', 'Real people follow your TikTok', 'regular'),
  ('Real · TT follow 50', 50, 7500, 'tiktok', 'follow', 'follows', 'Real people follow your TikTok', 'regular'),
  ('Real · TT like 50', 50, 2800, 'tiktok', 'like', 'likes', 'Real people like a TikTok video', 'regular'),
  ('Real · TT view 200', 200, 3000, 'tiktok', 'view', 'views', 'Real people watch · lighter proof', 'regular'),
  ('Real · TG join 25', 25, 3000, 'telegram', 'join', 'joins', 'Real people join your Telegram group/channel', 'regular'),
  ('Real · TG join 50', 50, 5500, 'telegram', 'join', 'joins', 'Real people join your Telegram group/channel', 'regular'),
  ('Real · WA join 25', 25, 3200, 'whatsapp', 'join', 'joins', 'Real people join WhatsApp group/channel', 'regular'),
  ('Real · X follow 25', 25, 3500, 'x', 'follow', 'follows', 'Real people follow on X', 'regular'),
  ('Real · YT sub 20', 20, 5000, 'youtube', 'follow', 'subs', 'Real people subscribe · proof', 'regular'),
  ('Real · FB follow 25', 25, 3000, 'facebook', 'follow', 'follows', 'Real people follow FB page', 'regular'),
  ('Real · App install 20', 20, 6000, 'app', 'install', 'installs', 'Real people install + open app · strong proof', 'regular'),
  ('Signup 20', 20, 1500, 'web', 'referral_signup', 'signups', 'CPA: real people sign up via your link', 'regular'),
  ('Signup 50', 50, 3500, 'web', 'referral_signup', 'signups', 'CPA: real people sign up via your link', 'regular'),
  ('Signup 100', 100, 6500, 'web', 'referral_signup', 'signups', 'CPA: real people sign up via your link', 'regular'),
  ('Deposit 20', 20, 2700, 'web', 'referral_deposit', 'deposits', 'CPA: signup + deposit via your link', 'gambling'),
  ('Deposit 50', 50, 6300, 'web', 'referral_deposit', 'deposits', 'CPA: signup + deposit via your link', 'gambling')
) as v(name, referrals, price_usd, platform, service_kind, unit_label, description, category)
where p.name = v.name;
