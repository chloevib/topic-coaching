import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { CategoryGrid } from '@/components/CategoryGrid'
import { CtaCreateYourOwn } from '@/components/CtaCreateYourOwn'
import { JsonLd } from '@/components/JsonLd'
import { QuizGrid } from '@/components/QuizCard'
import {
  getCategories,
  getCategory,
  getChildCategories,
  getHubs,
  getParentCategory,
  getQuizzesUnderCategory,
  hydrateQuizzes,
  isHub,
} from '@/lib/content'
import {
  absoluteUrl,
  breadcrumbJsonLd,
  buildMetadata,
  collectionPageJsonLd,
  faqJsonLd,
  itemListJsonLd,
} from '@/lib/seo'

interface CategoryPageProps {
  params: Promise<{ category: string }>
}

export function generateStaticParams() {
  return getCategories()
    .filter((category) => !category.draft)
    .map((category) => ({ category: category.slug }))
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category: slug } = await params
  const category = getCategory(slug)
  if (!category) return {}
  return buildMetadata({
    title: category.title,
    description: category.description,
    path: `/c/${category.slug}`,
    /*
     * 上线但一份测评都没挂的分类（目前 3 个）正文只有一个空状态卡，
     * 属于标准的薄页面：送进索引排不上，还会稀释站点整体质量评估。
     * noindex + follow 先摘出去，内链权重照常流动；每日任务一旦给它挂上
     * 测评，这个判断自动翻回可索引，不需要谁记得回来改。
     */
    noindex: getQuizzesUnderCategory(category).length === 0,
  })
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category: slug } = await params
  const category = getCategory(slug)
  if (!category || category.draft) notFound()

  const hub = isHub(category)
  const parent = getParentCategory(category)
  const children = hub ? getChildCategories(category.slug) : []
  const quizzes = await hydrateQuizzes(getQuizzesUnderCategory(category))

  // 面包屑：Home / [Hub] / 当前分类
  const crumbs = [{ name: 'Home', path: '/' }]
  if (parent) crumbs.push({ name: parent.name, path: `/c/${parent.slug}` })
  crumbs.push({ name: category.name, path: `/c/${category.slug}` })

  // 底部内链：Hub → 其他 Hub；niche → 同 Hub 的兄弟分类（无则回退到其他 Hub）
  const siblings = parent ? getChildCategories(parent.slug).filter((item) => item.slug !== category.slug) : []
  const relatedCategories = hub
    ? getHubs().filter((item) => item.slug !== category.slug)
    : siblings.length
      ? siblings
      : getHubs()
  const relatedHeading = !hub && siblings.length ? `More in ${parent?.name}` : 'Other coaching topics'

  // GEO 正文：分类介绍长文 + 分类级 FAQ
  const intro = category.intro ?? []
  const catFaq = category.faq ?? []

  return (
    <>
      {/*
       * 页面级节点：把本页声明成一个 CollectionPage，并让 mainEntity 指向
       * 下面那份测评 ItemList、breadcrumb 指向本页面包屑，
       * 于是三份原本各自悬空的清单被串成一条完整的实体链。
       */}
      <JsonLd
        data={collectionPageJsonLd({
          title: category.title,
          description: category.description,
          path: `/c/${category.slug}`,
          about: category.name,
          itemListAnchor: quizzes.length ? 'quizzes' : undefined,
        })}
      />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      {quizzes.length ? (
        <JsonLd
          data={itemListJsonLd(
            `${category.name} quizzes`,
            quizzes.map((item) => ({ name: item.title, url: absoluteUrl(item.href) })),
            { path: `/c/${category.slug}`, anchor: 'quizzes' },
          )}
        />
      ) : null}
      {/*
       * Hub 页除了测评清单，页面上还有一整块「Coaching areas」子分类网格，
       * 原先对结构化数据完全不可见。补一份 ItemList，把 Hub → niche 这层
       * 站内层级显式说给爬虫/答案引擎听，也多给 niche 页一条发现路径。
       */}
      {hub && children.length ? (
        <JsonLd
          data={itemListJsonLd(
            `Coaching areas in ${category.name}`,
            children.map((child) => ({ name: child.name, url: absoluteUrl(`/c/${child.slug}`) })),
            { path: `/c/${category.slug}`, anchor: 'areas' },
          )}
        />
      ) : null}
      {catFaq.length ? <JsonLd data={faqJsonLd(catFaq, { path: `/c/${category.slug}` })} /> : null}

      {/* 渐变与下留白跟首页 hero band 同一套（三档渐变铺满整条 band + pb 收紧，理由见 page.tsx） */}
      <section className="from-primary/15 via-primary/5 to-base-100 dark:from-primary/25 dark:via-primary/10 bg-gradient-to-b">
        <div className="mx-auto max-w-6xl px-4 pt-12 pb-10 sm:pt-16 sm:pb-14">
          {/* 面包屑：ol 有序列表 + aria-label，与顶部注入的 BreadcrumbList 结构化数据对齐 */}
          <nav aria-label="Breadcrumb" className="text-base-content/70 mb-3 text-sm">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <li>
                <Link href="/" className="hover:text-primary">
                  Home
                </Link>
              </li>
              {parent ? (
                <li className="flex items-center gap-x-2">
                  <span aria-hidden>/</span>
                  <Link href={`/c/${parent.slug}`} className="hover:text-primary">
                    {parent.name}
                  </Link>
                </li>
              ) : null}
              <li className="flex items-center gap-x-2">
                <span aria-hidden>/</span>
                <span aria-current="page">{category.name}</span>
              </li>
            </ol>
          </nav>
          {/* hero 文案收在 3xl 内：一句副标题横跨 1152px 会散架，读起来也费劲 */}
          <h1 className="max-w-4xl text-3xl font-bold tracking-tight sm:text-4xl">{category.title}</h1>
          <p className="text-base-content/70 mt-4 max-w-3xl text-lg">{category.heroCopy ?? category.description}</p>
          {/*
           * 分类页 hero 元信息行：测评页 hero 早就有一行胶囊（分类 · Free · no signup），
           * 分类页却是「面包屑 → 标题 → 一段话」就直接断掉——同一个站的两类落地页
           * 开头长得不一样，而且进来的人在滚到网格之前完全不知道这个主题到底有
           * 多少东西、要不要注册。补上与测评页同规格的胶囊后：三类页面的 hero
           * 收尾统一，用户在首屏就拿到「厚薄 + 免费」这两条最关键的信息觅食线索
           * （数量由清单实时统计，空分类老实显示 Coming soon，不和下面的空状态打架）。
           */}
          <div className="mt-6 flex flex-wrap items-center gap-2 text-sm">
            <span className="border-primary/30 bg-primary/10 text-primary dark:bg-primary/20 rounded-full border px-3 py-1 text-xs font-medium">
              {quizzes.length
                ? `${quizzes.length} ${quizzes.length === 1 ? 'quiz' : 'quizzes'}`
                : 'Quizzes coming soon'}
            </span>
            {hub && children.length ? (
              <span className="border-base-300 bg-base-100 text-base-content/70 rounded-full border px-3 py-1 text-xs font-medium">
                {children.length} coaching {children.length === 1 ? 'area' : 'areas'}
              </span>
            ) : null}
            <span className="border-base-300 bg-base-100 text-base-content/70 rounded-full border px-3 py-1 text-xs font-medium">
              Free · no signup
            </span>
          </div>
        </div>
      </section>

      {/*
       * GEO 正文：分类介绍长文（信息型内容，供答案引擎摘录）。
       * 原先这段跟着容器铺到 max-w-6xl（1152px），一行能塞 150+ 字符，
       * 远超舒适阅读的 60–80 字符，眼睛回行时容易串行——正文一律收到 max-w-3xl。
       * 首段用大一号字重当引言，让「hero → 引言 → 后续段落」有层级递减。
       */}
      {intro.length ? (
        <section className="mx-auto max-w-6xl px-4 pt-12 sm:pt-16">
          <div className="text-base-content/80 max-w-3xl space-y-4">
            {intro.map((paragraph, index) => (
              <p
                key={index}
                className={index === 0 ? 'text-base-content/90 text-lg leading-relaxed' : 'leading-relaxed'}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </section>
      ) : null}

      {/* Hub 页：先展示旗下分类，供用户下钻 */}
      {hub && children.length ? (
        // id 与顶部注入的 ItemList @id（…#areas）对齐，锚点可直达这块子分类网格
        <section id="areas" className="mx-auto max-w-6xl px-4 pt-12 sm:pt-16">
          <h2 className="mb-2 text-2xl font-bold tracking-tight sm:text-3xl">Coaching areas</h2>
          <p className="text-base-content/70 mb-8">Explore a focus within {category.name}.</p>
          <CategoryGrid categories={children} />
        </section>
      ) : null}

      {/*
       * id="quizzes"：CollectionPage 的 mainEntity 与 ItemList 的 @id 都指向 …#quizzes，
       * 原先页面上并没有这个锚点，结构化数据里的片段标识落在空处。补上之后
       * 「本页主体就是这份测评清单」从声明变成页面上真实可定位的一块。
       */}
      <section id="quizzes" className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        {/*
         * 测评列表一律带 h2：原先只有「Hub 且有子分类」时才给标题，
         * niche 页的测评网格是一段没有标题的裸内容，标题大纲缺一层，
         * 爬虫/答案引擎也读不出这块在讲什么。
         */}
        {/*
         * 区块标题节奏对齐首页：首页每个 h2 下面都有一句副标题再接网格（mb-2 + p mb-8），
         * 分类页这块却是 h2 直接贴着卡片（mb-8），两类页面滚起来的呼吸感不一致。
         * 补一句通用副标题后三类页面的「标题 → 副标题 → 网格」是同一套间距。
         */}
        <h2 className={`text-2xl font-bold tracking-tight sm:text-3xl ${quizzes.length ? 'mb-2' : 'mb-8'}`}>
          {hub && children.length ? 'Popular quizzes' : `${category.name} quizzes`}
        </h2>
        {/* 空状态卡自己已经解释了「这里还没有内容」，再加一句副标题只会重复 */}
        {quizzes.length ? (
          <p className="text-base-content/70 mb-8">Free, no signup to start — each takes just a few minutes.</p>
        ) : null}
        {/* 网格不传 priorityCount：它在 hero + intro 长文之下，基本不在首屏，不抢 eager 带宽 */}
        {quizzes.length ? (
          <QuizGrid items={quizzes} />
        ) : (
          <div className="border-base-300 bg-base-100 rounded-2xl border border-dashed px-6 py-14 text-center shadow-sm">
            <div
              aria-hidden
              className="bg-primary/10 dark:bg-primary/20 mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl text-3xl"
            >
              🧭
            </div>
            <p className="mb-1 font-medium">No quizzes here yet</p>
            <p className="text-base-content/70 mx-auto max-w-md text-sm">
              We&rsquo;re still building out this area. In the meantime, browse{' '}
              <Link href={parent ? `/c/${parent.slug}` : '/'} className="link link-primary">
                {parent ? parent.name : 'all coaching topics'}
              </Link>{' '}
              for something close.
            </p>
          </div>
        )}
      </section>

      {/* GEO：分类级 FAQ（FAQPage 结构化数据已在顶部注入） */}
      {catFaq.length ? (
        // id 与 FAQPage 节点的 @id（…#faq）对齐
        <section id="faq" className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
          {/* FAQ 同样收到 3xl：答案是整段散文，横跨整幅容器时行长失控 */}
          <h2 className="mb-5 text-2xl font-bold tracking-tight sm:text-3xl">Frequently asked questions</h2>
          <div className="join join-vertical w-full max-w-3xl">
            {catFaq.map((entry, index) => (
              <div key={index} className="join-item collapse-arrow border-base-300 bg-base-100 collapse border">
                {/*
                 * DaisyUI collapse 的开关就是这个裸 checkbox，它没有任何 label，
                 * 读屏器 Tab 到它只会念「复选框，未选中」——用户不知道自己站在哪个问题上。
                 * 补 aria-label（就是问题本身）后，键盘/读屏用户听到的是「展开 <问题>」。
                 */}
                <input type="checkbox" aria-label={entry.q} defaultChecked={index === 0} />
                {/*
                 * FAQ 行原先整行可点却没有任何 hover 反馈——只有右侧箭头暗示可展开，
                 * 鼠标掠过问题文字时页面毫无回应，看着像静态文本。补一层淡底 hover，
                 * 与站内卡片/导航项同一套 transition-colors 语言。
                 */}
                <div className="collapse-title hover:bg-base-200/60 font-medium transition-colors">{entry.q}</div>
                <div className="collapse-content text-base-content/70 leading-relaxed">
                  <p>{entry.a}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <section className="bg-base-200">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
          <h2 className="mb-8 text-2xl font-bold tracking-tight sm:text-3xl">{relatedHeading}</h2>
          <CategoryGrid categories={relatedCategories} />
        </div>
      </section>

      <CtaCreateYourOwn placement={`category-${category.slug}`} />
    </>
  )
}
