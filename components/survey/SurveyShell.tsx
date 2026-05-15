'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { ScaleInput } from './ScaleInput';
import { ChoiceInput } from './ChoiceInput';
import { TextInput } from './TextInput';
import { CitySelect } from './CitySelect';
import type { Kademe, Question } from '@/lib/survey/types';
import { PILOT_ACTIVE } from '@/lib/flags';

type AnswerMap = Record<string, unknown>;
type Status = 'idle' | 'submitting' | 'success' | 'error';

const STORAGE_PREFIX = 'oggh:draft:';

function hasValue(q: Question, ans: AnswerMap): boolean {
  const v = ans[q.id];
  if (q.type === 'text') return q.optional ? true : typeof v === 'string' && v.trim().length >= 2;
  if (q.type === 'multi') return Array.isArray(v) && v.length > 0;
  if (q.type === 'single') return typeof v === 'string' && v.length > 0;
  if (q.type === 'scale') return typeof v === 'number';
  if (q.type === 'city') return typeof v === 'string' && v.length > 0;
  return false;
}

export function SurveyShell({
  kademe,
  questions,
  intro,
}: {
  kademe: Kademe;
  questions: Question[];
  intro: string;
}) {
  const storageKey = `${STORAGE_PREFIX}${kademe}`;
  const reduce = useReducedMotion();

  const [step, setStep] = useState(-1); // -1 = intro
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string | null>(null);

  // submit() useCallback memoize edilmiş goNext üzerinden çağrıldığı için
  // stale closure tutar. answers'i ref'te güncel tutuyoruz ki gönderim
  // her zaman son state'i okusun.
  const answersRef = useRef<AnswerMap>(answers);
  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          setAnswers(parsed.answers ?? {});
          if (typeof parsed.step === 'number') setStep(parsed.step);
        }
      }
    } catch {
      /* ignore */
    }
  }, [storageKey]);

  useEffect(() => {
    if (step < 0 || status === 'success') return;
    try {
      sessionStorage.setItem(storageKey, JSON.stringify({ step, answers }));
    } catch {
      /* ignore */
    }
  }, [step, answers, storageKey, status]);

  const total = questions.length;
  const current = step >= 0 && step < total ? questions[step] : null;
  const progress = step < 0 ? 0 : Math.round(((step + 1) / total) * 100);
  const isLast = step === total - 1;
  const canProceed = current ? hasValue(current, answers) : false;

  const setField = useCallback((id: string, value: unknown) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  }, []);

  const goNext = useCallback(() => {
    if (!current || !canProceed) return;
    if (isLast) {
      void submit();
      return;
    }
    setStep((s) => s + 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current, canProceed, isLast]);

  const goBack = useCallback(() => {
    if (step <= 0) return;
    setStep((s) => s - 1);
  }, [step]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (status !== 'idle' || step < 0) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      const inText = tag === 'TEXTAREA' || tag === 'INPUT';
      if (e.key === 'Enter' && !inText && canProceed) {
        e.preventDefault();
        goNext();
      } else if (e.key === 'Enter' && (e.metaKey || e.ctrlKey) && canProceed) {
        e.preventDefault();
        goNext();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        goBack();
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goNext, goBack, canProceed, status, step]);

  async function submit() {
    setStatus('submitting');
    setError(null);
    try {
      const { il, guvenlikSkor, ...rest } = answersRef.current as {
        il?: string;
        guvenlikSkor?: number;
        [k: string]: unknown;
      };

      const res = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kademe,
          il,
          guvenlikSkor,
          answers: rest,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Beklenmeyen bir hata oluştu.');
      }

      setStatus('success');
      try {
        sessionStorage.removeItem(storageKey);
      } catch {
        /* ignore */
      }
    } catch (e) {
      setStatus('error');
      setError(e instanceof Error ? e.message : 'Beklenmeyen bir hata oluştu.');
    }
  }

  if (status === 'success') return <ThankYou kademe={kademe} />;

  return (
    <div className="mx-auto max-w-2xl px-5 py-12 md:px-8 md:py-16">
      <PilotBadge />

      {step < 0 ? (
        <Intro
          intro={intro}
          onStart={() => setStep(0)}
          hasDraft={Object.keys(answers).length > 0}
        />
      ) : (
        <>
          <ProgressBar value={progress} step={step + 1} total={total} />

          <AnimatePresence mode="wait">
            <motion.div
              key={current?.id ?? 'q'}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="mt-8"
            >
              {current && <QuestionView question={current} answers={answers} setField={setField} />}
            </motion.div>
          </AnimatePresence>

          {error && (
            <div
              role="alert"
              className="mt-6 rounded-xl border border-accent/40 bg-accent-soft/40 px-4 py-3 text-sm text-ink"
            >
              {error} <button onClick={() => void submit()} className="underline">Tekrar dene</button>
            </div>
          )}

          <div className="mt-10 flex items-center justify-between">
            <button
              type="button"
              onClick={goBack}
              disabled={step <= 0 || status === 'submitting'}
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-ink/15 px-5 py-2.5 text-sm font-medium text-ink/80 disabled:opacity-40"
            >
              <ArrowLeft size={16} aria-hidden />
              Geri
            </button>

            <button
              type="button"
              onClick={goNext}
              disabled={!canProceed || status === 'submitting'}
              className="focus-ring inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-soft disabled:opacity-40"
            >
              {status === 'submitting'
                ? 'Gönderiliyor…'
                : isLast
                ? 'Manifestoya gönder'
                : 'İlerle'}
              {!isLast && <ArrowRight size={16} aria-hidden />}
            </button>
          </div>

          <p className="mt-6 text-center text-xs text-muted">
            <kbd className="rounded border border-border bg-white px-1.5 py-0.5">Enter</kbd>{' '}
            ilerle ·{' '}
            <kbd className="rounded border border-border bg-white px-1.5 py-0.5">Esc</kbd>{' '}
            geri
          </p>
        </>
      )}
    </div>
  );
}

