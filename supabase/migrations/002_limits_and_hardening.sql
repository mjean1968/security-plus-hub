-- Size limits so one account can't fill the database.
alter table public.user_data add constraint user_data_size check (pg_column_size(data) < 1500000);
alter table public.exam_attempts add constraint exam_attempts_size check (pg_column_size(data) < 2000000);
alter table public.exam_attempts add constraint exam_attempts_id_len check (char_length(id) between 1 and 40);
alter table public.exam_attempts add constraint exam_attempts_scaled check (scaled between 100 and 900);

-- Keep only the newest 50 exams per account.
create or replace function public.trim_exam_attempts() returns trigger
language plpgsql security invoker set search_path = '' as $$
begin
  delete from public.exam_attempts a
  where a.user_id = new.user_id
    and a.id not in (select b.id from public.exam_attempts b where b.user_id = new.user_id order by b.created_at desc limit 50);
  return null;
end $$;
create trigger exam_attempts_trim after insert on public.exam_attempts for each row execute function public.trim_exam_attempts();

-- Anonymous visitors get no access at all; signed-in users only reach their own rows via RLS.
revoke all on public.user_data, public.exam_attempts from anon;
revoke execute on function public.trim_exam_attempts() from anon, authenticated, public;
