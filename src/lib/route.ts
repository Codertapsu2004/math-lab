import { useEffect, useState } from 'react';
export type Route =
  | { k: 'home' } | { k: 'lab'; g: number } | { k: 'review'; g: number } | { k: 'exam'; g: number }
  | { k: 'life' } | { k: 'lifeapp'; id: string; part?: string } | { k: 'lesson'; id: string; part?: string; lab?: boolean } | { k: 'de'; id: string } | { k: '404' };
export function parse(h: string): Route {
  const p = h.replace(/^#\/?/, '');
  if (p === '' || p === 'trang-chu') return { k: 'home' };
  if (p === 'doi-song') return { k: 'life' };
  let a = p.match(/^doi-song\/([a-z-]+)(?:\?phan=([a-z0-9-]+))?$/);
  if (a) return { k: 'lifeapp', id: a[1], part: a[2] };
  let m = p.match(/^thuc-hanh(?:\/(10|11|12))?$/);
  if (m) return { k: 'lab', g: +(m[1] || 10) };
  m = p.match(/^on-bai(?:\/(10|11|12))?$/);
  if (m) return { k: 'review', g: +(m[1] || 10) };
  m = p.match(/^luyen-thi(?:\/(10|11|12))?$/);
  if (m) return { k: 'exam', g: +(m[1] || 10) };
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
