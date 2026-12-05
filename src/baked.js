// 「跟著網站走」的照片與背景：custom.config.js 寫的，加上 src/private/ 底下的（有才載；公開版沒有那個資料夾）。
import { BAKED_PHOTOS as OWN_PHOTOS, BAKED_BACKDROPS as OWN_BACKDROPS } from './custom.config.js';

const priv = Object.values(import.meta.glob('./private/custom.private.js', { eager: true }))[0] || {};
export const BAKED_PHOTOS = [...(priv.BAKED_PHOTOS || []), ...OWN_PHOTOS];
export const BAKED_BACKDROPS = [...(priv.BAKED_BACKDROPS || []), ...OWN_BACKDROPS];
