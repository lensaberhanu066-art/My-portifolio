-- Contact submissions use SUPABASE_SECRET_KEY in the server-only API route.
alter table public.message enable row level security;

drop policy if exists "Allow public contact submissions" on public.message;

revoke insert on table public.message from anon, authenticated;