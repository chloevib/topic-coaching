import Link from 'next/link'

import { CategoryGrid } from '@/components/CategoryGrid'
import { CtaCreateYourOwn } from '@/components/CtaCreateYourOwn'
import { QuizGrid } from '@/components/QuizCard'
import { getFeaturedQuizzes, getHubs, hydrateQuizzes } from '@/lib/content'

/**
 * 404 页。
 *
 * 在此之前站点根本没有 not-found.tsx —— 纯静态导出下 Next 会用内置的兜底组件
 * 生成 out/404.html，线上就是一行裸的「404 | This page could not be found.」
 * 浮在整屏空白里：页头页脚还在，中间却是另一个站的样子，而且不给任何去处，
 * 走错一步的人只能按返回键。这是全站肉眼可见质量最低的一页。
 *
 * 换成与首页/分类页同一套语言（primary/10 渐变带 + 主次按钮对 + 卡片网格）后：
 *  - 设计上三类页面终于是同一个站；
 *  - 内链上，404 从死胡同变成一个真正的枢纽——7 个 Hub + 3 份精选测评，
 *    误入的用户与顺着旧链接爬进来的爬虫都能一跳回到有内容的页面。
 *
 * 不导出 metadata：Next 15 对 not-found.tsx 的 metadata 支持并不稳定，而本页
 * 本就以 HTTP 404 返回，不会被索引，无需额外 noindex，沿用根布局的默认标题即可。
 */
export default async function NotFound() {
  const hubs = getHubs()
  const featured = await hydrateQuizzes(getFeaturedQuizzes().slice(0, 3))

  return (
    <>
      {/* 渐变与下留白跟首页 hero band 同一套（理由见 page.tsx） */}
      <section className="from-primary/15 via-primary/5 to-base-100 dark:from-primary/25 dark:via-primary/10 bg-gradient-to-b">
        <div className="mx-auto max-w-3xl px-4 pt-14 pb-10 text-center sm:pt-20 sm:pb-14">
          {/* 404 本身是状态码而不是标题，做成淡色徽标，别和 h1 抢权重 */}
          <p
            aria-hidden
            className="bg-primary/10 text-primary dark:bg-primary/20 mx-auto mb-5 inline-flex items-center rounded-full px-4 py-1 text-sm font-semibold tracking-wide"
          >
            404
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">This page doesn&rsquo;t exist</h1>
          <p className="text-base-content/70 mx-auto mt-4 max-w-xl text-lg">
            The quiz or topic you were looking for may have moved or been renamed. Everything on the site is still free
            and takes just a few minutes — pick up from one of these.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/" className="btn btn-primary">
              Browse quizzes
            </Link>
            <Link href="/#categories" className="btn btn-outline btn-primary">
              Explore by topic
            </Link>
          </div>
        </div>
      </section>

      {featured.length ? (
        <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
          <h2 className="mb-2 text-2xl font-bold tracking-tight sm:text-3xl">Popular quizzes</h2>
          <p className="text-base-content/70 mb-8">Start here — our most-taken coaching assessments.</p>
          {/* 404 的首屏下方就是这组卡，按首屏候选给封面 eager */}
          <QuizGrid items={featured} priorityCount={3} />
        </section>
      ) : null}

      <section className="bg-base-200">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
          <h2 className="mb-2 text-2xl font-bold tracking-tight sm:text-3xl">Explore by topic</h2>
          <p className="text-base-content/70 mb-8">Find the coaching area that fits where you are right now.</p>
          <CategoryGrid categories={hubs} />
        </div>
      </section>

      <CtaCreateYourOwn placement="not-found" />
    </>
  )
}
