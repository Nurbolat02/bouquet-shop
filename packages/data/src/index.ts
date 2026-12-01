// Слой данных: репозитории, через которые приложения получают данные (ADR-0003).
// Сейчас — контракт; мок-БД и реальный API подключаются в Sprint 2 за этим же интерфейсом.
import type { Slug } from '@bouquet/types';

export interface Repository<TEntity, TFilters = void> {
  getList(filters: TFilters): Promise<TEntity[]>;
  getBySlug(slug: Slug): Promise<TEntity | null>;
}
