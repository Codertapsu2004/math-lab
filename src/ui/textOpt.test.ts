import { expect, test } from 'vitest';
import { textOpt } from './M';
test('phương án chữ in như lời văn', () => {
  expect(textOpt('\\text{6 giờ}')).toBe('6 giờ');
  expect(textOpt('\\text{$150\\pi$ cm}')).toBe('\\(150\\pi\\) cm');
  expect(textOpt('\\text{Khoảng 50\\% số liệu}')).toBe('Khoảng 50% số liệu');
  expect(textOpt('\\text{a} + \\text{b}')).toBeNull();
  expect(textOpt('\\dfrac{1}{2}')).toBeNull();
});
