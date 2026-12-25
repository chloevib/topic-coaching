import type { Metadata } from 'next'
import { site } from '@config'

import { env } from './env'

/** 相对路径 → 站点绝对 URL */
export function absoluteUrl(path: string): string {
  return new URL(path, env.siteUrl).toString()
}

/**
 * 页面对应的 opengraph-image 绝对地址。
 *
 * 不能直接拼 `${path}/opengraph-image`：首页的 path 是 '/'，拼出来是
 * '//opengraph-image'，被 URL 解析成「协议相对地址」，结果是
 * https://opengraph-image/ 这样一个根本不存在的外站域名。先把结尾斜杠去掉再拼。
 */
function pageImageUrl(path: string): string {
  return absoluteUrl(`${path.replace(/\/+$/, '')}/opengraph-image`)
}

/**
 * 页面主图节点。
 *
 * 原先 primaryImageOfPage 写的是一个裸 URL 字符串——schema.org 允许，但 Google 在
 * 判断一张图能否进图片索引 / 富媒体结果前要先读出它的尺寸，读不到就整条忽略，
 * 等于白写（Organization.logo 早先就是因为同样的原因从裸 URL 改成了 ImageObject）。
 * 这里统一成 ImageObject 并显式带上 opengraph-image 的实际尺寸（1200×630，见
 * src/lib/og.tsx）；@id 用页面 URL + #primaryimage，同页其他节点日后能直接引用
 * 同一张图，而不是各自复制一遍 URL。
 */
function pageImageObject(path: string) {
  const url = pageImageUrl(path)
  return {
    '@type': 'ImageObject',
    '@id': `${absoluteUrl(path)}#primaryimage`,
    url,
    contentUrl: url,
    width: 1200,
    height: 630,
  }
}

/**
 * about 字段的值。
 *
 * schema.org 里 about 的 expected type 是 Thing，原先直接塞一个字符串属于类型
 * 不合法——宽容的解析器当文本吞下去，严格的直接丢弃，无论哪种都拿不到「这一页
 * 是关于哪个主题」这条本该最有用的归类信号。包成最小的 Thing 节点即可合法。
 */
function aboutThing(name: string) {
  return { '@type': 'Thing', name }
}

/** 品牌母公司 RooQuiz 的稳定实体标识（供 JSON-LD 之间 @id 互相引用） */
const ORG_URL = 'https://rooquiz.com'
const ORG_ID = `${ORG_URL}/#organization`

/**
 * 站点级实体：Organization。
 * 让答案引擎建立「RooQuiz 是谁」的实体认知——Quiz/WebSite 节点都通过 @id 指向它。
 * 有社媒/第三方权威主页后追加进 sameAs,实体图谱会更强。
 */
export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: 'RooQuiz',
    url: ORG_URL,
    /*
     * logo 原先是一个裸 URL 字符串。Google 的 Organization logo 规范要求能读出
     * 图片尺寸，拿不到就直接忽略这个字段——等于白写。改成 ImageObject 并显式带上
     * opengraph-image 的实际尺寸（1200×630，见 src/lib/og.tsx），同时给它一个稳定
     * @id，让别的节点日后能引用同一张图而不是各自复制 URL。
     */
    logo: {
      '@type': 'ImageObject',
      '@id': `${ORG_URL}/#logo`,
      url: absoluteUrl('/opengraph-image'),
      width: 1200,
      height: 630,
      caption: 'RooQuiz',
    },
    description:
      'RooQuiz is a no-code, AI-assisted quiz and assessment builder. Coaches use it to create quizzes, capture leads, and understand their clients.',
    // sameAs 只放「同一实体在别处的权威主页」——原先填的是自己的 url，
    // 与 url 字段重复且不构成任何实体消歧信号，属于噪声，先留空。
    // 有 LinkedIn / Crunchbase / X 等第三方主页后再补进来，实体图谱才会真正变强。
  }
}

/** WebSite 节点的稳定 @id：各页面的 ItemList / FAQPage / Quiz 都 isPartOf 到它 */
const WEBSITE_ID = absoluteUrl('/#website')

/** 站点级实体：WebSite。声明本站是 RooQuiz 旗下的 coaching 专题站,归属到 Organization。 */
export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: absoluteUrl('/'),
    name: site.name,
    description: site.description,
    inLanguage: 'en',
    publisher: { '@id': ORG_ID },
  }
}

