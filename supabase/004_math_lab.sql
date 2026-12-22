-- Math Lab và Physics Lab · TỆP CÀI ĐẶT MÁY CHỦ ĐẦY ĐỦ (dùng chung cho hai web).
-- Chạy một lần trong Supabase › SQL Editor: dán cả tệp rồi bấm Run.
-- Tệp tự tạo những bảng còn thiếu (hồ sơ, tiến trình, ghi chú, câu đã làm, sổ tay sai lầm, bộ đếm lượt truy cập),
-- nên chạy được cả khi chưa từng chạy các tệp 001, 002, 003 của Physics Lab. Chạy lại nhiều lần vẫn an toàn:
-- không xoá bảng, không xoá hay sửa dòng dữ liệu nào đã có.

-- ===== Phần A. Các bảng học tập (nội dung tệp 001 và 002 của Physics Lab, mã bài nhận thêm dạng m10-1 của Math Lab) =====
-- Physics Lab · Giai đoạn 2 và 3: tài khoản, tiến trình học, sổ tay, câu đã làm, sổ tay sai lầm.
-- Chạy một lần trong Supabase › SQL Editor. Chạy lại cũng an toàn: không xoá bảng, không xoá dữ liệu.
-- Mọi bảng bật Row Level Security: mỗi người chỉ đọc và ghi dữ liệu của chính mình.

create extension if not exists pgcrypto;

-- 1. Hồ sơ ------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '' check (char_length(display_name) <= 60),
  grade smallint check (grade in (10, 11, 12)),
  goal text not null default '' check (char_length(goal) <= 200),
  interests text[] not null default '{}',
  role text not null default 'student' check (role in ('student', 'teacher', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Tạo hồ sơ khi có tài khoản mới; tên hiển thị lấy từ lúc đăng kí.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, display_name, grade)
  values (new.id,
          left(coalesce(new.raw_user_meta_data->>'display_name', ''), 60),
          case when new.raw_user_meta_data->>'grade' in ('10','11','12') then (new.raw_user_meta_data->>'grade')::smallint end)
  on conflict (id) do nothing;
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Người dùng không tự đổi vai trò của mình; chỉ quản trị viên đổi được.
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
$$;
create or replace function public.guard_profile() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.role is distinct from old.role and not public.is_admin() then
    new.role := old.role;
  end if;
  new.updated_at := now();
  return new;
end $$;
drop trigger if exists profiles_guard on public.profiles;
create trigger profiles_guard before update on public.profiles
  for each row execute function public.guard_profile();

-- 2. Tiến trình bài học -------------------------------------------------------
create table if not exists public.lesson_progress (
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  lesson_id text not null check (lesson_id ~ '^m?(10|11|12)-[0-9]{1,2}$'),
  status text not null default 'dang-hoc' check (status in ('dang-hoc', 'hoan-thanh')),
  steps_seen smallint[] not null default '{}',
  last_step smallint not null default 1 check (last_step between 1 and 20),
  checks_done smallint not null default 0,
  started_at timestamptz not null default now(),
  last_active_at timestamptz not null default now(),
  completed_at timestamptz,
  primary key (user_id, lesson_id)
);

-- 3. Hoạt động gần đây (một dòng cho mỗi việc có ý nghĩa, không ghi từng thao tác nhỏ)
create table if not exists public.learning_events (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  kind text not null check (kind in ('mo-bai', 'xong-bai', 'luyen-tap', 'lam-de', 'mo-hinh', 'ghi-chu', 'on-cau-sai')),
  ref text not null check (char_length(ref) <= 80),
  title text not null default '' check (char_length(title) <= 160),
  data jsonb not null default '{}',
  created_at timestamptz not null default now()
);
create index if not exists learning_events_user_time on public.learning_events (user_id, created_at desc);

-- 4. Nội dung đã lưu -----------------------------------------------------------
create table if not exists public.bookmarks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  kind text not null check (kind in ('bai', 'mo-hinh', 'thi-nghiem', 'hien-tuong', 'cong-thuc', 'vi-du', 'de')),
  ref text not null check (char_length(ref) <= 120),
  title text not null check (char_length(title) <= 200),
  href text not null default '' check (char_length(href) <= 200),
  list text not null default 'Đã lưu' check (char_length(list) between 1 and 40),
  created_at timestamptz not null default now(),
  unique (user_id, kind, ref, list)
);

