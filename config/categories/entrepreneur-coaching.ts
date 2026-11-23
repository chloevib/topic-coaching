import type { CategoryFile } from '../schema'

/**
 * niche · 创业教练
 * 自挂题（2026-11-24 收录）：ai-business-idea-validation（pvqv87h9，ai_quiz 15 题）。
 *   引用：CB Insights 101 份创业失败复盘，42% 提到 no market need
 *   https://www.cbinsights.com/research/report/startup-failure-reasons-top/
 * 另有测评由 business-coaching 通过 alsoIn 交叉归属（含 2026-11-24 新增 ai-offer-review 4ptsnhwt）
 * （founder-archetype au8agrwa、business-scale-readiness 6asmj28d）。
 * 2026-09-01 补 intro + faq 并促级上线（去 draft）。
 * 文案已对齐两份卷子在 business-coaching.ts 里核对过的真实题目与结果类型：
 *  - au8agrwa 10 题 outcome_quiz，4 型：Visionary / Builder / Connector / Strategist。
 *  - 6asmj28d 12 题 scored_quiz，4 支柱：Offer & Market Fit / Marketing &
 *    Lead Generation / Systems & Operations / Finance & Metrics。
 * intro/faq 引用的外部资料（定性表述，不虚构具体年份数字）：
 *  - U.S. Bureau of Labor Statistics, Business Employment Dynamics —— 新建立机构
 *    存活率（约五分之一活不过第一年、约半数撑不到第五年）
 *    https://www.bls.gov/bdm/us_age_naics_00_table7.txt
 *    https://www.bls.gov/bdm/entrepreneurship/entrepreneurship.htm
 */
