import { NextResponse } from 'next/server';
import { getServerSupabase } from '@/lib/supabase';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  try {
    const supabase = getServerSupabase();

    const [{ count }, { data: cityRows }] = await Promise.all([
      supabase
        .from('survey_responses')
        .select('*', { head: true, count: 'exact' }),
      supabase.from('survey_responses').select('il'),
    ]);

    const iller = new Set<string>();
    for (const row of cityRows ?? []) {
      if (row.il) iller.add(row.il);
    }

    return NextResponse.json(
      {
        total: count ?? 0,
        iller: iller.size,
        paydaslar: 8,
      },
      { headers: { 'Cache-Control': 'no-store' } },
    );
  } catch {
    return NextResponse.json(
      { total: 0, iller: 0, paydaslar: 8 },
      { headers: { 'Cache-Control': 'no-store' } },
    );
  }
}