-- 5. Ghi chú cá nhân -------------------------------------------------------------
create table if not exists public.notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  lesson_id text not null check (char_length(lesson_id) <= 40),
  lesson_title text not null default '' check (char_length(lesson_title) <= 200),
  body text not null check (char_length(body) between 1 and 20000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists notes_user_time on public.notes (user_id, updated_at desc);

-- 6. Mỗi lần trả lời một câu -------------------------------------------------------
create table if not exists public.answers (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  client_id uuid not null,
  question_key text not null check (char_length(question_key) <= 200),
  lesson_id text not null default '' check (char_length(lesson_id) <= 40),
  source text not null check (source in ('bai-hoc', 'luyen-tap', 'kiem-tra', 'de', 'on-tap')),
  level text not null default '' check (char_length(level) <= 10),
  chosen jsonb not null,
  is_correct boolean not null,
  viewed_solution boolean not null default false,
  created_at timestamptz not null default now(),
  unique (user_id, client_id)
);
create index if not exists answers_user_time on public.answers (user_id, created_at desc);
create index if not exists answers_user_lesson on public.answers (user_id, lesson_id);

-- 7. Sổ tay sai lầm: một dòng cho mỗi câu đã từng sai, lịch sử nằm ở bảng answers ----------
create table if not exists public.mistakes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  question_key text not null check (char_length(question_key) <= 200),
  lesson_id text not null default '' check (char_length(lesson_id) <= 40),
  lesson_title text not null default '' check (char_length(lesson_title) <= 200),
  level text not null default '' check (char_length(level) <= 10),
  question jsonb not null,          -- đề, các phương án, đáp án đúng, lời giải: chụp lại lúc làm sai
  last_chosen jsonb not null,
  wrong_count integer not null default 1,
  right_count integer not null default 0,
  status text not null default 'can-on' check (status in ('can-on', 'da-hieu', 'da-vung')),
  category text check (category in ('ly-thuyet', 'cong-thuc', 'ban-chat', 'don-vi', 'bien-doi', 'dang-bai', 'doc-de', 'khai-niem', 'doan')),
  note text not null default '' check (char_length(note) <= 2000),
  review_step smallint not null default 0,
  due_at timestamptz not null default now() + interval '1 day',
  first_wrong_at timestamptz not null default now(),
  last_attempt_at timestamptz not null default now(),
  unique (user_id, question_key)
);
create index if not exists mistakes_user_due on public.mistakes (user_id, status, due_at);

-- Ghi một câu trả lời. Sai: thêm vào sổ tay sai lầm (hoặc tăng số lần sai) và hẹn ôn sau 1 ngày.
-- Đúng ở một câu đang có trong sổ: lùi lịch ôn ra 3, 7, 14 ngày; đúng ở mốc 14 ngày thì coi là đã vững.
-- client_id chống ghi trùng khi mạng chập chờn và trình duyệt gửi lại.
create or replace function public.record_answer(
  p_client_id uuid, p_question_key text, p_lesson_id text, p_lesson_title text, p_source text,
  p_level text, p_question jsonb, p_chosen jsonb, p_is_correct boolean, p_viewed_solution boolean default false
) returns jsonb
language plpgsql security invoker set search_path = public as $$
declare
  uid uuid := auth.uid();
  steps int[] := array[1, 3, 7, 14];
  m public.mistakes;
  inserted boolean;
begin
  if uid is null then raise exception 'Cần đăng nhập'; end if;
  insert into public.answers (user_id, client_id, question_key, lesson_id, source, level, chosen, is_correct, viewed_solution)
  values (uid, p_client_id, p_question_key, coalesce(p_lesson_id, ''), p_source, coalesce(p_level, ''), p_chosen, p_is_correct, coalesce(p_viewed_solution, false))
  on conflict (user_id, client_id) do nothing
  returning true into inserted;
  if inserted is null then
    return jsonb_build_object('saved', true, 'duplicate', true);
  end if;

  select * into m from public.mistakes where user_id = uid and question_key = p_question_key;
  if not p_is_correct then
    insert into public.mistakes (user_id, question_key, lesson_id, lesson_title, level, question, last_chosen)
    values (uid, p_question_key, coalesce(p_lesson_id, ''), coalesce(p_lesson_title, ''), coalesce(p_level, ''), p_question, p_chosen)
    on conflict (user_id, question_key) do update set
      wrong_count = mistakes.wrong_count + 1, last_chosen = excluded.last_chosen, question = excluded.question,
      status = 'can-on', review_step = 0, due_at = now() + interval '1 day', last_attempt_at = now();
    return jsonb_build_object('saved', true, 'mistake', true);
  elsif m.id is not null then
    update public.mistakes set
      right_count = right_count + 1,
      review_step = least(m.review_step + 1, 4),
      status = case when m.review_step + 1 >= 4 then 'da-vung' else 'can-on' end,
      due_at = now() + make_interval(days => steps[least(m.review_step + 2, 4)]),
      last_attempt_at = now()
    where id = m.id;
    return jsonb_build_object('saved', true, 'mistake', true, 'improved', true);
  end if;
  return jsonb_build_object('saved', true);
