/** Mức độ của câu đúng sai ghi đủ bốn ý, ví dụ "TH,TH,VD,VDC". Cột mức độ ở máy chủ chung chỉ nhận 10 kí tự nên những câu đó từng bị từ chối;
 *  gửi lên đó thì viết gọn mỗi mức một chữ ("H,H,V,C"), đọc về thì trả lại tên đủ. Máy chủ riêng nhận tên đủ. */
const GON: Record<string, string> = { NB: 'B', TH: 'H', VD: 'V', VDC: 'C' }, DU: Record<string, string> = { B: 'NB', H: 'TH', V: 'VD', C: 'VDC' }
export const gonMuc = (s: string) => s.length <= 10 ? s : s.split(',').map(x => GON[x] ?? x).join(',').slice(0, 10)
export const duMuc = (s: string) => /^[BHVC](,[BHVC])+$/.test(s) ? s.split(',').map(x => DU[x]).join(',') : s
