import Link from 'next/link'

import type { HydratedQuiz } from '@/lib/content'

/**
 * 测评卡片（首页 / 分类页 / 相关推荐通用）。
 *
 * 卡片视觉规范（与 CategoryGrid 保持一致，全站只有这一套）：
 *   圆角 rounded-2xl ／ 静息 shadow-sm ／ hover shadow-lg + 上抬 0.5 + 主色描边。
 *
 * priority=true 用于首屏卡片：封面改 eager + fetchPriority=high，
 * 让 LCP 图片不被浏览器排到懒加载队列后面。
 */
export function QuizCard({ item, priority = false }: { item: HydratedQuiz; priority?: boolean }) {
  return (
    <Link
      href={item.href}
      className="group card border-base-300 bg-base-100 hover:border-primary overflow-hidden rounded-2xl border shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-lg"
    >
      <figure className="bg-base-200 aspect-[16/9] overflow-hidden">
        {item.coverUrl ? (
          // 封面来自任意主机，用原生 <img> 规避 next/image 白名单
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.coverUrl}
            /*
             * 封面不是装饰图，是每份测评专属的内容图：站点已开 max-image-preview:large，
             * 这些图本可以进 Google 图片 / Discover，而 alt="" + aria-hidden 等于主动
             * 把它们从图片索引里摘出去。改成描述性 alt（就用测评标题，天然带目标关键词）。
             * 代价是读屏器会把标题念两遍——这是「链接内图片 + 同名标题」的常见取舍，
             * 换来的是 70+ 张封面重新变成可索引资产。
             */
            alt={item.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : 'auto'}
            decoding="async"
          />
        ) : (
          /*
           * 无封面占位：原先是一个 opacity-60 的裸 emoji 浮在纯 base-200 上，
           * 同一行里只要有一张卡没封面，那格就像图挂了。改成与分类页空状态
           * 同一种语言——淡主色渐变底 + 圆角图标片，占位本身也是有设计的一块，
           * 而不是「这里本该有图」的破洞。纯装饰，aria-hidden 保持不变；
           * 尺寸由外层 aspect-[16/9] 决定，不产生任何 CLS。
           */
          <div
            aria-hidden
            className="from-primary/10 to-base-200 dark:from-primary/20 flex h-full w-full items-center justify-center bg-gradient-to-br"
          >
            <span className="bg-base-100/70 dark:bg-base-100/40 flex h-14 w-14 items-center justify-center rounded-2xl text-3xl shadow-sm">
              🧭
            </span>
          </div>
        )}
      </figure>
      {/*
       * 卡片正文：标题 clamp 2 行 + 「Take the quiz →」用 mt-auto 压到卡底。
       * 原先标题不限行数（站内标题 30–65 字符，同一行里常常是 1 行 / 2 行 / 3 行混排），
       * CTA 紧跟正文往上浮，于是一排卡片的收尾行高高低低、底边参差不齐。
       * 固定「最多 2 行标题 + 2 行描述 + 贴底 CTA」后，每行卡片的基线对齐，
       * 网格终于读得出是一组同类对象，而不是三张各自为政的卡。
       */}
      <div className="card-body gap-2 p-5">
        <h3 className="card-title group-hover:text-primary line-clamp-2 text-base leading-snug transition-colors">
          {item.title}
        </h3>
        {item.description ? <p className="text-base-content/70 line-clamp-2 text-sm">{item.description}</p> : null}
        <span className="text-primary mt-auto pt-1 text-sm font-medium">
          Take the quiz{' '}
          <span aria-hidden className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">
            →
          </span>
        </span>
      </div>
    </Link>
  )
}

/**
 * priorityCount：前 N 张卡片按首屏处理（封面 eager）。
 * 只有确实出现在首屏的网格才传（首页 Popular quizzes 传 3），
 * 页面下方的相关推荐保持默认 0，避免抢占首屏带宽。
 */
export function QuizGrid({ items, priorityCount = 0 }: { items: HydratedQuiz[]; priorityCount?: number }) {
  if (!items.length) return null
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, index) => (
        <QuizCard key={item.quiz.slug} item={item} priority={index < priorityCount} />
      ))}
    </div>
  )
}