/**
 * 通用有序清单结构化数据（样题、分类下测评列表等复用）。
 * item 传字符串即纯文本条目；传 {name,url} 则附带链接（如分类下的测评列表）。
 * 传 path（清单所在页面的站内路径）会给节点带上稳定 @id 与 isPartOf → WebSite，
 * 让清单挂进站点实体图谱，而不是散落的匿名节点。
 *
 * anchor：同一页面出现多份清单时（如 Hub 页既列子分类又列测评）用来区分 @id，
 * 否则两个节点会共用 `#itemlist`，@id 冲突会让爬虫只认其中一个。
 */
export function itemListJsonLd(
  name: string,
  items: Array<string | { name: string; url?: string }>,
  opts?: { path?: string; anchor?: string },
) {
  const pageUrl = opts?.path ? absoluteUrl(opts.path) : null
  const anchor = opts?.anchor ?? 'itemlist'
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    ...(pageUrl ? { '@id': `${pageUrl}#${anchor}`, url: pageUrl, isPartOf: { '@id': WEBSITE_ID } } : {}),
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => {
      const entry = typeof item === 'string' ? { name: item, url: undefined } : item
      return {
        '@type': 'ListItem',
        position: index + 1,
        name: entry.name,
        ...(entry.url ? { url: entry.url } : {}),
      }
    }),
  }
}

interface PageMetaInput {
  title: string
  description: string
  /** 站内相对路径，用于 canonical */
  path: string
  /**
   * 把本页从索引里摘出去（仍然 follow，站内链接权重照常流动）。
   * 用于「页面存在、但此刻没有实质内容」的情况——目前只有 0 份测评的上线分类页：
   * 那种页面正文只剩一个 "No quizzes here yet" 空状态，送进索引就是典型的薄页面，
   * 排不上还拖累站点整体质量评估。一旦每日任务给它挂上测评，这里自动恢复可索引。
   */
  noindex?: boolean
}

/**
 * 统一构造页面 Metadata（title/description/canonical/OG/Twitter）。
 * OG/Twitter 图不在此设置 —— 由各路由的 opengraph-image.tsx 文件约定在 build 期
 * 生成静态 PNG 并自动注入 openGraph.images / twitter.images。
 */
export function buildMetadata(input: PageMetaInput): Metadata {
  const canonical = absoluteUrl(input.path)
  return {
    title: input.title,
    description: input.description,
    alternates: { canonical },
    // follow 保持 true：薄页面不值得进索引，但它指向 Hub / 兄弟分类的内链照常算数
    ...(input.noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title: input.title,
      description: input.description,
      url: canonical,
      siteName: 'RooQuiz Coaching',
      type: 'website',
      // 全站英文单语。og:locale 缺失时抓取方只能猜语言，
      // 补上后分享卡片与多语索引都少一次猜测。
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: input.title,
      description: input.description,
    },
  }
}

/**
 * 面包屑结构化数据。@id 取「末级页面 URL + #breadcrumb」——全站每页一条面包屑，
 * 匿名节点在跨页合并实体图时无法区分归属，给它一个稳定标识。
 */
export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  const last = items[items.length - 1]
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    ...(last ? { '@id': `${absoluteUrl(last.path)}#breadcrumb` } : {}),
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

/**
 * FAQPage 结构化数据。传 path 则带上 @id / url / isPartOf，
 * 把问答块明确绑定到具体页面（同一站点多页都有 FAQ，匿名节点容易混淆归属）。
 */
export function faqJsonLd(faq: { q: string; a: string }[], opts?: { path?: string }) {
  const pageUrl = opts?.path ? absoluteUrl(opts.path) : null
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    ...(pageUrl ? { '@id': `${pageUrl}#faq`, url: pageUrl, isPartOf: { '@id': WEBSITE_ID } } : {}),
    mainEntity: faq.map((entry) => ({
      '@type': 'Question',
      name: entry.q,
      acceptedAnswer: { '@type': 'Answer', text: entry.a },
    })),
  }
}

/**
 * 分类落地页的页面级节点：CollectionPage。
 *
 * 原先分类页只注入 BreadcrumbList / ItemList / FAQPage 三个「零件」，
 * 却没有一个代表「这一页本身」的节点——爬虫拿到的是三份悬空清单，
 * 而不是「一个归属于本站的合集页，主体是这些测评，面包屑在这里」。
 * 补上 CollectionPage 后，页面级实体链条完整：
 *   WebSite → CollectionPage（本页）→ mainEntity=ItemList → 各测评
 * 所有字段都有值才输出，不制造空字段。
 */
