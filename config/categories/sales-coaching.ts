import type { CategoryFile } from '../schema'

/**
 * niche · 销售教练
 * 已补 intro + faq 并促级上线（去 draft）。
 * 自挂题（2026-11-24 收录）：sales-pipeline-health-scorecard（dz6wrpbm，scored 12 题 4 维）、
 * ai-discovery-call-review（cm4nd9bn，ai_quiz 12 题）。
 * 交叉归属：selling-style（x594wcnf，business-coaching）与 negotiation-iq
 * （mwghydsj，negotiation-coaching）通过 alsoIn 归到本分类。
 * 外部引用：Salesforce State of Sales（约 70% 时间用于非销售工作）
 *   https://www.salesforce.com/news/stories/sales-ai-statistics-2024/
 *   Databox 发现电话→成交转化基准（10–30% 区间最常见）https://databox.com/issue-15
 */
export const salesCoaching: CategoryFile = {
  category: {
    slug: 'sales-coaching',
    name: 'Sales Coach',
    title: 'Sales Coaching Quizzes & Assessments',
    description:
      'Free sales coaching quizzes — find your selling style, check your pipeline health, get an AI review of your discovery calls, and test your negotiation skills.',
    emoji: '💼',
    heroCopy: 'Sell more like yourself. Short assessments that show you which selling habit to work on next.',
    order: 15,
    parent: 'career-business-leadership',
    intro: [
      'Sales coaching is the ongoing, one-to-one work of improving how someone actually sells — reviewing real deals, naming the habit that keeps costing them, and practising a different move before the next call. It is deliberately different from sales training, which delivers content once and hopes it sticks.',
      'The business case is unusually well documented. Research by CSO Insights (now part of Korn Ferry) found that teams moving from an informal to a formal, consistently applied coaching approach saw quota attainment rise from roughly 50% to 62%, and that dynamic coaching improved win rates by around 30% compared with an ad-hoc approach (source: CSO Insights Sales Enablement research, https://www.highspot.com/blog/cso-insights-finds-mature-sales-enablement-delivers-increasing-business-impact/). Put simply, coaching moves the middle of a team far more than hiring does.',
      'Most of that improvement comes from two things: knowing which selling style you naturally default to under pressure, and understanding the handful of negotiation concepts that decide how a deal closes — your BATNA, anchoring, and the difference between a stated position and the underlying interest.',
      'Start with the Selling Style quiz if you want to know your natural approach and where it stops working. Take the Negotiation IQ quiz if the money conversation is where deals slip. If you manage a team, the Sales Pipeline Health Scorecard grades coverage, qualification, deal momentum and forecast accuracy in three minutes; if you sell your own services through consults, the AI Discovery Call Review rewrites your call flow and objection responses. All are free, take a few minutes, and end with something specific to change.',
    ],
    faq: [
      {
        q: 'What is sales coaching?',
        a: 'Sales coaching is the continuous process of a manager or coach working with a salesperson on their real pipeline — observing calls, reviewing deals, giving specific feedback, and agreeing one behaviour to change. Unlike training, it is individual, repeated, and tied to live opportunities.',
      },
      {
        q: 'How is sales coaching different from sales training?',
        a: 'Training transfers knowledge to a group; coaching changes behaviour in an individual. Research consistently shows training alone fades quickly without follow-up coaching, which is why the two work best together.',
      },
      {
        q: 'Does sales coaching actually improve results?',
        a: 'The published research points the same way: CSO Insights found formal, consistently applied coaching programmes lifted team quota attainment by roughly 12 percentage points over informal coaching, with comparable gains in win rates. The effect is largest on average performers rather than top sellers.',
      },
      {
        q: 'Is there one right selling style?',
        a: 'No. Consultative, relationship-led, challenger and closer styles all win deals — they just win different deals. What costs you is using your default style in a situation that calls for another, which is exactly what the Selling Style quiz is designed to surface.',
      },
      {
        q: 'Are these sales quizzes free?',
        a: 'Yes. Each quiz on this page is free, takes a few minutes, and gives you a personalized result with no signup required to start.',
      },
    ],
  },
  quizzes: [
    {
      publicToken: 'dz6wrpbm',
      slug: 'sales-pipeline-health-scorecard',
      order: 1,
      alsoIn: ['business-coaching'],
      seo: {
        title: 'Sales Pipeline Health Scorecard — Free Pipeline Check',
        description:
          'Free sales pipeline health check: score coverage, qualification, deal momentum and forecast accuracy out of 48, with a radar chart and your weakest area.',
        overview:
          'Find out whether your pipeline is actually healthy or just full. This 12-question scorecard looks at how your sales team really ran last quarter — not how the process is supposed to work — and scores four areas: Pipeline Coverage, Qualification Discipline, Deal Momentum and Forecast Reliability. You get a total score out of 48, a band from Leaky Pipeline to Predictable Pipeline, and a radar chart that shows the one area most likely holding your numbers back.',
        whoFor:
          'Sales managers and team leads preparing a pipeline review, account executives who want an honest read on their own book, founders who still do most of the selling, RevOps and sales-ops people auditing process, and sales coaches who need a quick baseline before working with a new team.',
        whatYouLearn: [
          'Your pipeline health score out of 48 and which of four bands you fall into',
          'How your coverage, qualification, momentum and forecasting each score on their own',
          'The single weakest area that is most likely costing you revenue',
          'Whether your deal stages move on buyer evidence or on rep optimism',
          'A simple way to run the scorecard across a whole team and compare answers',
        ],
        sampleQuestions: [
          'At the start of last quarter, how much open pipeline did you have compared with quota?',
          'Of your last five lost deals, how many were still being worked after it was clear the buyer had no budget or authority?',
          'How long do open deals usually sit without a dated next step in the CRM?',
          'How close was last quarter’s forecast to the revenue that actually closed?',
          'A prospect goes quiet after receiving your proposal — what happens next?',
        ],
        howItWorks:
          'Answer 12 multiple-choice questions about specific habits from last quarter; each answer scores 1 to 4, three questions per area. The scorecard adds them up, places you in a band, and draws a radar chart so the weakest dimension is obvious. Selling time is scarce — Salesforce’s State of Sales research has found that reps spend around 70% of their week on non-selling work — so the goal is to spend the selling time you do have on deals that can actually close. To use it with a team, have each rep and the manager answer separately, then start your review with the question where answers differ most. It takes about three minutes and is free.',
        faq: [
          {
            q: 'What is a healthy sales pipeline coverage ratio?',
            a: 'A common rule of thumb is three times quota in open, qualified pipeline at the start of a period, though the right ratio depends on your win rate and sales cycle. A team that wins one deal in four needs more coverage than one that wins one in two. The scorecard checks both your coverage and whether you actually track it.',
          },
          {
            q: 'Why is my sales forecast always wrong?',
            a: 'Forecasts usually miss because they are built on rep gut feel, deal stages have vague exit criteria, or stalled deals are never removed. Stage-weighted forecasts based on your own historical conversion rates, plus a weekly deal-by-deal inspection, are far more reliable — the Forecast Reliability questions show which of these you are missing.',
          },
          {
            q: 'How often should a sales team review its pipeline?',
            a: 'Most high-performing teams inspect open deals weekly, focusing on next steps and risks for specific opportunities rather than only the total number. A monthly review is usually too slow to rescue a deal that has gone quiet.',
          },
          {
            q: 'Can I use this scorecard with my whole sales team?',
            a: 'Yes, and that is where it is most useful. Ask each person to answer independently and enter the same team name. A wide spread of answers on one question means the team is effectively running two different processes — a perfect agenda item for your next pipeline meeting.',
          },
          {
            q: 'Is the sales pipeline scorecard free?',
            a: 'Yes. It is free, takes about three minutes, and there is no signup required to start.',
          },
        ],
      },
    },
    {
      publicToken: 'cm4nd9bn',
      slug: 'ai-discovery-call-review',
      order: 2,
      alsoIn: ['business-coaching'],
      seo: {
        title: 'Free Discovery Call Review — AI Sales Call Feedback',
        description:
          'Get a free AI review of your discovery calls: a 1–10 call confidence score, a stage-by-stage breakdown, word-for-word objection responses and a new call flow.',
        overview:
          'Find out where your discovery calls lose good-fit clients — and fix it without sounding pushy. Answer 12 questions about your offer, your numbers and how a typical call really goes, optionally upload a script or transcript, and get a personalized AI Sales Call Review: a Call Confidence score out of 10, a stage-by-stage teardown from opening to follow-up, a rewritten call script with coaching notes, an objection playbook with respectful word-for-word responses, and a follow-up sequence you can use this week.',
        whoFor:
          'Coaches, consultants, agency owners and other service providers who sell through free consults or discovery calls — especially if calls feel awkward, prospects keep saying “I need to think about it”, or plenty of calls are turning into very few clients.',
        whatYouLearn: [
          'Your Call Confidence score (1–10) and the stage where calls most often stall',
          'A stage-by-stage scorecard: opening, discovery, value bridge, price, objections and follow-up',
          'A rewritten call flow with questions and sample lines tailored to your offer',
          'Respectful, word-for-word answers to your most common objections',
          'How to respond when a prospect says they will just figure it out themselves or with AI',
        ],
        sampleQuestions: [
          'What do you sell on these calls, and roughly what does it cost?',
          'Walk through a typical call from the first hello to the goodbye.',
          'Which two or three questions do you ask to understand the prospect’s situation?',
          'When, and how, do you bring up the price?',
          'What do you usually say when someone tells you they need to think about it?',
        ],
        howItWorks:
          'Three short parts — your offer and pipeline, how your calls go, and your follow-up — take about six minutes. You describe your calls in your own words, so the AI reviews what actually happens rather than an ideal script; uploading a call script or transcript makes the review even more specific. For context, benchmark data compiled by Databox found that most companies convert somewhere between 10% and 30% of discovery calls into closed deals, so small changes to how you run the call can move revenue noticeably. The report never recommends high-pressure or fake-scarcity tactics. It is free, needs no signup to start, and can be downloaded as a PDF.',
        faq: [
          {
            q: 'What is a discovery call?',
            a: 'A discovery call is the first real conversation with a potential client, used to understand their situation, decide together whether you are a good fit, and — if you are — explain how you would help and what it costs. For coaches and consultants it is often the main way new clients are won.',
          },
          {
            q: 'What is a good discovery call close rate?',
            a: 'It varies widely by offer, price and lead source, but benchmark surveys of sales teams commonly put discovery-to-close rates in the 10–30% range. Referral and application-based calls usually convert higher than cold or ad-driven ones. Your review looks at your rate in the context of where your calls come from.',
          },
          {
            q: 'How do I handle “I need to think about it” on a sales call?',
            a: 'Treat it as a request for clarity rather than a rejection: kindly ask what specifically they want to think through — budget, timing, fit or confidence that it will work — and answer that. Your report rewrites your current response into a version that keeps the conversation honest and low-pressure.',
          },
          {
            q: 'When should I mention price on a discovery call?',
            a: 'Most coaches do best sharing price after they have understood the prospect’s problem and described the outcome, but before the call ends — so there is time to answer questions live. Leaving price for a follow-up email often stalls the decision.',
          },
          {
            q: 'Is the AI sales call review free?',
            a: 'Yes. It is free, takes about six minutes, and there is no signup required to start.',
          },
        ],
      },
    },
  ],
}
