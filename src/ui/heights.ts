/** Chiều cao (cm) của 40 học sinh một lớp 11, dùng chung cho chương III. */
export const HEIGHTS = [152, 154, 155, 156, 157, 158, 158, 159, 160, 160, 161, 161, 162, 162, 162, 163, 163, 164, 164, 164, 165, 165, 165, 166, 166, 167, 167, 168, 168, 169, 170, 170, 171, 172, 173, 174, 153, 159, 163, 167];
export function groupOf(xs: number[], a: number, h: number, k: number) {
  const c = Array(k).fill(0) as number[];
  xs.forEach(x => { const i = Math.floor((x - a) / h); if (i >= 0 && i < k) c[i]++; });
  return { a, h, c };
}
