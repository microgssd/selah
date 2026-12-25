-- Selah: one-time database setup for Supabase.
-- In your Supabase project open SQL Editor, paste this whole file and press Run. Running it twice is safe.

create table if not exists app_users (
  id text primary key, name text not null, email text not null unique, "emailVerified" boolean not null, image text,
  "createdAt" timestamptz not null default now(), "updatedAt" timestamptz not null default now()
);
create table if not exists app_sessions (
  id text primary key, "expiresAt" timestamptz not null, token text not null unique, "createdAt" timestamptz not null default now(), "updatedAt" timestamptz not null,
  "ipAddress" text, "userAgent" text, "userId" text not null references app_users (id) on delete cascade
);
create table if not exists app_accounts (
  id text primary key, "accountId" text not null, "providerId" text not null, "userId" text not null references app_users (id) on delete cascade,
  "accessToken" text, "refreshToken" text, "idToken" text, "accessTokenExpiresAt" timestamptz, "refreshTokenExpiresAt" timestamptz, scope text, password text,
  "createdAt" timestamptz not null default now(), "updatedAt" timestamptz not null
);
create table if not exists app_verifications (
  id text primary key, identifier text not null, value text not null, "expiresAt" timestamptz not null, "createdAt" timestamptz not null default now(), "updatedAt" timestamptz not null default now()
);
create table if not exists app_rate_limits (id text primary key, key text not null unique, count integer not null, "lastRequest" bigint not null);

-- Progress, highlights, notes and prayers: one row for each saved thing.
create table if not exists user_data (
  user_id text not null references app_users (id) on delete cascade, k text not null, v jsonb, t bigint not null, primary key (user_id, k)
);
-- Selah Plus. Rows are written only by signed messages from the payment provider.
create table if not exists memberships (
  id text primary key, provider text not null, sub text not null, customer text, user_id text not null,
  plan text not null check (plan in ('monthly', 'yearly', 'family')), status text not null check (status in ('active', 'trialing', 'past_due', 'ending', 'ended')),
  until bigint not null, at bigint not null, family text[] not null default '{}'
);
-- Selah AI: questions used each day, and saved answers to the suggested questions.
create table if not exists ai_usage (user_id text not null references app_users (id) on delete cascade, day date not null, n integer not null default 0, primary key (user_id, day));
create table if not exists ai_answers (id text primary key, answer jsonb not null, at timestamptz not null default now());

create index if not exists app_sessions_user on app_sessions ("userId");
create index if not exists app_accounts_user on app_accounts ("userId");
create index if not exists app_verifications_identifier on app_verifications (identifier);
create index if not exists memberships_user on memberships (user_id);
create index if not exists memberships_family on memberships using gin (family);

-- Supabase also offers every table in "public" over the web. These lines close that door:
-- only Selah's own server, using the database password, can read or write them.
do $$
declare t text;
begin
  foreach t in array array['app_users', 'app_sessions', 'app_accounts', 'app_verifications', 'app_rate_limits', 'user_data', 'memberships', 'ai_usage', 'ai_answers'] loop
    execute format('alter table public.%I enable row level security', t);
    if exists (select 1 from pg_roles where rolname = 'anon') then execute format('revoke all on public.%I from anon, authenticated', t); end if;
  end loop;
end $$;
