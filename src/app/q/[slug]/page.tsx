import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { CtaCreateYourOwn } from '@/components/CtaCreateYourOwn'
import { JsonLd } from '@/components/JsonLd'
import { QuizEmbed } from '@/components/QuizEmbed'
import { QuizGrid } from '@/components/QuizCard'
import { cairoOrigin, quizEmbedUrl, quizTakeUrl } from '@/lib/cairo'
import {
  getDisplayCategory,
  getFeaturedQuizzes,
  getParentCategory,
  getQuiz,
  getQuizzes,
  getQuizzesUnderCategory,
  hydrateQuiz,
  hydrateQuizzes,
} from '@/lib/content'
import { breadcrumbJsonLd, buildMetadata, faqJsonLd, itemListJsonLd, quizJsonLd, quizPageJsonLd } from '@/lib/seo'

interface QuizPageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getQuizzes().map((quiz) => ({ slug: quiz.slug }))
}

export async function generateMetadata({ params }: QuizPageProps): Promise<Metadata> {
  const { slug } = await params
  const quiz = getQuiz(slug)
  if (!quiz) return {}
  const hydrated = await hydrateQuiz(quiz)
  return buildMetadata({
    title: hydrated.title,
    description: hydrated.description || `Take the ${hydrated.title} coaching quiz — free and in minutes.`,
    path: `/q/${quiz.slug}`,
  })
}

