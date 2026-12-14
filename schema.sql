-- مخطط مبدئي لقاعدة بيانات المنصة. يُنفّذ لاحقاً داخل Supabase SQL Editor.
create table if not exists public.service_requests (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  phone text not null,
  service_name text not null,
  details text,
  status text not null default 'new',
  created_at timestamptz not null default now()
);
-- لا تفعّل صلاحيات وصول عامة قبل إعداد تسجيل الدخول وسياسات RLS المناسبة.
alter table public.service_requests enable row level security;
