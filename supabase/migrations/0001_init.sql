-- Okulda Güven, Gelecekte Huzur — anonim anket veritabanı şeması
-- Tek tablo. RLS açık. Sadece service-role yazabilir.

create extension if not exists "pgcrypto";

create table if not exists public.survey_responses (
  id            uuid primary key default gen_random_uuid(),
  submitted_at  timestamptz not null default now(),
  kademe        text not null check (kademe in ('lise', 'universite')),
  il            text not null,
  guvenlik_skor smallint check (guvenlik_skor between 1 and 10),
  answers       jsonb not null,
  pilot         boolean not null default false
);

create index if not exists idx_survey_responses_kademe on public.survey_responses (kademe);
create index if not exists idx_survey_responses_il on public.survey_responses (il);
create index if not exists idx_survey_responses_submitted_at on public.survey_responses (submitted_at desc);

alter table public.survey_responses enable row level security;

-- Hiç policy yok = anon istemci insert/select edemez. Service-role anahtarı RLS'i bypass eder.
