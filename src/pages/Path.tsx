/** Lộ trình học: bản đồ các bài theo chương, nối bằng quan hệ bài nền, tô màu theo việc học thật của bạn khi đã đăng nhập.
 *  Bản đồ chỉ gợi ý thứ tự; mọi bài vẫn mở được. */
import { useEffect, useMemo, useState } from 'react';
import { GRADES, READY, titleOf } from '../data/curriculum';
import { PRE, NEXT } from '../data/prereq';
import { useAuth } from '../store/auth';
import { useLearn, STATE_NAME, type LState } from '../store/learn';

const short = (id: string) => `Bài ${id.split('-')[1]} lớp ${id.split('-')[0]}`;

export default function Path({ g: g0 }: { g: number }) {
  const mode = useAuth(s => s.mode), pg = useAuth(s => s.profile?.grade);
  const g = g0 || pg || 10;
  const [sel, setSel] = useState('');
  const L = useLearn();
  const known = mode === 'user' && L.st === 'ok';
  const st = (id: string): LState => known ? L.info(id).state : 'chua-hoc';
  useEffect(() => { document.title = 'Lộ trình học · Math Lab'; setSel(''); }, [g]);
  const G = GRADES[g];
  const ids = G.chaps.flatMap(c => c.ls.map(([n]) => `${g}-${n}`));
  const suggest = useMemo(() => {
    if (!known) return null;
    const weak = ids.find(id => st(id) === 'can-on');
    if (weak) return { id: weak, why: 'Bài này còn câu sai chưa làm lại đúng. Ôn lại trước khi học bài mới.' };
    const next = ids.find(id => st(id) === 'dang-hoc') ?? ids.find(id => st(id) === 'chua-hoc' && (PRE[id] ?? []).every(p => !ids.includes(p) || ['co-ban', 'vung'].includes(st(p))));
    return next ? { id: next, why: st(next) === 'dang-hoc' ? 'Bạn đang học dở bài này.' : 'Các bài nền của bài này bạn đã học xong.' } : null;
  }, [known, g, L]); // eslint-disable-line react-hooks/exhaustive-deps
  const count = (s: LState) => ids.filter(id => st(id) === s).length;
  const S = sel;
  const info = S && known ? L.info(S) : null;
  return (
    <div className="wrap pg">
      <span className="kicker">Lộ trình học</span>
      <h1>Bản đồ kiến thức Toán {g}</h1>
      <p className="lead">Mỗi ô là một bài, xếp theo chương của SGK Kết nối tri thức. Bấm một ô để xem bài nền cần học trước và bài học tiếp theo. {known ? 'Màu của ô dựa trên bài bạn đã học và kết quả làm bài thật.' : mode === 'guest' ? 'Đăng nhập để bản đồ tô màu theo việc học của chính bạn.' : ''}</p>
      <div className="gtabs" role="tablist">{[10, 11, 12].map(x => <a key={x} role="tab" aria-selected={x === g} className={x === g ? 'on' : ''} href={`#/lo-trinh/${x}`}>Lớp {x}</a>)}</div>
      {known && <div className="row" style={{ margin: '14px 0' }}>{(['chua-hoc', 'dang-hoc', 'co-ban', 'can-on', 'vung'] as LState[]).map(s => <span key={s} className={'st st-' + s}>{STATE_NAME[s]}: {count(s)}</span>)}</div>}
      {mode === 'user' && L.st === 'err' && <p className="msg no">{L.msg}</p>}
      {mode === 'guest' && <p className="card note-box" style={{ margin: '14px 0' }}><a href="#/tai-khoan">Đăng nhập</a> để Math Lab ghi lại bài bạn đã học, tô màu bản đồ và gợi ý bài nên học tiếp.</p>}
      {suggest && <a className="card tile note-box" href={'#/bai/' + suggest.id} style={{ margin: '14px 0' }}><span className="kick">Gợi ý học tiếp</span><b>{short(suggest.id)}. {titleOf(suggest.id)}</b><span className="muted">{suggest.why}</span></a>}
      <div className="split map-split" style={{ alignItems: 'start', marginTop: 18 }}>
        <div>
          {G.chaps.map(c => (
            <section key={c.n} className="map-ch">
              <h2>Chương {c.n}. {c.t}</h2>
              <ol className="map-row">{c.ls.map(([n, t]) => {
                const id = `${g}-${n}`, s = st(id), out = (PRE[id] ?? []).filter(p => !c.ls.some(([k]) => `${g}-${k}` === p));
                return <li key={id}><button type="button" className={'map-node st-' + s + (S === id ? ' on' : '') + (S && PRE[S]?.includes(id) ? ' pre' : '') + (S && NEXT[S]?.includes(id) ? ' nxt' : '')} onClick={() => setSel(id)} aria-pressed={S === id}>
                  <span className="map-n">Bài {n}</span><span className="map-t">{t}</span>{out.length > 0 && <span className="map-x">Cần: {out.map(short).join(', ')}</span>}
                </button></li>;
              })}</ol>
            </section>
          ))}
        </div>
        <aside className="card map-side" style={{ padding: 18, position: 'sticky', top: 90, display: 'grid', gap: 10 }}>
          {!S ? <><b>Chọn một bài trên bản đồ</b><p className="muted small" style={{ margin: 0 }}>Viền nét đứt màu cam là bài nền nên học trước, viền xanh là bài học tiếp theo.</p></> : <>
            <span className="kick">{short(S)}</span>
            <b style={{ fontSize: 18 }}>{titleOf(S)}</b>
            {info && <span><span className={'st st-' + info.state}>{STATE_NAME[info.state]}</span> <span className="muted small">{info.why}</span></span>}
            {(PRE[S] ?? []).length > 0 && <p className="small" style={{ margin: 0 }}><b>Bài nền:</b> {PRE[S].map((p, i) => <span key={p}>{i ? ', ' : ''}<a href={'#/bai/' + p}>{short(p)}. {titleOf(p)}</a>{known ? ` (${STATE_NAME[st(p)].toLowerCase()})` : ''}</span>)}</p>}
            {(NEXT[S] ?? []).length > 0 && <p className="small" style={{ margin: 0 }}><b>Học tiếp:</b> {NEXT[S].map((p, i) => <span key={p}>{i ? ', ' : ''}<a href={'#/bai/' + p}>{short(p)}. {titleOf(p)}</a></span>)}</p>}
            {READY[S] ? <div className="row"><a className="btn btn-s btn-p" href={READY[S]}>Học bài</a><a className="btn btn-s" href={READY[S] + '?phan=luyen-tap'}>Luyện tập</a><a className="btn btn-s" href={READY[S] + '?phan=kiem-tra'}>Kiểm tra 15 phút</a></div> : <span className="muted">Bài này đang soạn.</span>}
          </>}
        </aside>
      </div>
    </div>
  );
}
