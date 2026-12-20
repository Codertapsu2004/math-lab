import katex from 'katex';
import { useMemo } from 'react';
/** Dấu phẩy thập phân giữa hai chữ số không bị giãn như dấu câu. */
const dec = (t: string) => t.replace(/(\d),(?=\d)/g, '$1{,}');
/** Công thức trong dòng. */
export function M({ t }: { t: string }) {
  const h = useMemo(() => katex.renderToString(dec(t), { throwOnError: false }), [t]);
  return <span className="m" dangerouslySetInnerHTML={{ __html: h }} />;
}
/** Công thức đứng riêng một dòng. */
export function MB({ t }: { t: string }) {
  const h = useMemo(() => katex.renderToString(dec(t), { throwOnError: false, displayMode: true }), [t]);
  return <div className="mb" dangerouslySetInnerHTML={{ __html: h }} />;
}
/** Nội dung của \text{…} khi cả phương án chỉ là một khối chữ; ngược lại trả về null. */
export function textOpt(o: string): string | null {
  if (!o.startsWith('\\text{')) return null;
  let d = 0;
  for (let i = 5; i < o.length; i++) {
    const c = o[i];
    if (c === '\\') { i++; continue; }
    if (c === '{') d++;
    else if (c === '}' && --d === 0) return i === o.length - 1 ? o.slice(6, -1).replace(/\\%/g, '%').replace(/\$([^$]*)\$/g, '\\($1\\)') : null;
  }
  return null;
}