export function collectionPageJsonLd(input: {
  title: string
  description: string
  path: string
  /** 本页主题（分类短名），供引擎归类 */
  about?: string
  /** 本页测评清单的 anchor（有测评时才传），用于 mainEntity 指向同页 ItemList */
  itemListAnchor?: string
  /** 本页是否有 BreadcrumbList 节点（首页没有，传 false） */
  hasBreadcrumb?: boolean
}) {
  const pageUrl = absoluteUrl(input.path)
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: input.title,
    description: input.description,
    inLanguage: 'en',
    isPartOf: { '@id': WEBSITE_ID },
    // 首页没有面包屑节点（面包屑从分类页才开始），没有就不要指向一个不存在的 @id
    ...(input.hasBreadcrumb === false ? {} : { breadcrumb: { '@id': `${pageUrl}#breadcrumb` } }),
    primaryImageOfPage: pageImageObject(input.path),
    ...(input.about ? { about: aboutThing(input.about) } : {}),
    ...(input.itemListAnchor ? { mainEntity: { '@id': `${pageUrl}#${input.itemListAnchor}` } } : {}),
    isAccessibleForFree: true,
    publisher: { '@id': ORG_ID },
  }
}

/**
 * 测评落地页的页面级节点：WebPage。
 *
 * 分类页早有 CollectionPage 作为「这一页本身」的节点，测评页却只有 Quiz +
 * 面包屑 + FAQ + 样题清单四个零件：BreadcrumbList 的 @id 没有任何节点引用，
 * Quiz 的 mainEntityOfPage 也只是个裸 URL 字符串。补上 WebPage 后两类落地页
 * 的实体链对齐：WebSite → WebPage（本页）→ mainEntity=Quiz，breadcrumb → 本页面包屑。
 */
export function quizPageJsonLd(input: { title: string; description: string; path: string; dateModified?: string }) {
  const pageUrl = absoluteUrl(input.path)
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: input.title,
    description: input.description,
    inLanguage: 'en',
    isPartOf: { '@id': WEBSITE_ID },
    breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
    mainEntity: { '@id': `${pageUrl}#quiz` },
    primaryImageOfPage: pageImageObject(input.path),
    ...(input.dateModified ? { dateModified: input.dateModified } : {}),
    isAccessibleForFree: true,
    publisher: { '@id': ORG_ID },
  }
}

export function quizJsonLd(input: {
  title: string
  description: string
  path: string
  image?: string | null
  /** 测评主题（如「Self-sabotage patterns」）——帮助引擎归类 */
  about?: string
  /** 最近更新时间(ISO),提供新鲜度信号 */
  dateModified?: string
}) {
  const pageUrl = absoluteUrl(input.path)
  return {
    '@context': 'https://schema.org',
    '@type': 'Quiz',
    /*
     * 稳定 @id：本页其他节点（面包屑、FAQ、样题清单）早就有 @id，唯独主角
     * Quiz 是匿名节点，跨页合并实体图时无法被引用，也没法被面包屑挂住。
     */
    '@id': `${pageUrl}#quiz`,
    // 不写 breadcrumb：schema.org 里它的 domain 只有 WebPage，
    // 挂到 Quiz 上属于越界属性，宁缺勿滥。
    // 指向同页 WebPage 节点（quizPageJsonLd），而不是裸 URL：两节点双向互引
    mainEntityOfPage: { '@id': `${pageUrl}#webpage` },
    name: input.title,
    description: input.description,
    url: pageUrl,
    ...(input.image ? { image: input.image } : {}),
    ...(input.about ? { about: aboutThing(input.about) } : {}),
    ...(input.dateModified ? { dateModified: input.dateModified } : {}),
    educationalUse: 'assessment',
    isAccessibleForFree: true,
    inLanguage: 'en',
    // 把测评挂回 WebSite 节点，答案引擎能顺着 isPartOf → WebSite → publisher
    // 走完整条实体链，而不是把每份测评当孤立对象。
    isPartOf: { '@id': WEBSITE_ID },
    provider: { '@type': 'Organization', '@id': ORG_ID, name: 'RooQuiz', url: ORG_URL },
  }
}
