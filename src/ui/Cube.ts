import { box, sub, cross, dot, len, type P3 } from './Space';
/** Hình lập phương ABCD.A'B'C'D' cạnh 2, đáy dưới z = 0. */
export const CUBE = box(2, 2, 2);
export const CN = ['A', 'B', 'C', 'D', "A'", "B'", "C'", "D'"];
export const CC: P3 = [0, 0, 1];
export const cv = (name: string) => CUBE.V[CN.indexOf(name)];
/** Các đoạn thẳng hay gặp trên hình lập phương: 12 cạnh và 12 đường chéo mặt. */
export const SEGS: [string, string][] = [
  ['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ["A'", "B'"], ["B'", "C'"], ["C'", "D'"], ["D'", "A'"], ['A', "A'"], ['B', "B'"], ['C', "C'"], ['D', "D'"],
  ['A', 'C'], ['B', 'D'], ["A'", "C'"], ["B'", "D'"], ['A', "B'"], ["A'", 'B'], ['B', "C'"], ["B'", 'C'], ['C', "D'"], ["C'", 'D'], ['D', "A'"], ["D'", 'A'],
];
export type Rel = 'cat' | 'song-song' | 'cheo' | 'trung';
export function rel(A: P3, B: P3, C: P3, D: P3): Rel {
  const u = sub(B, A), v = sub(D, C), n = cross(u, v);
  if (len(n) < 1e-9) return len(cross(u, sub(C, A))) < 1e-9 ? 'trung' : 'song-song';
  return Math.abs(dot(n, sub(C, A))) < 1e-9 ? 'cat' : 'cheo';
}
export const REL_NAME: Record<Rel, string> = { cat: 'cắt nhau', 'song-song': 'song song', cheo: 'chéo nhau', trung: 'trùng nhau' };
export const segTex = (s: [string, string]) => s[0] + s[1];
/** Sáu mặt của hình lập phương theo tên. */
export const FACES: { name: string; idx: number[] }[] = [
  { name: '(ABCD)', idx: [0, 1, 2, 3] }, { name: "(A'B'C'D')", idx: [4, 5, 6, 7] }, { name: "(ABB'A')", idx: [0, 1, 5, 4] },
  { name: "(BCC'B')", idx: [1, 2, 6, 5] }, { name: "(CDD'C')", idx: [2, 3, 7, 6] }, { name: "(DAA'D')", idx: [3, 0, 4, 7] },
];
/** Vị trí của đường thẳng (hai đỉnh) với một mặt: nằm trong, song song hoặc cắt. */
export function lineFace(a: string, b: string, f: { idx: number[] }): 'trong' | 'song-song' | 'cat' {
  const P = CUBE.V[f.idx[0]], n = cross(sub(CUBE.V[f.idx[1]], P), sub(CUBE.V[f.idx[3]], P));
  const da = dot(n, sub(cv(a), P)), db = dot(n, sub(cv(b), P));
  if (Math.abs(da) < 1e-9 && Math.abs(db) < 1e-9) return 'trong';
  return Math.abs(da - db) < 1e-9 ? 'song-song' : 'cat';
}
