-- FinMind 基础扩展与 pgvector 支持
create extension if not exists "uuid-ossp";
create extension if not exists "pgcrypto";
create extension if not exists vector;

-- 知识分块表由 Prisma 创建普通字段后，本迁移负责向量列与向量索引。
-- 若使用 Supabase CLI 全量初始化，可先执行 prisma migrate deploy，再执行本文件。
alter table if exists knowledge_chunks
  add column if not exists embedding vector(1024);

create index if not exists knowledge_chunks_embedding_idx
  on knowledge_chunks
  using hnsw (embedding vector_cosine_ops);

create index if not exists knowledge_chunks_lookup_idx
  on knowledge_chunks (source_book, chapter, module_id, topic, depth_level);

-- 将 pgvector 的余弦距离封装为可复用的相似度分数函数。
create or replace function match_knowledge_chunks(
  query_embedding vector(1024),
  match_limit int default 5,
  min_similarity float default 0.0
)
returns table (
  id uuid,
  content text,
  source_book text,
  chapter text,
  page_range text,
  module_id int,
  topic text,
  depth_level text,
  similarity float
)
language sql stable
as $$
  select
    kc.id,
    kc.content,
    kc.source_book,
    kc.chapter,
    kc.page_range,
    kc.module_id,
    kc.topic,
    kc.depth_level,
    1 - (kc.embedding <=> query_embedding) as similarity
  from knowledge_chunks kc
  where kc.embedding is not null
    and 1 - (kc.embedding <=> query_embedding) >= min_similarity
  order by kc.embedding <=> query_embedding
  limit match_limit;
$$;
