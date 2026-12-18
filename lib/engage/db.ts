import postgres from "postgres";

// 連線字串：Vercel → Storage 接上 Supabase 或 Neon 時會自動注入其中一個。
function dbUrl(): string | undefined {
  const raw =
    process.env.ENGAGE_DATABASE_URL ||
    process.env.POSTGRES_URL ||
    process.env.DATABASE_URL ||
    process.env.SUPABASE_POSTGRES_URL;
  if (!raw) return undefined;
  // Vercel 注入的網址會帶 ?sslmode=require&supa=base-pooler.x 之類的參數；
  // postgres 套件會把不認得的參數當成伺服器設定送出而連不上，所以全部拿掉，SSL 由下面自己設。
  try {
    const u = new URL(raw);
    u.search = "";
    return u.toString();
  } catch {
    return raw;
  }
}

type Sql = ReturnType<typeof postgres>;
const g = globalThis as unknown as { __engageSql?: Sql; __engageReady?: Promise<void> };

export function hasDb(): boolean {
  return Boolean(dbUrl());
}

export function sql(): Sql {
  if (!g.__engageSql) {
    const url = dbUrl();
    if (!url) throw new Error("ENGAGE_NO_DB");
    const local = /@(localhost|127\.0\.0\.1)[:/]/.test(url);
    g.__engageSql = postgres(url, {
      prepare: false, // 相容 Supabase / Neon 的連線池（transaction mode）
      max: 3,
      idle_timeout: 20,
      connect_timeout: 10,
      ssl: local ? false : "require",
      onnotice: () => {},
    });
  }
  return g.__engageSql;
}

const MIGRATION = `
create schema if not exists engage;

create table if not exists engage.config (
  key text primary key,
  value text not null
);

create table if not exists engage.readers (
  id bigserial primary key,
  site text not null,
  email text not null,
  nickname text not null,
  newsletter boolean not null default false,
  consent_version text,
  consent_at timestamptz,
  verified_at timestamptz,
  first_slug text,
  created_at timestamptz not null default now(),
  unique (site, email)
);

create table if not exists engage.codes (
  id bigserial primary key,
  site text not null,
  email text not null,
  slug text not null,
  code_hash text not null,
  attempts int not null default 0,
  expires_at timestamptz not null,
  used_at timestamptz,
  ip_hash text,
  created_at timestamptz not null default now()
);
create index if not exists codes_email_idx on engage.codes (site, email, created_at desc);

create table if not exists engage.comments (
  id bigserial primary key,
  site text not null,
  slug text not null,
  reader_id bigint not null references engage.readers(id),
  nickname text not null,
  body text not null,
  keyword_matched boolean not null default false,
  hidden_at timestamptz,
  ip_hash text,
  created_at timestamptz not null default now()
);
create index if not exists comments_slug_idx on engage.comments (site, slug, created_at desc);

-- 按讚：每位驗證過的讀者對每則留言最多一個讚
create table if not exists engage.likes (
  comment_id bigint not null references engage.comments(id),
  reader_id bigint not null references engage.readers(id),
  created_at timestamptz not null default now(),
  primary key (comment_id, reader_id)
);

create table if not exists engage.files (
  site text not null,
  slug text not null,
  filename text not null,
  mime text not null,
  content bytea not null,
  sha256 text not null,
  updated_at timestamptz not null default now(),
  primary key (site, slug)
);

create table if not exists engage.download_tokens (
  id bigserial primary key,
  site text not null,
  slug text not null,
  reader_id bigint not null references engage.readers(id),
  token_hash text not null unique,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

create table if not exists engage.downloads (
  id bigserial primary key,
  token_id bigint not null references engage.download_tokens(id),
  site text not null,
  slug text not null,
  reader_id bigint not null,
  ip_hash text,
  user_agent text,
  created_at timestamptz not null default now()
);

create table if not exists engage.pow_used (
  salt text primary key,
  created_at timestamptz not null default now()
);

-- 每一個動作（含被擋下的）都記在這裡
create table if not exists engage.events (
  id bigserial primary key,
  site text not null,
  type text not null,
  slug text,
  reader_id bigint,
  email_hash text,
  ip_hash text,
  meta jsonb,
  created_at timestamptz not null default now()
);
create index if not exists events_type_idx on engage.events (type, created_at desc);
create index if not exists events_ip_idx on engage.events (ip_hash, type, created_at desc);
create index if not exists events_email_idx on engage.events (email_hash, type, created_at desc);

alter table engage.config enable row level security;
alter table engage.readers enable row level security;
alter table engage.codes enable row level security;
alter table engage.comments enable row level security;
alter table engage.files enable row level security;
alter table engage.download_tokens enable row level security;
alter table engage.downloads enable row level security;
alter table engage.pow_used enable row level security;
alter table engage.events enable row level security;
alter table engage.likes enable row level security;

do $$
begin
  if exists (select 1 from pg_roles where rolname = 'anon') then
    execute 'revoke all on schema engage from anon';
    execute 'revoke all on all tables in schema engage from anon';
  end if;
  if exists (select 1 from pg_roles where rolname = 'authenticated') then
    execute 'revoke all on schema engage from authenticated';
    execute 'revoke all on all tables in schema engage from authenticated';
  end if;
end $$;
`;

export async function ready(): Promise<Sql> {
  const s = sql();
  if (!g.__engageReady) {
    g.__engageReady = (async () => {
      await s.begin(async (tx) => {
        await tx.unsafe("select pg_advisory_xact_lock(778899)");
        await tx.unsafe(MIGRATION);
      });
    })().catch((e) => {
      g.__engageReady = undefined;
      throw e;
    });
  }
  await g.__engageReady;
  return s;
}
