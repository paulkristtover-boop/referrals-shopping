-- Remove signup+deposit product from active catalog
update public.packages
set active = false
where category = 'gambling'
   or service_kind = 'referral_deposit'
   or name ilike '%deposit%';
