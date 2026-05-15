'use client';

import { useEffect } from 'react';
import type { ChoiceOption } from '@/lib/survey/types';

type SingleProps = {
  mode: 'single';
  options: ChoiceOption[];
  value: string | null;
  onChange: (v: string) => void;
  allowOther?: boolean;
  otherValue?: string;
  onOtherChange?: (v: string) => void;
};

type MultiProps = {
  mode: 'multi';
  options: ChoiceOption[];
  value: string[];
  onChange: (v: string[]) => void;
  allowOther?: boolean;
  otherValue?: string;
  onOtherChange?: (v: string) => void;
};

type Props = SingleProps | MultiProps;

export function ChoiceInput(props: Props) {
  const isSingle = props.mode === 'single';
  const selectedSet = new Set(isSingle ? (props.value ? [props.value] : []) : props.value);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (/^[1-9]$/.test(e.key)) {
        const idx = parseInt(e.key, 10) - 1;
        const opt = props.options[idx];
        if (!opt) return;
        toggle(opt.value);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.options, props.value]);

  function toggle(v: string) {
    if (isSingle) {
      props.onChange(v);
    } else {
      const set = new Set(props.value);
      set.has(v) ? set.delete(v) : set.add(v);
      props.onChange(Array.from(set));
    }
  }

  return (
    <div
      role={isSingle ? 'radiogroup' : 'group'}
      className="mt-6 space-y-2.5"
    >
      {props.options.map((opt, idx) => {
        const selected = selectedSet.has(opt.value);
        return (
          <button
            key={opt.value}
            type="button"
            role={isSingle ? 'radio' : 'checkbox'}
            aria-checked={selected}
            onClick={() => toggle(opt.value)}
            className={`focus-ring group flex w-full items-start gap-3 rounded-xl border px-4 py-3.5 text-left transition-all ${
              selected
                ? 'border-accent bg-accent-soft/50'
                : 'border-border bg-white/50 hover:border-ink/30 hover:bg-white'
            }`}
          >
            <span
              aria-hidden
              className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border text-xs font-semibold ${
                selected ? 'border-accent bg-accent text-white' : 'border-ink/20 text-muted'
              }`}
            >
              {selected ? '✓' : idx + 1}
            </span>
            <span className="flex-1">
              <span className="block font-medium text-ink">{opt.label}</span>
              {opt.description && (
                <span className="mt-1 block text-sm leading-relaxed text-ink/70">
                  {opt.description}
                </span>
              )}
            </span>
          </button>
        );
      })}

      {props.allowOther && props.onOtherChange && (
        <label className="block pt-2">
          <span className="mb-1.5 block text-sm font-medium text-muted">
            Diğer (isteğe bağlı, kendi cümlenle)
          </span>
          <input
            type="text"
            value={props.otherValue ?? ''}
            onChange={(e) => props.onOtherChange?.(e.target.value)}
            maxLength={500}
            placeholder="Yazabilirsin…"
            className="focus-ring w-full rounded-xl border border-border bg-white/60 px-4 py-3 text-ink outline-none placeholder:text-muted/70 focus:border-accent"
          />
        </label>
      )}
    </div>
  );
}
