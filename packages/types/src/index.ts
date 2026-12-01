// Модели данных: Zod-схемы — единый источник правил, TS-типы выводим из них (ADR-0003).
// Полные модели (букет, заказ) — задача Sprint 2.
import { z } from 'zod';

/** ЧПУ-идентификатор для URL: латиница в нижнем регистре, цифры и дефисы. */
export const slugSchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Некорректный slug');

export type Slug = z.infer<typeof slugSchema>;
