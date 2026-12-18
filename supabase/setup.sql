create schema if not exists boli_private;
revoke all on schema boli_private from public,anon,authenticated;
create table if not exists boli_private.calls (day date primary key, starts integer not null, last_call timestamptz not null);
alter table boli_private.calls enable row level security;
