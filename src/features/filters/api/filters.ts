import { instance } from '@/api/axios';
import type { FiltersLimits } from '@/types/Filters';

const LIMIT_KEYS: (keyof FiltersLimits)[] = [
  'subTotal',
  'taxAmount',
  'taxRate',
  'totalAmount',
];

function isRange(value: unknown): value is [number, number] {
  return (
    Array.isArray(value) &&
    value.length === 2 &&
    value.every((v) => typeof v === 'number' && Number.isFinite(v))
  );
}

function isFiltersLimits(data: unknown): data is FiltersLimits {
  if (typeof data !== 'object' || data === null) {
    return false;
  }

  const record = data as Record<string, unknown>;

  return LIMIT_KEYS.every((key) => isRange(record[key]));
}

export async function getFiltersLimits(): Promise<FiltersLimits> {
  const { data } = await instance.get<unknown>('/orders/filterlimits');

  if (!isFiltersLimits(data)) {
    throw new Error('Invalid filter limits response from server');
  }

  return data;
}
