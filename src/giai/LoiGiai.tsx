/** Khung chấm và lời giải dùng chung cho mọi nơi có câu hỏi: nói rõ em sai ở đâu, giải từng bước, có hình, và nhắc tính chất đã dùng. */
import { Component, type ReactNode } from 'react';
import { Rich } from '../ui/Quiz';
import { Ve } from '../ve/Ve';
import { khoaPa, type Giai } from './index';
import { DoSai } from './DoSai';

/** Một hình lỗi không được làm hỏng cả trang: bỏ qua hình đó. */
class Chan extends Component<{ children: ReactNode }, { hong: boolean }> { state = { hong: false }; static getDerivedStateFromError() { return { hong: true }; } render() { return this.state.hong ? null : this.props.children; } }
export const Hinh = ({ s }: { s: string }) => <Chan><Ve s={s} /></Chan>;
const so = (s: string) => parseFloat(s.replace(/\s/g, '').replace('−', '-').replace(',', '.'));

type P = { g?: Giai; dung: boolean; ngan: ReactNode; dau?: ReactNode } & (
  | { kieu: 'mc'; opts: string[]; ans: number; chon: number | null; nhan?: (o: string) => ReactNode }
  | { kieu: 'tf'; it: [string, boolean][]; chon: (boolean | null)[] }
  | { kieu: 'sa'; ans: string; chon: string });

export function LoiGiai(p: P) {
  const { g, dung } = p;
  let dau: ReactNode = null, sai: ReactNode = null, hinhSai: string | undefined, khac: ReactNode = null;
  if (p.kieu === 'mc') {
    const ly = (j: number) => g?.s?.[khoaPa(p.opts[j])];
    dau = dung ? 'Đúng.' : p.chon === null ? `Em chưa chọn. Đáp án đúng là ${'ABCD'[p.ans]}.` : `Em chọn ${'ABCD'[p.chon]}, đáp án đúng là ${'ABCD'[p.ans]}.`;
    if (!dung && p.chon !== null && ly(p.chon)) { sai = <Rich s={ly(p.chon)![0]} />; hinhSai = ly(p.chon)![1]; }
    const con = p.opts.map((_, j) => j).filter(j => j !== p.ans && j !== p.chon && ly(j));
    if (con.length) khac = <details className="lg-khac"><summary>{dung ? 'Các phương án khác sai ở đâu?' : 'Hai phương án còn lại sai ở đâu?'}</summary><ul>{con.map(j => <li key={j}><b>{'ABCD'[j]}.</b> <Rich s={ly(j)![0]} /></li>)}</ul></details>;
  } else if (p.kieu === 'tf') {
    const lo = p.it.map(([, v], j) => j).filter(j => p.chon[j] !== p.it[j][1]);
    dau = dung ? 'Đúng cả 4 ý.' : `Đúng ${p.it.length - lo.length}/${p.it.length} ý. Xem lại ý ${lo.map(j => 'abcd'[j]).join(', ')}.`;
    if (g?.i) sai = null;
  } else {
    dau = dung ? 'Đúng.' : p.chon.trim() ? `Em ghi ${p.chon.trim()}, đáp số đúng là ${p.ans}.` : `Đáp số: ${p.ans}.`;
    if (!dung) { const k = Object.keys(g?.x ?? {}).find(t => Math.abs(so(t) - so(p.chon)) < 0.011); if (k) sai = <Rich s={g!.x![k]} />; }
  }
  return (
    <div className={'lg-k ' + (dung ? 'ok' : 'no')}>
      <p className="lg-dau">{dau}{p.dau && <> {p.dau}</>}</p>
      {sai && <div className="lg-sai"><b>Sai ở đâu</b><p>{sai}</p>{hinhSai && <Hinh s={hinhSai} />}</div>}
      {!dung && p.kieu === 'sa' && p.chon.trim() && g?.b && g.b.length > 1 && <DoSai buoc={g.b.map((t, i) => <Rich key={i} s={t} />)} />}
      <div className={g?.v ? 'lg-2' : undefined}>
        <div>
          {p.kieu === 'tf' && g?.i && <ol className="lg-y">{p.it.map(([, v], j) => <li key={j} className={p.chon[j] === v ? 'ok' : 'no'}><b>{'abcd'[j]}) {v ? 'Đúng' : 'Sai'}{p.chon[j] === v ? '.' : p.chon[j] === null ? ', em chưa chọn.' : `, em chọn ${p.chon[j] ? 'Đúng' : 'Sai'}.`}</b> <Rich s={g.i![j]} /></li>)}</ol>}
          <div className="lg-giai">{g?.b ? <><b>Lời giải từng bước</b><ol>{g.b.map((t, i) => <li key={i}><div><Rich s={t} /></div></li>)}</ol></> : !(p.kieu === 'tf' && g?.i) && <p><b>Lời giải.</b> {p.ngan}</p>}</div>
          {g?.t && <div className="lg-tc"><b>Tính chất đã dùng</b><ul>{g.t.map((t, i) => <li key={i}><div><Rich s={t} /></div></li>)}</ul></div>}
          {khac}
        </div>
        {g?.v && <div>{g.v.map((s, i) => <Hinh key={i} s={s} />)}</div>}
      </div>
    </div>
  );
}
