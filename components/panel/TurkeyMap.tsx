'use client';

import { useMemo, useState } from 'react';
import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup,
} from 'react-simple-maps';
import { scaleLinear } from 'd3-scale';
import type { IlData } from '@/lib/panel/types';

// GeoJSON'daki bazı il isimleri bizimkilerle uyumsuz — alias tablosu
const NAME_ALIASES: Record<string, string> = {
  Afyon: 'Afyonkarahisar',
  İçel: 'Mersin',
  'K.Maraş': 'Kahramanmaraş',
  'Ş.Urfa': 'Şanlıurfa',
};

function canonical(name: string): string {
  return NAME_ALIASES[name] ?? name;
}

type Props = {
  harita: IlData[];
};

export function TurkeyMap({ harita }: Props) {
  const [hovered, setHovered] = useState<IlData | null>(null);

  const dataByIl = useMemo(() => {
    const map = new Map<string, IlData>();
    for (const d of harita) map.set(d.il, d);
    return map;
  }, [harita]);

  const colorScale = useMemo(
    () =>
      scaleLinear<string>()
        .domain([1, 5.5, 10])
        .range(['#8E2A1A', '#F2C14E', '#2C5F7C'])
        .clamp(true),
    [],
  );

  return (
    <div className="relative">
      <div className="overflow-hidden rounded-2xl border border-border bg-white/60">
        <ComposableMap
          projection="geoMercator"
          projectionConfig={{ scale: 2200, center: [35, 39] }}
          width={900}
          height={420}
          style={{ width: '100%', height: 'auto' }}
        >
          <ZoomableGroup zoom={1} center={[35, 39]} minZoom={1} maxZoom={3}>
            <Geographies geography="/turkey-geo.json">
              {({ geographies }) =>
                geographies.map((geo) => {
                  const raw = geo.properties?.name ?? '';
                  const name = canonical(raw);
                  const datum = dataByIl.get(name);
                  const filled =
                    datum && typeof datum.ortGuvenlik === 'number'
                      ? colorScale(datum.ortGuvenlik)
                      : '#EDE6D8';
                  return (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      onMouseEnter={() => setHovered(datum ?? null)}
                      onMouseLeave={() => setHovered(null)}
                      onFocus={() => setHovered(datum ?? null)}
                      onBlur={() => setHovered(null)}
                      tabIndex={datum ? 0 : -1}
                      role={datum ? 'button' : undefined}
                      aria-label={
                        datum
                          ? `${name}: ${datum.katilim} katılımcı, ortalama güvenlik ${datum.ortGuvenlik?.toFixed(1) ?? '-'}`
                          : `${name}: veri yok`
                      }
                      style={{
                        default: {
                          fill: filled,
                          stroke: '#FAF7F2',
                          strokeWidth: 0.5,
                          outline: 'none',
                        },
                        hover: {
                          fill: datum ? filled : '#E0D8C7',
                          stroke: '#1A1A1A',
                          strokeWidth: 0.8,
                          outline: 'none',
                          cursor: datum ? 'pointer' : 'default',
                        },
                        pressed: {
                          fill: filled,
                          outline: 'none',
                        },
                      }}
                    />
                  );
                })
              }
            </Geographies>
          </ZoomableGroup>
        </ComposableMap>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <Legend />
        <div className="min-h-[2.5rem] text-sm text-ink/80">
          {hovered ? (
            <span>
              <strong className="font-semibold">{hovered.il}</strong> ·{' '}
              {hovered.katilim.toLocaleString('tr-TR')} cevap · ortalama güvenlik{' '}
              <strong className="font-display text-base">
                {hovered.ortGuvenlik?.toFixed(1) ?? '–'}
              </strong>
              /10
            </span>
          ) : (
            <span className="text-muted">
              Bir ilin üzerine gel veya odakla.
            </span>
          )}
        </div>
      </div>

      <dl className="sr-only">
        {harita.map((d) => (
          <div key={d.il}>
            <dt>{d.il}</dt>
            <dd>
              {d.katilim} katılımcı, ortalama güvenlik {d.ortGuvenlik?.toFixed(1) ?? 'yok'}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Legend() {
  const stops = [
    { c: '#8E2A1A', label: '1' },
    { c: '#C25531', label: '3' },
    { c: '#F2C14E', label: '5.5' },
    { c: '#6F8FA3', label: '8' },
    { c: '#2C5F7C', label: '10' },
  ];
  return (
    <div className="flex items-center gap-3 text-xs text-muted">
      <span className="uppercase tracking-wider">Güvenlik skoru</span>
      <div className="flex items-center gap-1">
        {stops.map((s) => (
          <span
            key={s.label}
            className="inline-block h-3 w-6"
            style={{ background: s.c }}
            aria-hidden
          />
        ))}
      </div>
      <span>düşük → yüksek</span>
    </div>
  );
}
