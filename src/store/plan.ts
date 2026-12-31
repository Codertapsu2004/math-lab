/** Kế hoạch học của một lớp, tính từ dữ liệu thật trên máy chủ, giống phần Học hôm nay của Physics Lab:
 *  câu sai đến hẹn ôn trước, rồi bài nền còn yếu, rồi bài đang học dở, rồi bài tiếp theo trên lộ trình. */
import { GRADES, READY } from '../data/curriculum';
import { NEXT, PRE } from '../data/prereq';
import { mid } from './api';
import type { useLearn } from './learn';

type L = ReturnType<typeof useLearn>;
export type Bai = { id: string; n: number; t: string; chap: string };

export function lessonsOf(g: number): Bai[] {
  return GRADES[g].chaps.flatMap(c => c.ls.map(([n, t]) => ({ id: `${g}-${n}`, n, t, chap: `Chương ${c.n}. ${c.t}` }))).filter(b => READY[b.id]);
}

export function plan(L: L, g: number, now = Date.now()) {
  const ds = lessonsOf(g);
  const byId = new Map(ds.map(b => [b.id, b]));
  const web = (sid: string) => sid.replace(/^m/, '');
  const inG = (sid: string) => byId.has(web(sid));
  const prog = L.prog.filter(p => inG(p.lesson_id));
  const xong = new Set(prog.filter(p => p.status === 'hoan-thanh').map(p => web(p.lesson_id)));
  const dang = prog.find(p => !xong.has(web(p.lesson_id)));
  const canOn = L.mistakes.filter(m => m.status === 'can-on' && inG(m.lesson_id));
  const denHan = canOn.filter(m => Date.parse(m.due_at) <= now);
  const dem = (list: { lesson_id: string }[]) => { const c = new Map<string, number>(); for (const m of list) c.set(web(m.lesson_id), (c.get(web(m.lesson_id)) || 0) + 1); return c; };
  const loi = dem(canOn), hen = dem(denHan);
  const uuTien = [...loi.keys()].sort((a, b) => (hen.get(b) || 0) - (hen.get(a) || 0) || loi.get(b)! - loi.get(a)!);
  const gan = prog[0] && web(prog[0].lesson_id);
  const moi = gan ? (NEXT[gan] || []).find(id => byId.has(id) && !xong.has(id)) : undefined;
  const hoc = (dang && web(dang.lesson_id)) || moi || ds.find(b => !xong.has(b.id))?.id;
  const nenYeu = hoc ? (PRE[hoc] || []).find(id => byId.has(id) && (loi.has(id) || L.info(id).state === 'can-on')) : undefined;
  const trongTam = (denHan.length ? uuTien[0] : nenYeu || hoc || uuTien[0]) || ds[0]?.id;
  const traLoi = L.answers.filter(a => inG(a.lesson_id));
  const daLam = new Map<string, (typeof traLoi)[number]>();
  for (const a of traLoi) if (!daLam.has(a.question_key)) daLam.set(a.question_key, a);
  const dung = [...daLam.values()].filter(a => a.is_correct).length;
  return { ds, byId, prog, xong, dang, canOn, denHan, loi, hen, uuTien, hoc, nenYeu, trongTam, daLam, dung,
    progOf: (id: string) => prog.find(p => p.lesson_id === mid(id)) };
}
export const baiSo = (b: Bai) => `Bài ${b.n}. ${b.t}`;
