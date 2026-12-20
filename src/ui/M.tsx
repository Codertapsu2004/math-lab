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
