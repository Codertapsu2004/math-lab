import { useState } from 'react';
import { Sol, Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Toggle } from '../../ui/Slider';
import { Hist, GTable, gMid, gEdge, ivl, tex } from '../../ui/Group';
import { HEIGHTS, groupOf } from '../../ui/heights';

/* ---------- Khởi động: 40 con số rời rạc ---------- */
export function RawVsGroup() {
  const [g, setG] = useState(false);
  const G5 = groupOf(HEIGHTS, 150, 5, 5);
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Đây là chiều cao (cm) của 40 bạn trong lớp. Nhìn danh sách, bạn có trả lời ngay được: phần đông các bạn cao khoảng bao nhiêu?</p>
      {!g
        ? <div className="chips-raw">{HEIGHTS.map((x, i) => <span key={i}>{x}</span>)}</div>
        : <><GTable g={G5} /><Hist g={G5} H={240} /></>}
      <Unsol><p className="fig-eq no" style={{ margin: 0 }}>40 số lẻ tẻ, khó thấy hình dạng chung. Có cách nào sắp xếp lại để nhìn một cái là thấy ngay không?</p></Unsol>
      <Sol><div className="fig-btns"><Toggle on={g} set={setG}>Gom thành 5 nhóm</Toggle></div>
      <p className={'fig-eq' + (g ? ' ok' : '')} style={{ margin: 0 }}>{g ? <>Chỉ cần năm cột: nhóm <M t="[160;\ 165)" /> và <M t="[165;\ 170)" /> đông nhất, phần đông các bạn cao từ 160 đến dưới 170 cm.</> : <>40 số lẻ tẻ, khó thấy hình dạng chung.</>}</p></Sol>
    </div>
  );
}

/* ---------- Thao tác: tự ghép nhóm ---------- */
const OPT = [{ h: 2, a: 150, k: 13 }, { h: 4, a: 148, k: 7 }, { h: 5, a: 150, k: 5 }, { h: 10, a: 150, k: 3 }];
export function GroupLab() {
  const [o, setO] = useState(2), [cum, setCum] = useState(false), [mid, setMid] = useState(false);
  const { h, a, k } = OPT[o], g = groupOf(HEIGHTS, a, h, k);
  return (
    <div className="fig nw">
      <div className="seg-tabs">{OPT.map((x, i) => <button key={i} type="button" className={i === o ? 'on' : ''} onClick={() => setO(i)}>Độ dài nhóm {x.h} cm</button>)}</div>
      <Hist g={g} H={260} />
      <div className="fig-btns"><Toggle on={mid} set={setMid}>Giá trị đại diện</Toggle><Toggle on={cum} set={setCum}>Tần số tích lũy</Toggle></div>
      <GTable g={g} cum={cum} mid={mid} />
      <p className="fig-eq" style={{ margin: 0 }}>{k} nhóm, mỗi nhóm dài <M t={`h = ${h}`} />, từ <M t={`${a}`} /> đến <M t={`${gEdge(g, k)}`} />. {k > 10 ? 'Quá nhiều nhóm: biểu đồ lởm chởm, khó thấy xu hướng.' : k < 4 ? 'Quá ít nhóm: mất gần hết thông tin.' : 'Số nhóm vừa phải, hình dạng phân bố hiện rõ.'}</p>
    </div>
  );
}

/* ---------- Quan sát: bên trong một nhóm ---------- */
export function BinLab() {
  const [i, setI] = useState(2);
  const g = groupOf(HEIGHTS, 150, 5, 5);
  const xs = HEIGHTS.filter(x => x >= gEdge(g, i) && x < gEdge(g, i + 1)).sort((p, q) => p - q);
  const avg = xs.reduce((s, x) => s + x, 0) / xs.length;
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Bấm vào một cột để mở nhóm đó ra xem bên trong có những số nào.</p>
      <Hist g={g} H={240} hi={[i]} pick={setI} marks={[{ x: gMid(g, i), label: 'đại diện', cls: 'mk-b' }]} />
      <div className="chips-raw">{xs.map((x, j) => <span key={j} className="on">{x}</span>)}</div>
      <p className="fig-eq" style={{ margin: 0 }}><span>Nhóm <M t={ivl(g, i)} /> có {xs.length} giá trị. Bảng ghép nhóm chỉ giữ lại con số {xs.length} và dùng trung điểm <M t={`${tex(gMid(g, i), 1)}`} /> làm giá trị đại diện; trung bình thật của nhóm là <M t={`${tex(avg)}`} />.</span></p>
    </div>
  );
}
