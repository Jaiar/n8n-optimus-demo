export function calculate(limit: number, active: number) {
  return Math.max(0, limit - active);
}
