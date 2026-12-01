// 案例内容集合：src/content/cases/ 里每个 .md 文件就是一个案例。
// 文件名（英文、短横线连接）就是网址，例如 brand-app.md → /work/app/brand-app/
// 也可以用文件夹：brand-app/index.md，图片放同一个文件夹里。
// 以 _ 开头的文件（如 _template.md）不会被收录。
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { categoryIds } from './data/categories';

const cases = defineCollection({
  loader: glob({
    pattern: '**/[^_]*.md',
    base: './src/content/cases',
    generateId: ({ entry }) =>
      entry
        .replace(/\.md$/i, '')
        .replace(/\/index$/i, '')
        .split('/')
        .pop()!,
  }),
  schema: ({ image }) =>
    z.object({
      /** 案例标题 */
      title: z.string(),
      /** 网页后台填的网址名（实际网址取文件夹名，这一项只给后台用） */
      slug: z.string().optional(),
      /** 所属分类，必须是 src/data/categories.ts 里的 id */
      category: z.enum(categoryIds),
      /** 封面图，相对本文件的路径，如 ./cover.jpg；不填则用生成的占位封面 */
      cover: image().optional(),
      /** 年份（用于排序） */
      year: z.number().int(),
      /** 类型，如「从 0 到 1」「改版」「品牌升级」 */
      type: z.string(),
      /** 信息条：客户 / 角色 / 时间 */
      client: z.string(),
      role: z.string(),
      period: z.string(),
      /** 一句话摘要，用在分类页卡片上 */
      summary: z.string().optional(),
      /** 同分类内排序，数字小的在前；不填按年份倒序 */
      order: z.number().optional(),
      /** 草稿：只在本地开发时显示，不会发布 */
      draft: z.boolean().default(false),

      // ── 展示素材：不同分类的作品区会用到其中几项，都可以不填（见 src/components/works/） ──
      /**
       * 更多图片（按顺序），每张可写一句说明：
       * APP / 小程序 = 关键界面截图；网页 = 第 1 张长截图 + 第 2 张手机截图；
       * 后台 = 各模块截图（说明写模块名，会变成切换按钮）；包装 = 各角度（说明写「刀版」的那张当刀版图）；
       * 名片与物料 = 名片正面、反面；门店 = 各触点（说明写门头 / 导视 / 陈列 / 物料）；IP = 角色三视图、表情
       */
      gallery: z.array(z.object({ src: image(), caption: z.string().optional() })).optional(),
      /** 视频（交互动效、短视频与 IP）：public/videos/ 里的 mp4，或 B 站等外部链接 */
      video: z.string().optional(),
      /** 小程序码（小程序） */
      qr: image().optional(),
      /** 标志，透明底（Logo/VI） */
      logo: image().optional(),
      /** 标准色，色号如 #2A3C57（Logo/VI） */
      colors: z.array(z.string()).optional(),
      /** 规格与工艺，如 90×54mm、特种纸、烫金（名片与物料） */
      specs: z.array(z.string()).optional(),
      /** 棚拍背景色，色号（包装设计） */
      backdrop: z.string().optional(),
      /** 改造前 / 改造后（门店视觉，可拖动对比） */
      before: image().optional(),
      after: image().optional(),
    }),
});

export const collections = { cases };