export const entrepreneurCoaching: CategoryFile = {
  category: {
    slug: 'entrepreneur-coaching',
    name: 'Entrepreneur Coach',
    title: 'Entrepreneur Coaching Quizzes & Founder Assessments',
    description:
      'Free entrepreneur coaching quizzes for founders — validate a business idea, review your offer, find your founder archetype and check if you are ready to scale.',
    emoji: '🚀',
    heroCopy:
      'Know how you build, and know what your business can take. Start with the two questions every founder gets wrong.',
    intro: [
      'Entrepreneur coaching works on two things at once: the founder and the business. On the founder side it is about how you build — what energizes you, what you avoid, and which parts of the job you should stop doing yourself. On the business side it is about whether the machine underneath you can survive more volume: a proven offer, a repeatable way to get customers, operations that do not run through your inbox, and numbers you actually use to decide. Most founders overinvest in one half and wonder why growth feels heavy.',
      'The odds explain the urgency. U.S. Bureau of Labor Statistics Business Employment Dynamics data on establishment survival shows a consistent pattern across birth cohorts: roughly one in five new business establishments does not make it past its first year, and about half are gone by year five (source: https://www.bls.gov/bdm/us_age_naics_00_table7.txt). What separates the survivors is rarely a better idea. It is usually the unglamorous stuff — knowing which pillar is weakest and fixing it before pouring fuel on it.',
      'The free quizzes on this page follow a founder from first idea to growth. Still deciding whether an idea is worth building? The AI Idea Validation Report scores its viability, lists your riskiest assumptions and hands you a 14-day validation sprint. Already selling? The AI Offer Review reads your offer the way a skeptical buyer does and rebuilds it. The Founder Archetype quiz reveals whether you build as a Visionary, Builder, Connector, or Strategist, along with the blind spot to cover or hire around. And the Business Scale Readiness scorecard grades Offer & Market Fit, Marketing & Lead Generation, Systems & Operations, and Finance & Metrics, naming the pillar that would crack first under growth. Each takes a few minutes, is free, and needs no signup to start.',
    ],
    faq: [
      {
        q: 'What does an entrepreneur coach do?',
        a: 'An entrepreneur coach works with founders on the decisions that shape a business: what to build, who to sell to, what to delegate, and when to scale. Sessions typically mix founder-level work — focus, decision-making, delegating, and handling the pressure of being the bottleneck — with business-level work on offers, pricing, lead generation, systems, and metrics.',
      },
      {
        q: 'How is entrepreneur coaching different from business coaching?',
        a: 'The overlap is large, but the emphasis differs. Business coaching tends to start with the company — its offer, funnel, and operations. Entrepreneur coaching starts with the founder, because in an early-stage business the founder is the constraint: their strengths shape the company and their blind spots become its bottlenecks. Most founders benefit from both, which is why the quizzes here mix founder-level and business-level diagnostics.',
      },
      {
        q: 'What is a founder archetype, and does it limit what I can build?',
        a: 'A founder archetype describes your default way of building — where your instincts and energy naturally pull you. The quiz sorts you into Visionary, Builder, Connector, or Strategist. It describes strengths, not a ceiling: the point is to lean into what you do best and deliberately hire or delegate around the rest.',
      },
      {
        q: 'How do I know if my business is ready to scale?',
        a: 'Readiness means your fundamentals can absorb more volume without breaking — a validated offer, a repeatable acquisition channel, operations that do not depend entirely on you, and finances you can steer by. Scaling before that amplifies problems rather than profit. The Business Scale Readiness scorecard grades all four pillars and identifies the weakest one so you fix it first.',
      },
      {
        q: 'What share of new businesses actually survive?',
        a: 'BLS Business Employment Dynamics tracks new business establishments year by year, and the shape of the curve is remarkably stable across cohorts: around 20% close within the first year and roughly half are gone by year five, with survival varying by industry — health care and social assistance consistently rank among the highest, construction among the lowest.',
      },
      {
        q: 'Are these entrepreneur quizzes free?',
        a: 'Yes. Every quiz on this page is free, take a few minutes each, and give you a personalized result with a breakdown — no signup required to start.',
      },
    ],
    order: 13,
    parent: 'career-business-leadership',
  },
  quizzes: [
    {
      publicToken: 'pvqv87h9',
      slug: 'ai-business-idea-validation',
      order: 1,
      alsoIn: ['business-coaching'],
      seo: {
        title: 'Business Idea Validation Test — Free AI Viability Report',
        description:
          'Is your business idea worth building? Answer 15 questions and get a free AI viability score, a riskiest-assumptions table and a 14-day validation sprint.',
        overview:
          'Test your idea before you bet months and savings on it. Answer 15 questions about the problem you solve, who your first customer is, what evidence you have so far and the time and budget you can commit, and get a personalized AI Idea Validation Report written like a one-page investor memo: an Idea Viability score out of 10, a SWOT grid in your own words, a table of your riskiest assumptions with the cheapest way to test each, an AI disruption check, and a day-by-day 14-day validation sprint with a customer interview kit.',
        whoFor:
          'First-time founders and side-project builders deciding whether an idea deserves real time and money, coaches and consultants testing a new offer or product, and business coaches, startup mentors and accelerator programs who want a structured first-pass review for the founders they work with.',
        whatYouLearn: [
          'An Idea Viability score from 1 to 10 and what would make it a clear yes',
          'Your four or five riskiest assumptions, with the evidence you have and the cheapest test for each',
          'Whether a free AI tool or a big platform could make your idea unnecessary — and how to defend against it',
          'A 14-day validation sprint sized to your real time and budget, with success thresholds',
          'Six non-leading customer interview questions plus a landing-page headline to test',
        ],
        sampleQuestions: [
          'Describe your business idea in one or two sentences.',
          'Who is your very first customer? Be as specific as you can.',
          'How do those customers solve the problem today, including workarounds or doing nothing?',
          'What have you already done to test the idea — customer conversations, a waitlist, pre-orders, an MVP?',
          'How many potential customers have you spoken to in depth?',
        ],
        howItWorks:
          'Three short parts — the idea, the evidence and market, and your resources — take about six minutes. Your answers are turned into a candid memo rather than a generic checklist, and the validation plan is sized to the hours and budget you actually have. The emphasis on demand evidence is deliberate: when CB Insights analysed 101 startup post-mortems, 42% of founders cited “no market need” as a reason the company failed, more than any other cause. The report never invents market sizes or revenue projections and is educational guidance, not financial advice. It is free, needs no signup to start, and can be downloaded as a PDF.',
        faq: [
          {
            q: 'How do I validate a business idea?',
            a: 'Start by confirming the problem, not the product: talk in depth to people who match your first customer, ask how they handle the problem today, and look for evidence they would pay — pre-orders, deposits or sign-ups — before you build. Your report turns this into a 14-day sprint with clear pass or fail thresholds.',
          },
          {
            q: 'How many customer interviews do I need to validate an idea?',
            a: 'There is no magic number, but many founders aim for roughly 15–20 in-depth conversations with people who fit a specific customer profile before drawing conclusions. Fewer than five usually tells you more about your friends than your market.',
          },
          {
            q: 'What is the most common reason startups fail?',
            a: 'In CB Insights’ widely cited analysis of startup post-mortems, lack of market need was the most frequently cited reason, mentioned by 42% of founders — ahead of running out of cash and team problems. That is why this report focuses first on demand evidence.',
          },
          {
            q: 'Could AI make my business idea obsolete?',
            a: 'For some ideas, yes — especially ones that mainly package information or simple advice. The report includes an AI disruption check that rates the risk for your idea and suggests two ways to make it more defensible, such as proprietary data, community or hands-on service.',
          },
          {
            q: 'Is the AI idea validation report free?',
            a: 'Yes. It is free, takes about six minutes, and there is no signup required to start.',
          },
        ],
      },
    },
  ],
}
