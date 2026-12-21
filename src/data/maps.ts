/** Sơ đồ tư duy (chỉ phần lý thuyết) cuối mỗi bài, dạng cây.
 *  Chữ viết công thức trong \( \); nút bắt đầu bằng "$$" là một công thức đứng riêng. */
export type MapNode = string | { t: string; sub: MapNode[] };
export type MapBranch = { t: string; c: 'brand' | 'mint' | 'accent' | 'grape' | 'sun' | 'pink' | 'sky' | 'ok'; items: MapNode[] };
export type MapData = { center: string; sub: string; key?: string; branches: MapBranch[] };

import { MAPS10 } from './maps10';
import { MAPS11 } from './maps11';
import { MAPS12 } from './maps12';
export const MAPS: Record<string, MapData> = { ...MAPS10, ...MAPS11, ...MAPS12 };
