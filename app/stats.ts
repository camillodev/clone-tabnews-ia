import { trendOf } from "./trend";

const THOUSANDS = /^(\d+,?)+$/;

export function parseCount(raw: string): number | null {
  if (!THOUSANDS.test(raw)) return null;
  return Number(raw.replaceAll(',', ''));
}

export function median(values: number[]): number | null {
  if (values.length == 0) return null;
  const sorted = [...values].sort();
  return sorted[Math.floor(sorted.length / 2)] ?? null;
}

export function summary(values: number[]) {
  return {
    median: median(values),
    trend: trendOf(values) 
  };
}