-- Airtime / data / utility bills (wallet debit + Flutterwave bills)
create table if not exists public.bill_orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  category text not null check (category in ('airtime', 'data', 'electricity', 'cable', 'other')),
  biller_code text not null,
  biller_name text,
  customer text not null,
  amount numeric(12,2) not null check (amount >= 50),
  status text not null default 'pending'
    check (status in ('pending', 'success', 'failed', 'refunded')),
  flw_reference text,
  flw_tx_id text,
  flw_response jsonb,
  error_message text,
  created_at timestamptz not null default now()
);

create index if not exists bill_orders_user_idx on public.bill_orders (user_id, created_at desc);

alter table public.bill_orders enable row level security;

drop policy if exists bill_orders_select_own on public.bill_orders;
create policy bill_orders_select_own on public.bill_orders
  for select using (auth.uid() = user_id or public.is_admin());

-- Debit wallet + insert pending bill (server completes FLW)
create or replace function public.debit_for_bill(
  p_category text,
  p_biller_code text,
  p_biller_name text,
  p_customer text,
  p_amount numeric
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
  if p_amount is null or p_amount < 50 then raise exception 'Minimum ₦50'; end if;
  if p_customer is null or length(btrim(p_customer)) < 6 then raise exception 'Invalid customer / phone'; end if;

  select balance into bal from public.profiles where id = uid for update;
  if bal is null then raise exception 'Profile not found'; end if;
  if bal < p_amount then raise exception 'Insufficient balance'; end if;

  update public.profiles set balance = balance - p_amount where id = uid;

  insert into public.bill_orders (user_id, category, biller_code, biller_name, customer, amount, status)
  values (uid, p_category, p_biller_code, nullif(p_biller_name, ''), btrim(p_customer), p_amount, 'pending')
  returning id into oid;

  return oid;
end;
$$;

grant execute on function public.debit_for_bill(text, text, text, text, numeric) to authenticated;

-- Refund on failed bill (service role / admin)
create or replace function public.refund_bill_order(p_order_id uuid, p_error text default null)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  o record;
begin
  select * into o from public.bill_orders where id = p_order_id for update;
  if o is null then raise exception 'Order not found'; end if;
  if o.status = 'refunded' then return; end if;
  if o.status = 'success' then raise exception 'Already success'; end if;

  update public.profiles set balance = balance + o.amount where id = o.user_id;
  update public.bill_orders
    set status = 'refunded',
        error_message = coalesce(p_error, error_message),
        flw_response = coalesce(flw_response, '{}'::jsonb)
  where id = p_order_id;
end;
$$;

-- Mark success (service role)
create or replace function public.complete_bill_order(
  p_order_id uuid,
  p_flw_reference text,
  p_flw_tx_id text,
  p_response jsonb
) returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.bill_orders
  set status = 'success',
      flw_reference = p_flw_reference,
      flw_tx_id = p_flw_tx_id,
      flw_response = p_response
  where id = p_order_id and status = 'pending';
end;
$$;
