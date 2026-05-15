import { NextResponse } from 'next/server';
import { ZodError } from 'zod';
import { submitPayloadSchema } from '@/lib/survey/submit';
import { sanitizeAnswers } from '@/lib/sanitize';
import { getServerSupabase } from '@/lib/supabase';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: 'Geçersiz istek gövdesi.' }, { status: 400 });
  }

  let payload;
  try {
    payload = submitPayloadSchema.parse(json);
  } catch (e) {
    if (e instanceof ZodError) {
      return NextResponse.json(
        { error: 'Cevaplar eksik veya hatalı.', issues: e.flatten().fieldErrors },
        { status: 422 },
      );
    }
    return NextResponse.json({ error: 'Doğrulama hatası.' }, { status: 422 });
  }

  const sanitizedAnswers = sanitizeAnswers(payload.answers as Record<string, unknown>);

  const supabase = getServerSupabase();
  const { error } = await supabase.from('survey_responses').insert({
    kademe: payload.kademe,
    il: payload.il,
    guvenlik_skor: payload.guvenlikSkor,
    answers: sanitizedAnswers,
    pilot: process.env.NEXT_PUBLIC_PILOT_ACTIVE === 'true',
  });

  if (error) {
    return NextResponse.json(
      { error: 'Cevabın kaydedilirken bir sorun oldu. Lütfen tekrar dene.' },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
