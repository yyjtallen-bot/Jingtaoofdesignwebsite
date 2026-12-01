// 作品区各布局共用的小工具。
import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';
import type { Case } from '@/lib/cases';
import { withBase } from '@/lib/url';

/** 空分类骨架里的编号：06-01、06-02… */
export const phNo = (no: string, i: number) => `${no}-${String(i + 1).padStart(2, '0')}`;

/** 案例的图片列表：更多图片（gallery）优先，没有就用封面 */
export function shots(entry: Case): { src: ImageMetadata; caption?: string }[] {
  const d = entry.data;
  if (d.gallery?.length) return d.gallery;
  return d.cover ? [{ src: d.cover }] : [];
}

/** 视频地址：站内文件（/videos/xx.mp4）补上网站路径前缀；外部链接原样 */
export function videoSrc(v?: string) {
  if (!v) return undefined;
  if (/^https?:\/\//i.test(v)) return v;
  return withBase(v.startsWith('/') ? v : `/${v}`);
}
/** 是不是可以直接在页面里播放的视频文件（否则当外部链接，点开新窗口） */
export const isVideoFile = (v: string) => /\.(mp4|webm|m4v|mov)(\?|#|$)/i.test(v);

/** 图片的网址（给视频当封面用）；SVG 原样 */
export async function imgUrl(src: ImageMetadata | undefined, width = 900) {
  if (!src) return undefined;
  if (src.format === 'svg') return src.src;
  return (await getImage({ src, width })).src;
}