end $$;

-- 8. Lưu một lần chạy mô phỏng do học sinh chủ động bấm lưu -------------------------------
create table if not exists public.sim_runs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  model_slug text not null check (char_length(model_slug) <= 80),
  model_title text not null default '' check (char_length(model_title) <= 200),
  params jsonb not null default '{}',
  note text not null default '' check (char_length(note) <= 2000),
  created_at timestamptz not null default now()
);

-- 9. Quyền: mỗi người chỉ thấy và sửa dữ liệu của mình ------------------------------------
alter table public.profiles enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.learning_events enable row level security;
alter table public.bookmarks enable row level security;
alter table public.notes enable row level security;
alter table public.answers enable row level security;
alter table public.mistakes enable row level security;
alter table public.sim_runs enable row level security;

drop policy if exists "doc ho so cua minh" on public.profiles;
create policy "doc ho so cua minh" on public.profiles for select using (id = auth.uid() or public.is_admin());
drop policy if exists "sua ho so cua minh" on public.profiles;
create policy "sua ho so cua minh" on public.profiles for update using (id = auth.uid() or public.is_admin()) with check (id = auth.uid() or public.is_admin());

do $$
declare t text;
begin
  foreach t in array array['lesson_progress', 'learning_events', 'bookmarks', 'notes', 'mistakes', 'sim_runs'] loop
    execute format('drop policy if exists "du lieu cua minh" on public.%I', t);
    execute format('create policy "du lieu cua minh" on public.%I for all using (user_id = auth.uid()) with check (user_id = auth.uid())', t);
  end loop;
end $$;
-- Câu trả lời đã ghi thì không sửa, không xoá từ trình duyệt: đó là lịch sử học.
drop policy if exists "doc cau tra loi cua minh" on public.answers;
create policy "doc cau tra loi cua minh" on public.answers for select using (user_id = auth.uid());
drop policy if exists "ghi cau tra loi cua minh" on public.answers;
create policy "ghi cau tra loi cua minh" on public.answers for insert with check (user_id = auth.uid());

grant execute on function public.record_answer(uuid, text, text, text, text, text, jsonb, jsonb, boolean, boolean) to authenticated;
revoke execute on function public.record_answer(uuid, text, text, text, text, text, jsonb, jsonb, boolean, boolean) from public, anon;

-- Quyền dùng bảng (giống tệp 002)

grant usage on schema public to authenticated;

grant select, update on public.profiles to authenticated;
grant select, insert, update, delete on public.lesson_progress, public.learning_events, public.bookmarks,
  public.notes, public.mistakes, public.sim_runs to authenticated;
grant select, insert on public.answers to authenticated;
grant usage, select on all sequences in schema public to authenticated;

-- Khách chưa đăng nhập không được đọc hay ghi bảng nào.
revoke all on public.profiles, public.lesson_progress, public.learning_events, public.bookmarks,
  public.notes, public.answers, public.mistakes, public.sim_runs from anon;


-- Tạo hồ sơ cho những tài khoản đã đăng kí từ trước khi có bảng hồ sơ.
insert into public.profiles (id, display_name, grade)
select u.id, left(coalesce(u.raw_user_meta_data->>'display_name', ''), 60),
       case when u.raw_user_meta_data->>'grade' in ('10','11','12') then (u.raw_user_meta_data->>'grade')::smallint end
from auth.users u
on conflict (id) do nothing;

-- ===== Phần B. Bộ đếm lượt truy cập (nội dung tệp 003 của Physics Lab) =====
-- Physics Lab · Bộ đếm lượt truy cập và trang thống kê cho thầy cô.
-- Chạy một lần trong Supabase › SQL Editor. Chạy lại cũng an toàn: không xoá bảng, không xoá dữ liệu.
-- Bộ đếm chỉ lưu SỐ LƯỢT theo ngày và theo trang. Không lưu ai mở, không lưu địa chỉ IP, không dùng cookie.

