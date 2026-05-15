import { z } from 'zod';
import { CITIES } from '../cities';
import { liseAnswersSchema } from './lise';
import { uniAnswersSchema } from './universite';

const citySchema = z.enum(CITIES as unknown as [string, ...string[]]);

export const submitPayloadSchema = z.discriminatedUnion('kademe', [
  z.object({
    kademe: z.literal('lise'),
    il: citySchema,
    guvenlikSkor: z.number().int().min(1).max(10),
    answers: liseAnswersSchema,
  }),
  z.object({
    kademe: z.literal('universite'),
    il: citySchema,
    guvenlikSkor: z.number().int().min(1).max(10),
    answers: uniAnswersSchema,
  }),
]);

export type SubmitPayload = z.infer<typeof submitPayloadSchema>;
