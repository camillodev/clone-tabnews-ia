import { median } from "./stats";

export function trendOf(values: number[]): "up" | "down" | "flat" {
  const middle = median(values);
	if (middle === null) return "flat";
  const last = values.at(-1) ?? middle;
  return last > middle ? "up" : last < middle ? "down" : "flat";
}