-- 1. Bảng đếm --------------------------------------------------------------------
create table if not exists public.page_views_daily (
  day date not null,
  path text not null check (char_length(path) between 1 and 80),
  views bigint not null default 0,
  primary key (day, path)
);
alter table public.page_views_daily enable row level security;
revoke all on public.page_views_daily from anon, authenticated;

-- 2. Ghi một lượt xem ----------------------------------------------------------------
-- p_path là đường dẫn của trang, ví dụ "/hoc/10-9". Đường dẫn "_khach" đếm số máy mở web trong ngày.
create or replace function public.log_view(p_path text) returns void
language plpgsql security definer set search_path = public as $$
declare d date := (now() at time zone 'Asia/Ho_Chi_Minh')::date;
begin
  if p_path is null or char_length(p_path) > 80 or p_path !~ '^(/[a-z0-9\-]*)*$|^_khach$' then return; end if;
  insert into public.page_views_daily (day, path, views) values (d, p_path, 1)
  on conflict (day, path) do update set views = page_views_daily.views + 1;
end $$;
revoke all on function public.log_view(text) from public;
grant execute on function public.log_view(text) to anon, authenticated;

-- 3. Cho phép đặt vai trò quản trị từ SQL Editor ---------------------------------------
-- Học sinh vẫn không tự đổi được vai trò của mình. Chỉ quản trị viên, hoặc người chạy lệnh trong SQL Editor, đổi được.
create or replace function public.guard_profile() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.role is distinct from old.role and auth.uid() is not null and not public.is_admin() then
    new.role := old.role;
  end if;
  new.updated_at := now();
  return new;
end $$;

-- 4. Số liệu cho trang thống kê ---------------------------------------------------
-- Chỉ tài khoản có vai trò admin hoặc teacher gọi được. Không trả về email hay tên học sinh.
create or replace function public.site_stats(p_days int default 30) returns jsonb
language plpgsql security definer set search_path = public, auth as $$
declare d0 date := (now() at time zone 'Asia/Ho_Chi_Minh')::date - greatest(1, least(p_days, 365)) + 1;
begin
  if not exists (select 1 from public.profiles where id = auth.uid() and role in ('admin', 'teacher')) then
    raise exception 'Chỉ thầy cô quản trị mới xem được thống kê';
  end if;
  return jsonb_build_object(
    'days', coalesce((select jsonb_agg(jsonb_build_object('day', g.day::date, 'visitors', coalesce(v.views, 0), 'views', coalesce(p.views, 0)) order by g.day)
       from generate_series(d0, (now() at time zone 'Asia/Ho_Chi_Minh')::date, interval '1 day') as g(day)
       left join (select day, views from public.page_views_daily where path = '_khach') v on v.day = g.day::date
       left join (select day, sum(views) as views from public.page_views_daily where path <> '_khach' group by day) p on p.day = g.day::date), '[]'::jsonb),
    'top', coalesce((select jsonb_agg(t) from (select path, sum(views) as views from public.page_views_daily
       where day >= d0 and path <> '_khach' group by path order by sum(views) desc limit 15) t), '[]'::jsonb),
    'users_total', (select count(*) from auth.users),
    'users_new', (select count(*) from auth.users where created_at >= d0::timestamp at time zone 'Asia/Ho_Chi_Minh'),
    'users_by_grade', coalesce((select jsonb_object_agg(coalesce(grade::text, 'chua-chon'), n) from (select grade, count(*) as n from public.profiles group by grade) g), '{}'::jsonb),
    'active_learners', (select count(distinct user_id) from public.learning_events where created_at >= d0::timestamp at time zone 'Asia/Ho_Chi_Minh')
  );
end $$;
revoke all on function public.site_stats(int) from public, anon;
grant execute on function public.site_stats(int) to authenticated;


-- ===== Phần C. Điều chỉnh cho Math Lab =====
-- Nới điều kiện của bảng tiến trình nếu bảng đã được tạo từ trước bằng tệp 001 cũ.
do $$
declare r record;
begin
  for r in
    select conname from pg_constraint
    where conrelid = 'public.lesson_progress'::regclass and contype = 'c'
      and (pg_get_constraintdef(oid) like '%lesson_id%' or pg_get_constraintdef(oid) like '%last_step%')
  loop
    execute format('alter table public.lesson_progress drop constraint %I', r.conname);
  end loop;
end $$;

alter table public.lesson_progress
  add constraint lesson_progress_lesson_id_check check (lesson_id ~ '^m?(10|11|12)-[0-9]{1,2}$'),
  add constraint lesson_progress_last_step_check check (last_step between 1 and 20);

