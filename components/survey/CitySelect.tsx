'use client';

import { useMemo, useState } from 'react';
import { CITIES } from '@/lib/cities';

type Props = {
  value: string | null;
  onChange: (v: string) => void;
};

function normalize(s: string) {
  return s
    .toLocaleLowerCase('tr-TR')
    .replace(/ı/g, 'i')
    .replace(/ş/g, 's')
    .replace(/ç/g, 'c')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ö/g, 'o');
}

export function CitySelect({ value, onChange }: Props) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    if (!query) return CITIES;
    const q = normalize(query);
    return CITIES.filter((c) => normalize(c).includes(q));
  }, [query]);

  return (
    <div className="mt-6">
      <label className="block">
        <span className="sr-only">İl ara</span>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="İl ara… (örn. İzmir)"
          className="focus-ring w-full rounded-xl border border-border bg-white/60 px-4 py-3 text-ink outline-none placeholder:text-muted/70 focus:border-accent"
          aria-label="İl ara"
        />
      </label>

      <div
        className="mt-3 max-h-64 overflow-y-auto rounded-xl border border-border bg-white/60"
        role="listbox"
        aria-label="İl listesi"
      >
        {filtered.length === 0 ? (
          <p className="px-4 py-6 text-center text-sm text-muted">Eşleşen il yok.</p>
        ) : (
          <ul className="divide-y divide-border">
            {filtered.map((c) => {
              const selected = value === c;
              return (
                <li key={c}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={selected}
                    onClick={() => onChange(c)}
                    className={`focus-ring flex w-full items-center justify-between px-4 py-2.5 text-left text-sm transition-colors ${
                      selected ? 'bg-accent-soft/60 text-ink' : 'hover:bg-bg'
                    }`}
                  >
                    <span>{c}</span>
                    {selected && <span className="text-accent">✓</span>}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
