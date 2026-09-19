-- Allow visitors to submit contact messages through the API.
alter table public.message enable row level security;

do $$
begin
  if not exists (
    select 1
    from pg_policies
    where schemaname = 'public'
      and tablename = 'message'
      and policyname = 'Allow public contact submissions'
  ) then
    create policy "Allow public contact submissions"
      on public.message
      for insert
      to anon, authenticated
      with check (true);
  end if;
end
$$;