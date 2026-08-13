-- FinMind 行级安全策略。Supabase Auth 用户 id 会落在 users.id。
-- 以下策略只覆盖通过 Supabase 客户端访问的核心表，Prisma 使用 service_role
-- 访问时不受 RLS 限制。

alter table users enable row level security;
alter table learning_progress enable row level security;
alter table quiz_records enable row level security;
alter table quiz_answers enable row level security;
alter table error_book enable row level security;
alter table flashcards enable row level security;
alter table flashcard_reviews enable row level security;
alter table feynman_records enable row level security;
alter table project_progress enable row level security;
alter table notes enable row level security;
alter table bookmarks enable row level security;
alter table study_sessions enable row level security;
alter table chat_history enable row level security;
alter table learning_paths enable row level security;

create policy "users_select_own" on users
  for select using (auth.uid() = id);

create policy "users_update_own" on users
  for update using (auth.uid() = id);

create policy "learning_progress_select_own" on learning_progress
  for select using (auth.uid() = user_id);

create policy "learning_progress_insert_own" on learning_progress
  for insert with check (auth.uid() = user_id);

create policy "learning_progress_update_own" on learning_progress
  for update using (auth.uid() = user_id);

create policy "quiz_records_select_own" on quiz_records
  for select using (auth.uid() = user_id);

create policy "quiz_records_insert_own" on quiz_records
  for insert with check (auth.uid() = user_id);

create policy "quiz_records_update_own" on quiz_records
  for update using (auth.uid() = user_id);

create policy "quiz_answers_select_own" on quiz_answers
  for select using (
    exists (
      select 1 from quiz_records qr
      where qr.id = quiz_answers.quiz_record_id and qr.user_id = auth.uid()
    )
  );

create policy "quiz_answers_insert_own" on quiz_answers
  for insert with check (
    exists (
      select 1 from quiz_records qr
      where qr.id = quiz_answers.quiz_record_id and qr.user_id = auth.uid()
    )
  );

create policy "error_book_select_own" on error_book
  for select using (auth.uid() = user_id);

create policy "error_book_insert_own" on error_book
  for insert with check (auth.uid() = user_id);

create policy "error_book_update_own" on error_book
  for update using (auth.uid() = user_id);

create policy "flashcards_select_own" on flashcards
  for select using (auth.uid() = user_id);

create policy "flashcards_insert_own" on flashcards
  for insert with check (auth.uid() = user_id);

create policy "flashcards_update_own" on flashcards
  for update using (auth.uid() = user_id);

create policy "flashcard_reviews_select_own" on flashcard_reviews
  for select using (auth.uid() = user_id);

create policy "flashcard_reviews_insert_own" on flashcard_reviews
  for insert with check (auth.uid() = user_id);

create policy "feynman_records_select_own" on feynman_records
  for select using (auth.uid() = user_id);

create policy "feynman_records_insert_own" on feynman_records
  for insert with check (auth.uid() = user_id);

create policy "project_progress_select_own" on project_progress
  for select using (auth.uid() = user_id);

create policy "project_progress_insert_own" on project_progress
  for insert with check (auth.uid() = user_id);

create policy "project_progress_update_own" on project_progress
  for update using (auth.uid() = user_id);

create policy "notes_select_own" on notes
  for select using (auth.uid() = user_id);

create policy "notes_insert_own" on notes
  for insert with check (auth.uid() = user_id);

create policy "notes_update_own" on notes
  for update using (auth.uid() = user_id);

create policy "bookmarks_select_own" on bookmarks
  for select using (auth.uid() = user_id);

create policy "bookmarks_insert_own" on bookmarks
  for insert with check (auth.uid() = user_id);

create policy "bookmarks_delete_own" on bookmarks
  for delete using (auth.uid() = user_id);

create policy "study_sessions_select_own" on study_sessions
  for select using (auth.uid() = user_id);

create policy "study_sessions_insert_own" on study_sessions
  for insert with check (auth.uid() = user_id);

create policy "study_sessions_update_own" on study_sessions
  for update using (auth.uid() = user_id);

create policy "chat_history_select_own" on chat_history
  for select using (auth.uid() = user_id);

create policy "chat_history_insert_own" on chat_history
  for insert with check (auth.uid() = user_id);

create policy "learning_paths_select_own" on learning_paths
  for select using (auth.uid() = user_id);

create policy "learning_paths_insert_own" on learning_paths
  for insert with check (auth.uid() = user_id);

create policy "learning_paths_update_own" on learning_paths
  for update using (auth.uid() = user_id);
