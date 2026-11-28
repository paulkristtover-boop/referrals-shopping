-- Growth shop (Owlet reseller): orders, optional service cache
create table if not exists public.growth_orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  service_id text not null,
  service_name text,
  link text not null,
  quantity integer not null check (quantity > 0),
  user_paid_ngn numeric(12,2) not null check (user_paid_ngn >= 0),
  cost_estimate_ngn numeric(12,2),
  owlet_order_id text,
  owlet_status text default 'Pending',
  remains text,
  start_count text,
  charge text,
  proofs jsonb default '[]'::jsonb,
  refill_id text,
  error_message text,
  status text not null default 'pending'
    check (status in ('pending', 'processing', 'completed', 'partial', 'canceled', 'refunded', 'failed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists growth_orders_user_idx on public.growth_orders (user_id, created_at desc);
create index if not exists growth_orders_owlet_idx on public.growth_orders (owlet_order_id);

alter table public.growth_orders enable row level security;

drop policy if exists growth_orders_select_own on public.growth_orders;
create policy growth_orders_select_own on public.growth_orders
  for select using (auth.uid() = user_id or public.is_admin());

-- Debit wallet and create pending growth order
create or replace function public.debit_for_growth(
  p_service_id text,
  p_service_name text,
  p_link text,
  p_quantity integer,
  p_user_paid_ngn numeric,
  p_cost_estimate_ngn numeric default null
) returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  bal numeric;
  oid uuid;
begin
  if uid is null then raise exception 'Not authenticated'; end if;
  if p_quantity is null or p_quantity < 1 then raise exception 'Invalid quantity'; end if;
  if p_user_paid_ngn is null or p_user_paid_ngn < 50 then raise exception 'Minimum ₦50'; end if;
  if p_link is null or length(btrim(p_link)) < 8 then raise exception 'Invalid link'; end if;

  select balance into bal from public.profiles where id = uid for update;
  if bal is null then raise exception 'Profile not found'; end if;
  if bal < p_user_paid_ngn then raise exception 'Insufficient balance'; end if;

  update public.profiles set balance = balance - p_user_paid_ngn where id = uid;

  insert into public.growth_orders (
    user_id, service_id, service_name, link, quantity,
    user_paid_ngn, cost_estimate_ngn, status
  ) values (
    uid, p_service_id, nullif(p_service_name, ''), btrim(p_link), p_quantity,
    p_user_paid_ngn, p_cost_estimate_ngn, 'pending'
  ) returning id into oid;

  return oid;
end;
$$;

grant execute on function public.debit_for_growth(text, text, text, integer, numeric, numeric) to authenticated;

create or replace function public.refund_growth_order(p_order_id uuid, p_error text default null)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  o record;
begin
  select * into o from public.growth_orders where id = p_order_id for update;
  if o is null then raise exception 'Order not found'; end if;
  if o.status in ('refunded', 'completed') then return; end if;

  update public.profiles set balance = balance + o.user_paid_ngn where id = o.user_id;
  update public.growth_orders
  set status = 'refunded',
      error_message = coalesce(p_error, error_message),
      updated_at = now()
  where id = p_order_id;
end;
$$;