-- Bộ đếm lượt truy cập cho Math Lab, tách khỏi số của Physics Lab ---------------------------
-- Math Lab ghi đường dẫn bắt đầu bằng /m/ và đếm khách bằng dòng "_khach_m".
-- Hàm log_view nhận thêm "_khach_m"; hàm site_stats của Physics Lab bỏ các dòng của Math Lab ra;
-- hàm mới site_stats_math trả số liệu riêng của Math Lab. Chỉ thầy cô quản trị xem được, như trước.
create or replace function public.log_view(p_path text) returns void
language plpgsql security definer set search_path = public as $$
declare d date := (now() at time zone 'Asia/Ho_Chi_Minh')::date;
begin
  if p_path is null or char_length(p_path) > 80 or p_path !~ '^(/[a-z0-9\-]*)*$|^_khach(_m)?$' then return; end if;
  insert into public.page_views_daily (day, path, views) values (d, p_path, 1)
  on conflict (day, path) do update set views = page_views_daily.views + 1;
end $$;
revoke all on function public.log_view(text) from public;
grant execute on function public.log_view(text) to anon, authenticated;

create or replace function public.site_stats_for(p_days int, p_math boolean) returns jsonb
language plpgsql security definer set search_path = public, auth as $$
declare d0 date := (now() at time zone 'Asia/Ho_Chi_Minh')::date - greatest(1, least(p_days, 365)) + 1;
        k text := case when p_math then '_khach_m' else '_khach' end;
begin
  if not exists (select 1 from public.profiles where id = auth.uid() and role in ('admin', 'teacher')) then
    raise exception 'Chỉ thầy cô quản trị mới xem được thống kê';
  end if;
  return jsonb_build_object(
    'days', coalesce((select jsonb_agg(jsonb_build_object('day', g.day::date, 'visitors', coalesce(v.views, 0), 'views', coalesce(p.views, 0)) order by g.day)
       from generate_series(d0, (now() at time zone 'Asia/Ho_Chi_Minh')::date, interval '1 day') as g(day)
       left join (select day, views from public.page_views_daily where path = k) v on v.day = g.day::date
       left join (select day, sum(views) as views from public.page_views_daily
                  where path not like '\_khach%' and (path like '/m/%') = p_math group by day) p on p.day = g.day::date), '[]'::jsonb),
    'top', coalesce((select jsonb_agg(t) from (select path, sum(views) as views from public.page_views_daily
       where day >= d0 and path not like '\_khach%' and (path like '/m/%') = p_math group by path order by sum(views) desc limit 15) t), '[]'::jsonb),
    'users_total', (select count(*) from auth.users),
    'users_new', (select count(*) from auth.users where created_at >= d0::timestamp at time zone 'Asia/Ho_Chi_Minh'),
    'users_by_grade', coalesce((select jsonb_object_agg(coalesce(grade::text, 'chua-chon'), n) from (select grade, count(*) as n from public.profiles group by grade) g), '{}'::jsonb),
    'active_learners', (select count(distinct user_id) from public.learning_events where created_at >= d0::timestamp at time zone 'Asia/Ho_Chi_Minh'
       and (ref ~ '^m1[0-2]-') = p_math)
  );
end $$;
revoke all on function public.site_stats_for(int, boolean) from public, anon;

create or replace function public.site_stats(p_days int default 30) returns jsonb
language sql security definer set search_path = public as $$ select public.site_stats_for(p_days, false) $$;
create or replace function public.site_stats_math(p_days int default 30) returns jsonb
language sql security definer set search_path = public as $$ select public.site_stats_for(p_days, true) $$;
revoke all on function public.site_stats(int) from public, anon;
revoke all on function public.site_stats_math(int) from public, anon;
grant execute on function public.site_stats(int), public.site_stats_math(int) to authenticated;


-- ===== Đặt tài khoản của thầy làm quản trị (để xem trang Thống kê) =====
-- Bỏ hai dấu gạch ở đầu ba dòng dưới, thay email-cua-thay@vi-du.com bằng email thầy dùng để đăng nhập, rồi chạy riêng ba dòng đó (dòng đầu và dòng cuối tạm tắt rồi bật lại bộ chặn đổi vai trò).
-- alter table public.profiles disable trigger profiles_guard;
-- update public.profiles set role = 'admin' where id = (select id from auth.users where email = 'email-cua-thay@vi-du.com');
-- alter table public.profiles enable trigger profiles_guard;
