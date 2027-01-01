import { describe, expect, it } from 'vitest'
import { duMuc, gonMuc } from './muc'
import { kiem } from './config'
describe('mức độ', () => {
  it('viết gọn vừa 10 kí tự và đọc lại đúng', () => {
    for (const s of ['TH,TH,VD,VDC', 'NB,TH,VD,VDC', 'VDC,VDC,VDC,VDC', 'NB,NB,NB,NB', 'NB', 'VDC', '', 'TH,VD']) { const g = gonMuc(s); expect(g.length).toBeLessThanOrEqual(10); expect(duMuc(g)).toBe(s) }
  })
})
describe('tệp cấu hình', () => {
  const u = 'https://abcdefghijklmnopqrst.supabase.co', k = 'sb_publishable_abcdefghijklmnop'
  it('để trống thì bỏ qua, điền đúng thì nhận', () => {
    expect(kiem({ supabaseUrl: '', supabaseAnonKey: '' }, true)).toBeNull()
    expect(kiem({ supabaseUrl: ' ' + u + '/rest/v1/ ', supabaseAnonKey: k + '\n' }, true)).toEqual({ supabaseUrl: u, supabaseAnonKey: k, rieng: true })
  })
  it('từ chối khoá bí mật và địa chỉ sai', () => {
    const jwt = 'a.' + btoa(JSON.stringify({ role: 'service_role' })) + '.b'.padEnd(30, 'x')
    for (const x of ['sb_secret_abcdefghijklmnopq', jwt]) expect(kiem({ supabaseUrl: u, supabaseAnonKey: x }, true)).toBeNull()
    expect(kiem({ supabaseUrl: 'supabase.com/dashboard/project/abc', supabaseAnonKey: k }, true)).toBeNull()
  })
})