export default async function QuizPage({ params }: QuizPageProps) {
  const { slug } = await params
  const quiz = getQuiz(slug)
  if (!quiz) notFound()

  const hydrated = await hydrateQuiz(quiz)
  // 展示归属：草稿分类回退到其所属 Hub，避免面包屑/相关推荐指向没有页面的草稿分类
  const primaryCategory = getDisplayCategory(quiz)
  /*
   * 面包屑第二级：测评挂在 niche 上时，原先的层级是 Home / niche / 测评——
   * 中间少了 niche 所属的 Hub，可见面包屑与 BreadcrumbList 都把站点说成两层，
   * 而实际信息架构是 Hub → niche → quiz 三层。补上 Hub 之后：
   *  - SERP 的面包屑路径与站点真实层级一致，Hub（支柱页）第一次出现在
   *    每张测评页的路径里；
   *  - 79 张测评页各多一条指向 Hub 的站内链接，支柱页的内链权重明显变厚。
   * 测评直接挂在 Hub 上时 getParentCategory 返回 null，层级保持原样，不会多出一级。
   */
  const parentCategory = primaryCategory ? getParentCategory(primaryCategory) : null
  /*
   * 相关测评：先取同分类的兄弟测评。但站内有 7 个只挂着 1 份测评的 niche——
   * 那些页面上同分类兄弟为空，整块「More … quizzes」直接不渲染，于是这张测评页
   * 通往其他测评页的出链只剩页脚那几条，成了内链上的半孤岛（爬虫与读者都走不动）。
   * 不足 3 条时用首页精选测评补齐：每一张测评页都保证有 3 条深度 1 的横向内链，
   * 标题按实际来源切换，不会出现「More Golf Coaching quizzes」下面却是别的主题。
   */
  const sameCategory = (await hydrateQuizzes(primaryCategory ? getQuizzesUnderCategory(primaryCategory) : [])).filter(
    (item) => item.quiz.slug !== quiz.slug,
  )
  const fillers =
    sameCategory.length >= 3
      ? []
      : (await hydrateQuizzes(getFeaturedQuizzes())).filter(
          (item) =>
            item.quiz.slug !== quiz.slug && !sameCategory.some((sibling) => sibling.quiz.slug === item.quiz.slug),
        )
  const related = [...sameCategory, ...fillers].slice(0, 3)
  const relatedHeading = sameCategory.length
    ? `More ${primaryCategory?.name ?? 'coaching'} quizzes`
    : 'More free coaching quizzes'

  const embedSrc = quizEmbedUrl(quiz.publicToken, quiz.language)
  const takeHref = quizTakeUrl(quiz.publicToken, quiz.language)

  // GEO 正文字段：把测评的实质内容以可抓取、可摘录的文本呈现在页面上
  const { overview, whoFor, whatYouLearn, sampleQuestions, howItWorks, faq } = {
    overview: quiz.seo?.overview,
    whoFor: quiz.seo?.whoFor,
    whatYouLearn: quiz.seo?.whatYouLearn ?? [],
    sampleQuestions: quiz.seo?.sampleQuestions ?? [],
    howItWorks: quiz.seo?.howItWorks,
    faq: quiz.seo?.faq ?? [],
  }
  // 纯静态导出：以 build 时间作为「最近更新」新鲜度信号
  const lastModified = new Date().toISOString()
  /*
   * Quiz 节点的 description 原先直接吃 hydrated.description——清单没写 seo.description
   * 且 Payload 描述为空时会输出 description:""，等于给结构化数据留了个空字段。
   * 回退顺序与 generateMetadata 保持一致：清单 → Payload → overview → 兜底句。
   */
  const schemaDescription =
    hydrated.description || overview || `Take the ${hydrated.title} coaching quiz — free and in minutes.`

  return (
    <>
      {/*
       * 答题器 iframe 是本页的主内容且首屏 eager 加载，但它指向 cairo 这个
       * 第三方 origin——浏览器要等 HTML 解析到 <iframe> 才开始 DNS/TLS 协商。
       * 提前 preconnect，把这段协商与页面自身资源并行掉，减少首屏空占位的时间。
       */}
      <link rel="preconnect" href={cairoOrigin} />
      <JsonLd
        data={quizPageJsonLd({
          title: hydrated.title,
          description: schemaDescription,
          path: `/q/${quiz.slug}`,
          dateModified: lastModified,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          ...(parentCategory ? [{ name: parentCategory.name, path: `/c/${parentCategory.slug}` }] : []),
          ...(primaryCategory ? [{ name: primaryCategory.name, path: `/c/${primaryCategory.slug}` }] : []),
          { name: hydrated.title, path: `/q/${quiz.slug}` },
        ])}
      />
      <JsonLd
        data={quizJsonLd({
          title: hydrated.title,
          description: schemaDescription,
          path: `/q/${quiz.slug}`,
          image: hydrated.coverUrl,
          about: primaryCategory?.name,
          dateModified: lastModified,
        })}
      />
      {sampleQuestions.length ? (
        <JsonLd
          /* anchor 对齐页面上的 <section id="sample-questions">：默认的 #itemlist
             在页面上不存在，片段标识落空；换成真实锚点后与 #faq 一样可直达 */
          data={itemListJsonLd(`Sample questions from ${hydrated.title}`, sampleQuestions, {
            path: `/q/${quiz.slug}`,
            anchor: 'sample-questions',
          })}
        />
      ) : null}
      {faq.length ? <JsonLd data={faqJsonLd(faq, { path: `/q/${quiz.slug}` })} /> : null}

      {/*
       * 测评页主体本是一篇独立、可自成一体的内容（标题 + 答题器 + 说明 + FAQ），
       * 原先只是个裸 <div>；换成 <article> 让爬虫与读屏器都能识别这块的边界。
       * 页面底部的「相关测评」不属于这篇文章，故留在 article 之外。
       */}
      <article>
        {/*
         * 测评页页头band：首页与分类页都有一条 primary/10 → base-100 的渐变 hero，
         * 唯独 79 张测评页（站点的主力落地页）是从纯白直接开始，三类页面看着像
         * 出自两个站。这里把同一档渐变搬过来包住「面包屑 + 标题 + 摘要 + 元信息行」，
         * 渐变收在 base-100 上，所以与下方答题器天然无缝、也不产生任何布局位移。
         */}
        {/* 渐变与首页 hero band 同一套三档配方（理由见 page.tsx）；本 band 的 pt/pb 本就偏紧，不动 */}
        <div className="from-primary/15 via-primary/5 to-base-100 dark:from-primary/25 dark:via-primary/10 bg-gradient-to-b">
          <div className="mx-auto max-w-3xl px-4 pt-8 pb-10">
            {/* 面包屑：ol 有序列表 + aria-label，与顶部注入的 BreadcrumbList 结构化数据对齐 */}
            <nav aria-label="Breadcrumb" className="text-base-content/70 mb-4 text-sm">
              <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <li>
                  <Link href="/" className="hover:text-primary">
                    Home
                  </Link>
                </li>
                {/* Hub 级：与上面注入的 BreadcrumbList 同步，可见层级不再比结构化数据少一级 */}
                {parentCategory ? (
                  <li className="flex items-center gap-x-2">
                    <span aria-hidden>/</span>
                    <Link href={`/c/${parentCategory.slug}`} className="hover:text-primary">
                      {parentCategory.name}
                    </Link>
                  </li>
                ) : null}
                {primaryCategory ? (
                  <li className="flex items-center gap-x-2">
                    <span aria-hidden>/</span>
                    <Link href={`/c/${primaryCategory.slug}`} className="hover:text-primary">
                      {primaryCategory.name}
                    </Link>
                  </li>
                ) : null}
                {/* 末项补上测评自身：原先可见面包屑只有 2 级，而注入的 BreadcrumbList 是 3 级，两者对不上 */}
                <li className="flex items-center gap-x-2">
                  <span aria-hidden>/</span>
                  <span aria-current="page" className="line-clamp-1">
                    {hydrated.title}
                  </span>
                </li>
              </ol>
            </nav>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{hydrated.title}</h1>
            {hydrated.description ? <p className="text-base-content/70 mt-4 text-lg">{hydrated.description}</p> : null}
            {overview ? <p className="text-base-content/80 mt-4">{overview}</p> : null}

            {/*
             * 元信息行：原先这里只有一条孤零零的「Open in full screen ↗」小链接，
             * 松垮地挂在标题与答题器之间。改成一行胶囊：所属分类（首屏就多一条
             * 指向 Hub/niche 的站内链接——面包屑之外的第二条，内链权重与可点性都更好）、
             * 「Free · no signup」这条最有说服力的卖点，再把全屏链接收在同一行右侧。
             */}
            <div className="mt-6 flex flex-wrap items-center gap-2 text-sm">
              {primaryCategory ? (
                <Link
                  href={`/c/${primaryCategory.slug}`}
                  className="border-primary/30 bg-primary/10 text-primary hover:bg-primary/20 dark:bg-primary/20 dark:hover:bg-primary/30 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors"
                >
                  {primaryCategory.emoji ? <span aria-hidden>{primaryCategory.emoji}</span> : null}
                  <span>{primaryCategory.name}</span>
                </Link>
              ) : null}
              <span className="border-base-300 bg-base-100 text-base-content/70 rounded-full border px-3 py-1 text-xs font-medium">
                Free · no signup
              </span>
              <a
                href={takeHref}
                target="_blank"
                rel="noopener"
                /* ml-auto 只在 sm 起生效：窄屏胶囊会换行，右推会让这条链接孤零零占一整行 */
                className="text-primary text-sm font-medium hover:underline sm:ml-auto"
              >
                Open in full screen ↗
              </a>
            </div>
          </div>
        </div>

        {/* 内联嵌入 cairo 答题器 */}
        <div className="mx-auto max-w-3xl px-4">
          <QuizEmbed src={embedSrc} token={quiz.publicToken} allowedOrigin={cairoOrigin} title={hydrated.title} />
        </div>

        {/* 页头 band 之下的正文列：与 band 内层同宽同边距，视觉上是同一列 */}
        <div className="mx-auto max-w-3xl px-4 pb-10">
          {/*
           * 文内小节标题降一档：原先是 text-2xl/3xl，与本页 h1（text-3xl/4xl）
           * 几乎同重，长页面滚下来分不清哪个是页面标题、哪个是小节。
           * 收到 text-xl/2xl 后 h1 → h2 的落差才成立；
           * 页面级区块标题（底部「More … quizzes」）保持大号不变。
           */}

          {/* GEO 正文：把测评实质内容以可抓取文本呈现,供答案引擎摘录 */}
          {whatYouLearn.length ? (
            <section className="mt-12 sm:mt-14">
              <h2 className="mb-5 text-xl font-bold tracking-tight sm:text-2xl">What you&rsquo;ll learn</h2>
              <ul className="space-y-3">
                {whatYouLearn.map((point, index) => (
                  <li key={index} className="text-base-content/80 flex gap-3 leading-relaxed">
                    {/*
                     * 原先是一个裸「✓」字符，字形随系统字体变、粗细对不上正文，
                     * 列表看着像草稿。换成与站内图标块同一语言的圆形淡底徽标 + SVG 勾，
                     * dark: 提一档底色；mt-0.5 让徽标与首行文字光学居中。
                     */}
                    <span
                      aria-hidden
                      className="bg-primary/10 text-primary dark:bg-primary/20 mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-3.5 w-3.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={3}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="m5 13 4 4L19 7" />
                      </svg>
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {sampleQuestions.length ? (
            <section id="sample-questions" className="mt-12 sm:mt-14">
              <h2 className="mb-2 text-xl font-bold tracking-tight sm:text-2xl">Sample questions</h2>
              <p className="text-base-content/70 mb-5">
                A few of the questions you&rsquo;ll answer in the {hydrated.title}:
              </p>
              {/*
               * 样题是「从测评里原样摘出来的一段内容」，不是页面自己的正文——
               * 原先它和上下文一样是裸列表，读者分不出哪几行是引用过来的题目。
               * 收进一张与全站同规范的面板（rounded-2xl + border-base-300 +
               * 淡一档的 base-200 底）后，这块在长页面里一眼可辨，也是本页
               * 答案引擎最爱摘录的区块——视觉上的边界同时就是语义上的边界。
               * 底色用 base-200/60，dim 暗色下再淡一档避免与卡片抢对比。
               */}
              <ol className="border-base-300 bg-base-200/60 text-base-content/80 marker:text-base-content/40 dark:bg-base-200/40 list-decimal space-y-3 rounded-2xl border py-6 pr-6 pl-10">
                {sampleQuestions.map((question, index) => (
                  <li key={index} className="pl-1">
                    {question}
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          {whoFor ? (
            <section className="mt-12 sm:mt-14">
              <h2 className="mb-5 text-xl font-bold tracking-tight sm:text-2xl">Who this quiz is for</h2>
              <p className="text-base-content/80 leading-relaxed">{whoFor}</p>
            </section>
          ) : null}

          {howItWorks ? (
            <section className="mt-12 sm:mt-14">
              <h2 className="mb-5 text-xl font-bold tracking-tight sm:text-2xl">How it works</h2>
              <p className="text-base-content/80 leading-relaxed">{howItWorks}</p>
            </section>
          ) : null}

          {/* FAQ */}
          {faq.length ? (
            // id 与 FAQPage 节点的 @id（…#faq）对齐，锚点可直达问答块
            <section id="faq" className="mt-12 sm:mt-14">
              <h2 className="mb-5 text-xl font-bold tracking-tight sm:text-2xl">Frequently asked questions</h2>
              <div className="join join-vertical w-full">
                {faq.map((entry, index) => (
                  <div key={index} className="join-item collapse-arrow border-base-300 bg-base-100 collapse border">
                    {/* 与分类页一致：collapse 的裸 checkbox 补上 aria-label，否则读屏器念不出是哪一问 */}
                    <input type="checkbox" aria-label={entry.q} defaultChecked={index === 0} />
                    {/* 与分类页 FAQ 一致：整行可点就要有 hover 反馈，别让它看着像静态文本 */}
                    <div className="collapse-title hover:bg-base-200/60 font-medium transition-colors">{entry.q}</div>
                    <div className="collapse-content text-base-content/70 leading-relaxed">
                      <p>{entry.a}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          <div className="mt-12 sm:mt-14">
            <CtaCreateYourOwn placement={`quiz-${quiz.slug}`} variant="inline" />
          </div>
        </div>
      </article>

      {/* Related */}
      {related.length ? (
        <section className="bg-base-200">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
            <h2 className="mb-8 text-2xl font-bold tracking-tight sm:text-3xl">{relatedHeading}</h2>
            <QuizGrid items={related} />
          </div>
        </section>
      ) : null}
    </>
  )
}
