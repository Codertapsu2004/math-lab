import { useEffect, useState } from 'react';
export type Route =
  | { k: 'home' } | { k: 'lab'; g: number } | { k: 'review'; g: number } | { k: 'exam'; g: number }
  | { k: 'life' } | { k: 'lifeapp'; id: string; part?: string } | { k: 'lesson'; id: string; part?: string; lab?: boolean } | { k: 'de'; id: string }
  | { k: 'explore'; id?: string } | { k: 'path'; g: number } | { k: 'practice'; g: number } | { k: 'notebook'; tab: string } | { k: 'account'; sub: string } | { k: 'stats' } | { k: 'adv'; id: string } | { k: 'today'; g: number } | { k: 'progress'; g: number } | { k: 'bank'; g: number; id: string } | { k: '404' };
export function parse(h: string): Route {
  const p = h.replace(/^#\/?/, '');
  if (p === '' || p === 'trang-chu') return { k: 'home' };
  if (p === 'doi-song' || /^kham-pha(\?.*)?$/.test(p)) return { k: 'explore' };
  const kp = p.match(/^kham-pha\/([a-z0-9-]+)(?:\?.*)?$/);
  if (kp) return { k: 'explore', id: kp[1] };
  if (p === 'thong-ke') return { k: 'stats' };
  const q = new URLSearchParams(p.split('?')[1] || ''), lop = +(q.get('lop') || 0);
  if (/^hom-nay(\?|$)/.test(p)) return { k: 'today', g: lop };
  if (/^tien-do(\?|$)/.test(p)) return { k: 'progress', g: lop };
  if (/^ngan-hang(\?|$)/.test(p)) return { k: 'bank', g: lop, id: q.get('bai') || '' };
  let t = p.match(/^so-tay(?:\/([a-z-]+))?(?:\?.*)?$/);
  if (t) return { k: 'notebook', tab: t[1] || 'tong-quan' };
  t = p.match(/^tai-khoan(?:\/([a-z-]+))?$/);
  if (t) return { k: 'account', sub: t[1] || '' };
  t = p.match(/^lo-trinh\/nang-cao(?:\/([a-z0-9-]+))?$/);
  if (t) return { k: 'adv', id: t[1] || '' };
  t = p.match(/^(?:lo-trinh|on-bai)(?:\/(10|11|12))?(?:\?.*)?$/);
  if (t) return { k: 'path', g: +(t[1] || 0) };
  t = p.match(/^(?:luyen-tap|luyen-thi)(?:\/(10|11|12))?$/);
  if (t) return { k: 'practice', g: +(t[1] || 0) };
  let a = p.match(/^doi-song\/([a-z-]+)(?:\?phan=([a-z0-9-]+))?$/);
  if (a) return { k: 'lifeapp', id: a[1], part: a[2] };
  let m = p.match(/^thuc-hanh(?:\/(10|11|12))?$/);
  if (m) return { k: 'lab', g: +(m[1] || 10) };
  m = p.match(/^bai\/([0-9]+-[0-9]+)(?:\?phan=([a-z0-9-]+)(&lab=1)?)?$/);
  if (m) return { k: 'lesson', id: m[1], part: m[2], lab: !!m[3] };
  m = p.match(/^de\/([a-z0-9-]+)$/);
  if (m) return { k: 'de', id: m[1] };
  return { k: '404' };
}
export function useRoute(): Route {
  const [h, setH] = useState(location.hash);
  useEffect(() => {
    const f = () => setH(location.hash);
    addEventListener('hashchange', f);
    return () => removeEventListener('hashchange', f);
  }, []);
  return parse(h);
}
