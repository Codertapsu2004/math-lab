-- Math Lab · cho phép Math Lab lưu tiến trình bài học vào cùng máy chủ tài khoản với Physics Lab.
-- Chạy một lần trong Supabase, mục SQL Editor. Chạy lại nhiều lần vẫn an toàn.
-- Tệp không xoá bảng, không xoá hay sửa dòng dữ liệu nào; chỉ nới hai điều kiện kiểm tra của bảng lesson_progress:
--   1. mã bài được phép có chữ m ở đầu (m10-1 là Bài 1 Toán 10), để không trùng với bài cùng số của Vật lí;
--   2. bài Toán có tới 12 phần, nên số phần tối đa nâng từ 7 lên 20.
-- Các bảng khác (ghi chú, câu đã làm, sổ tay câu sai) đã nhận mã bài dạng này, không cần đổi.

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