function PilotBadge() {
  if (!PILOT_ACTIVE) return null;
  return (
    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-highlight/50 bg-highlight/20 px-3 py-1 text-xs font-medium text-ink">
      <Sparkles size={12} aria-hidden /> Pilot test sürümü
    </div>
  );
}

function Intro({
  intro,
  onStart,
  hasDraft,
}: {
  intro: string;
  onStart: () => void;
  hasDraft: boolean;
}) {
  return (
    <div>
      <p className="inline-flex items-center gap-2 rounded-full border border-trust/30 bg-trust/5 px-3 py-1 text-xs font-medium text-trust">
        <ShieldCheck size={14} aria-hidden /> Anonim · IP loglanmaz
      </p>
      <h1 className="mt-5 font-display text-3xl font-semibold leading-tight md:text-4xl">
        Dijital Nabız Portalı
      </h1>
      <p className="mt-5 text-base leading-relaxed text-ink/80">{intro}</p>

      <button
        type="button"
        onClick={onStart}
        className="focus-ring mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-soft"
      >
        {hasDraft ? 'Kaldığın yerden devam et' : 'Başla'}
        <ArrowRight size={16} aria-hidden />
      </button>

      <p className="mt-6 text-xs text-muted">
        Cevaplar yalnızca eğitim kademesi ve il düzeyinde toplulaştırılmış olarak işlenir.
        Detaylar için{' '}
        <Link href="/kvkk" className="underline">
          Anonimlik ve KVKK
        </Link>{' '}
        sayfası.
      </p>
    </div>
  );
}

function ProgressBar({ value, step, total }: { value: number; step: number; total: number }) {
  return (
    <div>
      <div className="flex items-center justify-between text-xs text-muted">
        <span>
          Soru {step} / {total}
        </span>
        <span>%{value}</span>
      </div>
      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-border">
        <motion.div
          initial={false}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.35 }}
          className="h-full bg-accent"
        />
      </div>
    </div>
  );
}

function QuestionView({
  question,
  answers,
  setField,
}: {
  question: Question;
  answers: AnswerMap;
  setField: (id: string, value: unknown) => void;
}) {
  const otherKey = `${question.id}Other`;

  return (
    <div>
      <h2 className="font-display text-2xl font-semibold leading-tight md:text-3xl">
        {question.title}
      </h2>
      {question.subtitle && (
        <p className="mt-2 text-sm leading-relaxed text-ink/70">{question.subtitle}</p>
      )}

      {question.type === 'city' && (
        <CitySelect
          value={(answers[question.id] as string) ?? null}
          onChange={(v) => setField(question.id, v)}
        />
      )}

      {question.type === 'scale' && (
        <ScaleInput
          value={(answers[question.id] as number) ?? null}
          onChange={(v) => setField(question.id, v)}
          min={question.min}
          max={question.max}
          minLabel={question.minLabel}
          maxLabel={question.maxLabel}
        />
      )}

      {question.type === 'single' && (
        <ChoiceInput
          mode="single"
          options={question.options}
          value={(answers[question.id] as string) ?? null}
          onChange={(v) => setField(question.id, v)}
          allowOther={question.allowOther}
          otherValue={(answers[otherKey] as string) ?? ''}
          onOtherChange={(v) => setField(otherKey, v)}
        />
      )}

      {question.type === 'multi' && (
        <ChoiceInput
          mode="multi"
          options={question.options}
          value={(answers[question.id] as string[]) ?? []}
          onChange={(v) => setField(question.id, v)}
          allowOther={question.allowOther}
          otherValue={(answers[otherKey] as string) ?? ''}
          onOtherChange={(v) => setField(otherKey, v)}
        />
      )}

      {question.type === 'text' && (
        <TextInput
          value={(answers[question.id] as string) ?? ''}
          onChange={(v) => setField(question.id, v)}
          placeholder={question.placeholder}
          maxLength={question.maxLength}
        />
      )}
    </div>
  );
}

function ThankYou({ kademe }: { kademe: Kademe }) {
  return (
    <div className="mx-auto max-w-2xl px-5 py-20 text-center md:px-8 md:py-28">
      <p className="inline-flex items-center gap-2 rounded-full border border-trust/30 bg-trust/5 px-3 py-1 text-xs font-medium text-trust">
        <ShieldCheck size={14} aria-hidden /> Cevabın kaydedildi
      </p>
      <h1 className="mt-6 font-display text-4xl font-semibold leading-tight md:text-5xl">
        Sesin manifestonun parçası oldu.
      </h1>
      <p className="mt-5 text-base leading-relaxed text-ink/80">
        Cevapların isimsiz olarak işlendi. Gençlik Manifestosu, Güvenlik Rehberi ve
        Eğitim Kalitesi Endeksi bu verilerle hazırlanacak.
      </p>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="focus-ring inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-soft"
        >
          Ana sayfaya dön
        </Link>
        <Link
          href={kademe === 'lise' ? '/portal/universite' : '/portal/lise'}
          className="focus-ring inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-3 text-sm font-medium text-ink/80"
        >
          {kademe === 'lise' ? 'Üniversite versiyonunu paylaş' : 'Lise versiyonunu paylaş'}
        </Link>
      </div>
    </div>
  );
}
