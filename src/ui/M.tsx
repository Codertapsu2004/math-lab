import katex from 'katex';
import { useMemo } from 'react';
/** Dấu phẩy thập phân giữa hai chữ số không bị giãn như dấu câu. */
const dec = (t: string) => t.replace(/(\d),(?=\d)/g, '$1{,}');
/** KaTeX tách "ế" thành e và hai dấu chồng lên cao. Đổi chữ có dấu trong \\text{…} sang kí tự tạm rồi trả lại sau khi dựng, để trình duyệt vẽ nguyên chữ. */
const VI = 'àáảãạăằắẳẵặâầấẩẫậđèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵÀÁẢÃẠĂẰẮẲẴẶÂẦẤẨẪẬĐÈÉẺẼẸÊỀẾỂỄỆÌÍỈĨỊÒÓỎÕỌÔỒỐỔỖỘƠỜỚỞỠỢÙÚỦŨỤƯỪỨỬỮỰỲÝỶỸỴ';
const TAM = 0xa000;
/** Cho phép xuống dòng giữa các từ trong \\text{…}, để công thức có lời dài không tràn khung hẹp. */
const ngat = (t: string) => t.replace(/\\text\{([^{}$\\]*)\}/g, (_, s: string) => (s.match(/\s*\S+\s*|\s+/g) ?? ['']).map(w => `\\text{${w}}`).join('\\allowbreak '));
export const texViet = (t: string, d = false, throwOnError = false) =>
  katex.renderToString(ngat(dec(t)).replace(/[^\x00-\x7f]/g, c => { const i = VI.indexOf(c); return i < 0 ? c : String.fromCharCode(TAM + i); }), { throwOnError, strict: false, displayMode: d })
    .replace(/[\ua000-\ua0ff]/g, c => VI[c.charCodeAt(0) - TAM] ?? c);
/** Công thức có xen chữ tiếng Việt; chữ dùng phông của trang (lớp .mvi). */
export function MV({ t, d = false }: { t: string; d?: boolean }) {
  const h = useMemo(() => texViet(t, d), [t, d]);
  return d ? <div className="mb mvi" dangerouslySetInnerHTML={{ __html: h }} /> : <span className="m mvi" dangerouslySetInnerHTML={{ __html: h }} />;
}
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
