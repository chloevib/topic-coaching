import type { MetadataRoute } from 'next'

import { getCategories, getQuizzes, getQuizzesUnderCategory } from '@/lib/content'
import { absoluteUrl } from '@/lib/seo'

// 静态导出：固化成 /sitemap.xml 静态文件。
export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  const home: MetadataRoute.Sitemap[number] = {
    url: absoluteUrl('/'),
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 1,
  }

  /*
   * 与分类页 generateMetadata 的 noindex 判断保持同一条规则：
   * 上线但一份测评都没挂的分类是薄页面，既然已 noindex，就不该再出现在 sitemap 里
   * ——自己提交一个自己不让索引的 URL 是互相矛盾的信号，Search Console 也会报
   * 「已提交的网址标记为 noindex」。挂上测评后两处同时自动恢复。
   */
  const categories: MetadataRoute.Sitemap = getCategories()
    .filter((category) => !category.draft && getQuizzesUnderCategory(category).length > 0)
    .map((category) => ({
      url: absoluteUrl(`/c/${category.slug}`),
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    }))

  const quizzes: MetadataRoute.Sitemap = getQuizzes().map((quiz) => ({
    url: absoluteUrl(`/q/${quiz.slug}`),
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  return [home, ...categories, ...quizzes]
}
