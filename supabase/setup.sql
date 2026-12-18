create schema if not exists boli_private;
revoke all on schema boli_private from public,anon,authenticated;
create table if not exists boli_private.calls (day date primary key, starts integer not null, last_call timestamptz not null);
alter table boli_private.calls enable row level security;
create table if not exists boli_private.voice_burst (id boolean primary key default true check (id), window_start timestamptz not null, requests integer not null);
alter table boli_private.voice_burst enable row level security;
revoke all on boli_private.voice_burst from public,anon,authenticated;
