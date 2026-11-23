import type { CategoryFile } from '../schema'

/**
 * niche · 商业教练（领导力测评已拆到 leadership-coaching）
 * 2026-11-24 收录：ai-offer-review（4ptsnhwt）、ai-search-visibility-review（46vugnry）。
 * 引用：Ahrefs「AI Overviews Reduce Clicks by 58%」https://ahrefs.com/blog/ai-overviews-reduce-clicks-update/
 */
export const businessCoaching: CategoryFile = {
  category: {
    slug: 'business-coaching',
    name: 'Business Coaching',
    title: 'Business & Growth Coaching Quizzes',
    description: 'Assess your growth blockers, founder profile, and business readiness with free business-coaching quizzes.',
    emoji: '📈',
    heroCopy: 'Pinpoint what is holding your business back with quick, focused diagnostics.',
    order: 2,
    parent: 'career-business-leadership',
    intro: [
      'Business coaching helps founders and small-business owners work on the business, not just in it — diagnosing what is actually holding growth back and deciding where to focus limited time and money. Rather than generic advice, it starts from an honest read of your current fundamentals: your offer, your market, your systems, and your finances.',
      'These free business-coaching quizzes are a quick way to get that diagnosis. Each turns a fuzzy worry — "are we ready to grow?", "why does everything depend on me?", "who exactly is my client?" — into something specific, from your growth readiness and founder archetype to your selling style and ideal-client clarity.',
      'Not sure where to start? If you are weighing whether to scale, begin with the growth readiness scorecard. If you are still shaping your coaching or service practice, try the coaching niche assessment or the AI Offer Review. If clients struggle to find you as more searches end inside ChatGPT or Google’s AI Overviews, run the AI Search Visibility Review. Each is free, takes a few minutes, and ends with a personalized result and a clear next step.',
    ],
    faq: [
      {
        q: 'What does a business coach do?',
        a: 'A business coach helps you step back from daily operations to see the bigger picture — clarifying your goals, spotting the constraint holding growth back, and building a focused plan. The emphasis is on accountability and better decisions, not doing the work for you.',
      },
      {
        q: 'What can a business-coaching quiz tell me?',
        a: 'A good business quiz gives you a fast, structured diagnosis — such as which of your fundamentals would crack first under growth, your natural founder strengths and blind spots, or how clearly you have defined your ideal client — with a concrete area to work on next.',
      },
      {
        q: 'Are these business-coaching quizzes free?',
        a: 'Yes. Every quiz on this page is free, takes just a few minutes, and gives you a personalized result with no signup required to start.',
      },
      {
        q: 'Is a quiz a substitute for working with a business coach?',
        a: 'No. These quizzes are a starting point for focus and self-reflection. A qualified business coach adds ongoing accountability, tailored strategy, and an outside perspective over time.',
      },
    ],
  },
  quizzes: [
    {
      publicToken: '6asmj28d',
      slug: 'business-scale-readiness',
      order: 10,
      alsoIn: ['entrepreneur-coaching'],
      seo: {
        title: 'Business Scale Readiness Scorecard — Are You Ready to Grow?',
        description:
          'A free 12-question scorecard grading your business on Offer & Market Fit, Marketing, Systems, and Finance — so you know what to fix before you scale.',
        overview:
          'Pouring fuel on a business that is not ready just makes the cracks bigger. This 12-question scorecard grades you across four pillars — Offer & Market Fit, Marketing, Systems, and Finance — and shows exactly where to focus before you scale.',
        whoFor:
          'Founders and small-business owners deciding whether to hit the gas — especially anyone tempted to scale marketing or headcount before the foundations can hold the weight.',
        whatYouLearn: [
          'Your overall growth readiness score',
          'How you rate across Offer & Market Fit, Marketing, Systems, and Finance',
          'The weakest pillar that would crack first under growth',
          'Where to focus before you invest in scaling',
        ],
        sampleQuestions: [
          'How clearly defined is your ideal customer — from no definition to a validated, data-backed profile you actively use?',
          'If your sales doubled next month, could you deliver — or would the business break?',
          'How dependent is the business on you personally, from "nothing happens without me" to "it runs without my daily involvement"?',
          'Do you know your customer acquisition cost (CAC) and lifetime value (LTV), and do you use them to make decisions?',
        ],
        howItWorks:
          'You answer 12 quick questions across four pillars of a scalable business — Offer & Market Fit, Marketing & Lead Generation, Systems & Operations, and Finance & Metrics. Each answer scores from 0 to 10, and your results map to an overall readiness level plus a radar chart that highlights your strongest and weakest pillar. It takes about three to four minutes, is free, and needs no signup to start.',
        faq: [
          {
            q: 'What does it mean for a business to be ready to scale?',
            a: 'Being ready to scale means your fundamentals can absorb more volume without breaking — a proven offer, a repeatable way to get customers, systems that do not depend entirely on you, and healthy finances. Scaling before that amplifies problems instead of profit.',
          },
          {
            q: 'Which part of my business should I fix first?',
            a: 'Usually the weakest of the four pillars. The scorecard identifies it for you so you invest where it matters most rather than spreading effort thin.',
          },
          {
            q: 'How long does the scorecard take, and is it free?',
            a: 'About three to four minutes for the 12 questions, and it is free with a personalized breakdown — no signup required to start.',
          },
        ],
      },
    },
    {
      publicToken: 'au8agrwa',
      slug: 'founder-archetype',
      featured: true,
      order: 11,
      alsoIn: ['entrepreneur-coaching'],
      seo: {
        title: 'Founder Archetype Quiz — Which Founder Type Are You?',
        description:
          'A free 10-question quiz that reveals your founder archetype — Visionary, Builder, Connector, or Strategist — plus your strengths and biggest blind spot.',
        overview:
          'Every founder builds differently. Are you the Visionary, the Builder, the Connector, or the Strategist? This 10-question quiz reveals your founder archetype — your natural strengths and the one move that unlocks your next stage of growth.',
        whoFor:
          'Founders and aspiring founders who want to understand their natural strengths, delegate the rest, and know what to focus on next.',
        whatYouLearn: [
          'Your founder archetype: Visionary, Builder, Connector, or Strategist',
          'The strengths you lead with',
          'The blind spots to cover or hire around',
          'The one move that unlocks your next stage of growth',
        ],
        sampleQuestions: [
          'What energizes you most — dreaming up the next big idea, shipping the product, building relationships, or finding the smartest path in the data?',
          'Your team would say you most need help with following through on details, stepping back from the weeds, staying focused, or moving without over-analyzing.',
          'You measure success mostly by impact and vision, what you have shipped, the strength of your network, or clean and efficient growth.',
          'Your biggest business risk is chasing too many ideas, doing everything yourself, spreading too thin, or overthinking and under-acting.',
        ],
        howItWorks:
          'You answer 10 quick questions about what energizes you, your strengths, how you handle setbacks, and where your risks lie. Your answers are scored across four founder archetypes — Visionary, Builder, Connector, and Strategist — and your result names your dominant type with its superpower, its blind spot, and the next move to make. It takes about three minutes, is free, and needs no signup to start.',
        faq: [
          {
            q: 'What is a founder archetype?',
            a: 'A founder archetype describes the natural way you build — where your instincts, energy, and strengths pull you. Knowing yours helps you lean into what you do best and deliberately cover or delegate the parts that drain you.',
          },
          {
            q: 'Does my archetype limit what I can build?',
            a: 'No. It describes your default strengths, not a ceiling. The value is in using it to build a complementary team and focus your own energy where it pays off most.',
          },
          {
            q: 'How long does the quiz take, and is it free?',
            a: 'About three minutes for the 10 questions, and it is free with a personalized result — no signup required to start.',
          },
        ],
      },
    },
    {
      publicToken: 'x594wcnf',
      slug: 'selling-style',
      order: 12,
      alsoIn: ['sales-coaching', 'negotiation-coaching'],
      seo: {
        title: 'Selling Style Quiz — Find Your Natural Sales Approach',
        description:
          'A free 2-minute quiz that reveals your selling style — Relationship Builder, Consultant, Challenger, or Closer — plus your strengths and blind spot.',
        overview:
          'The best sellers do not copy a script — they play to their natural style. This quick quiz reveals your selling style, the strengths it gives you, the blind spot to watch, and how to level up without pretending to be someone you are not.',
        whoFor:
          'Founders, coaches, and salespeople who dislike "salesy" tactics and want to sell in a way that feels authentic and actually converts.',
        whatYouLearn: [
          'Your natural selling style',
          'The strengths it gives you with prospects',
          'Your biggest blind spot in the sales conversation',
          'How to level up while staying true to your style',
        ],
        sampleQuestions: [
          'Your strength in a sales conversation is building rapport, understanding the real problem, reframing how they see it, or creating momentum to decide.',
          'A prospect is hesitating — do you nurture the relationship, dig into what is holding them back, challenge the assumption, or create urgency and ask for the close?',
          'Your risk as a seller is being too soft to close, over-analyzing and under-asking, pushing too hard, or rushing the relationship.',
          'Your natural opening move is to connect personally first, ask diagnostic questions, share a surprising insight, or get them excited fast.',
        ],
        howItWorks:
          'You answer 6 quick questions about how you build rapport, handle hesitation, and win deals. Your answers are scored across four selling styles — Relationship Builder, Consultant, Challenger, and Closer — and your result highlights your dominant style with its strengths, its blind spot, and how to level up. It takes about two minutes, is free, and needs no signup to start.',
        faq: [
          {
            q: 'What is a selling style?',
            a: 'Your selling style is the way you naturally build trust and move a conversation toward a decision — for example, through relationships, expertise, curiosity, or momentum. The strongest sellers amplify their style rather than imitating someone else’s.',
          },
          {
            q: 'Do I have to be an extrovert to sell well?',
            a: 'No. Every style can sell effectively; they just do it differently. Quieter, more consultative styles often build deeper trust. The key is knowing yours and playing to it.',
          },
          {
            q: 'How long does the quiz take, and is it free?',
            a: 'About two minutes, and it is free with a personalized result — no signup required to start.',
          },
        ],
      },
    },
    {
      publicToken: 'vctf3j4u',
      slug: 'coaching-niche',
      order: 13,
      seo: {
        title: 'Coaching Niche Quiz — Find Your Profitable Specialty',
        description:
          'A free quiz that helps new and stuck coaches find a profitable coaching niche that fits their strengths, story, and the clients they are best placed to serve.',
        overview:
          'Trying to coach "everyone" is the fastest way to reach no one. This quiz helps you find the coaching niche where your strengths, experience, and the market overlap — so your message gets sharper, referrals get easier, and you can charge what your work is worth.',
        whoFor:
          'New coaches choosing a direction and established coaches who feel too generic, blend into a crowded market, or struggle to explain in one sentence who they help and how.',
        whatYouLearn: [
          'The coaching niche that best fits your strengths and background',
          'Why a clear niche makes marketing and referrals far easier',
          'The kinds of clients you are naturally positioned to serve',
          'A first step to test and validate your niche',
        ],
        sampleQuestions: [
          'What kinds of problems do you most enjoy helping people solve?',
          'Which past experience gives you the most credibility with clients?',
          'Who do you find it easiest to have coaching conversations with?',
          'What results are you most confident you can help someone achieve?',
        ],
        howItWorks:
          'You answer a short set of questions about your strengths, experience, and the problems you most enjoy helping people solve. Your answers point to a niche direction with a plain-language explanation and a suggested next step. It takes about three minutes, is free, and needs no signup to start.',
        faq: [
          {
            q: 'Why does a coaching niche matter?',
            a: 'A defined niche makes your marketing specific and memorable, positions you as the obvious choice for a certain client, and typically supports higher fees than generalist coaching. It also makes referrals easier because people can describe exactly who you help.',
          },
          {
            q: 'Will choosing a niche limit my income?',
            a: 'Usually the opposite. Specializing tends to raise perceived expertise and pricing power, and you can still serve adjacent needs. A niche is a focus for your marketing, not a cage for your whole practice.',
          },
          {
            q: 'How long does the quiz take, and is it free?',
            a: 'About three minutes, and it is free with a personalized result — no signup required to start.',
          },
        ],
      },
    },
    {
      publicToken: 'd6pqmtwg',
      slug: 'coaching-business-bottleneck',
      featured: true,
      order: 15,
      seo: {
        title: 'Coaching Business Bottleneck Quiz — Free Diagnostic',
        description:
          'A free 8-question quiz for coaches pinpointing the #1 bottleneck capping your growth — visibility, conversion, offer, or delivery — and how to break it.',
        overview:
          'Most coaching businesses are held back by one constraint, not a dozen. This 8-question quiz diagnoses whether your biggest bottleneck is visibility (not enough people know you exist), conversion (interest that rarely books), offer (underpricing and price resistance), or delivery (maxed out on your own hours) — so you can fix the thing that actually moves the needle.',
        whoFor:
          'Coaches and solo service providers who feel stuck and want to know the single constraint to work on next instead of guessing.',
        whatYouLearn: [
          'Your primary growth bottleneck: visibility, conversion, offer, or delivery',
          'Why your current effort may be aimed at the wrong constraint',
          'The pattern showing up across your leads, calendar, and pricing',
          'A focused direction to break through it',
        ],
        sampleQuestions: [
          'When you picture your coaching business right now, what frustrates you most?',
          'How do new clients usually find you today?',
          'If a dream client asked “why should I work with YOU?”, you would…',
          'Be honest about your pricing — what best describes it?',
        ],
        howItWorks:
          'You answer eight quick questions about how clients find you, what your week looks like, and how your pricing feels. Your answers map to four common bottlenecks — visibility, conversion, offer, and delivery — and your result names the one capping your growth with a direction to fix it. It takes about two minutes, is free, and needs no signup to start.',
        faq: [
          {
            q: 'What is a business bottleneck?',
            a: 'A bottleneck is the single constraint limiting your growth — the point where more effort stops producing more results. Fixing it unlocks the most progress, which is why identifying the right one matters more than simply working harder everywhere.',
          },
          {
            q: 'What is the most common bottleneck for coaches?',
            a: 'It varies by stage. Visibility and conversion tend to dominate early on, while more established coaches more often hit offer (pricing) and delivery (capacity) limits. This quiz identifies yours specifically rather than assuming.',
          },
          {
            q: 'How long does the quiz take, and is it free?',
            a: 'About two minutes for the eight questions, and it is free with a personalized result — no signup required to start.',
          },
        ],
      },
    },
    {
      publicToken: '3a72dw98',
      slug: 'coaching-skills-quiz',
      order: 16,
      seo: {
        title: 'Coaching Skills Quiz — How Effective a Coach Are You?',
        description:
          'A free 10-question coaching skills quiz for managers and team leads. Test your grasp of the GROW model, powerful questions, and active listening.',
        overview:
          'Great coaching is a learnable skill, not a personality trait. This 10-question quiz tests how well you apply the fundamentals that managers rely on — asking open, probing questions, listening more than you talk, using the GROW model, and knowing when to coach versus direct — then scores your coaching effectiveness and shows where to grow.',
        whoFor:
          'Managers, team leads, and anyone who develops people and wants an honest, structured read on their coaching skills.',
        whatYouLearn: [
          'Your overall coaching effectiveness score',
          'How well you apply the GROW model in real conversations',
          'The difference between coaching and directing or disciplining',
          'Where your questioning and listening habits help or hurt',
        ],
        sampleQuestions: [
          'In the widely used GROW coaching model, what do the letters stand for?',
          'What kind of questions work best when you are coaching someone?',
          'During a coaching conversation, how should a great coach balance talking and listening?',
          'An employee comes to you stuck on a problem — what is the most coaching-oriented first move?',
        ],
        howItWorks:
          'You answer 10 multiple-choice and true/false questions about real coaching situations — questioning, listening, the GROW framework, and when to coach versus discipline. Each correct answer adds to your score, and your result shows your coaching effectiveness with an explanation for every question. It takes about five minutes, is free, and needs no signup to start.',
        faq: [
          {
            q: 'What is the GROW coaching model?',
            a: 'GROW is a widely used four-step framework — Goal, Reality, Options, and Will (the way forward) — that gives almost any coaching conversation a simple, repeatable structure, from setting the aim to committing to a next step.',
          },
          {
            q: 'What is the difference between coaching and managing?',
            a: 'Coaching helps a person figure out what to change through questions and reflection, while directing or disciplining tells them what to change. Effective managers use both, but treating them as the same thing is one of the most common management mistakes.',
          },
          {
            q: 'How long does the quiz take, and is it free?',
            a: 'About five minutes for the 10 questions, and it is free with a score and per-question explanations — no signup required to start.',
          },
        ],
      },
    },
    {
      publicToken: '4ptsnhwt',
      slug: 'ai-offer-review',
      order: 17,
      alsoIn: ['entrepreneur-coaching', 'sales-coaching'],
      seo: {
        title: 'Free Offer Review — AI Feedback on Your Coaching Offer',
        description:
          'How irresistible is your offer? Get a free AI offer review: a 1–10 strength score, a skeptical buyer’s read, an offer stack rebuild and objection answers.',
        overview:
          'Most offers do not struggle because of traffic — they struggle because buyers cannot instantly see who it is for, what they will get and why it is worth the price. Answer 17 questions about your coaching program, consulting package or course, optionally upload your sales page, and get a personalized AI Offer Review: an Offer Strength score out of 10, a first-person read of what a skeptical buyer thinks while reading your offer, a value-equation breakdown, an offer stack rebuild with a risk-reversal idea, a head-to-head comparison with the alternative your buyers really consider, and a rewritten headline you can test this week.',
        whoFor:
          'Coaches, consultants, course and membership creators, freelancers and agency owners who are getting interest but not enough buyers, preparing a launch, planning a price rise, or turning one-to-one work into a group or digital offer.',
        whatYouLearn: [
          'Your Offer Strength score (1–10) and how it compares with your own clarity rating',
          'The three moments a skeptical buyer is most likely to lose interest',
          'How your dream outcome, likelihood of success, time to result and effort read to a buyer',
          'Which offer components to keep, add or cut, plus a stronger guarantee idea',
          'How to position against AI tools, free content or a cheaper competitor',
        ],
        sampleQuestions: [
          'Who exactly is your offer for? Describe your ideal client in a sentence or two.',
          'What painful problem does that client have before they work with you?',
          'What specific result do clients get by the end, and over what timeframe?',
          'How confident are you that a stranger would understand your offer in ten seconds?',
          'What is the main alternative your buyers consider instead of you?',
        ],
        howItWorks:
          'Three short parts — who the offer is for, the offer itself, and your proof and positioning — take about five minutes. The AI reads your answers (and your sales page, if you upload one) as a skeptical buyer would, then scores the offer using the classic value equation of dream outcome, likelihood of success, time to result and effort. Because more buyers now ask “why not just use ChatGPT or a free YouTube course?”, the report includes a section on how your offer compares with that alternative. It never invents testimonials or revenue promises. It is free, needs no signup to start, and can be downloaded as a PDF.',
        faq: [
          {
            q: 'What makes a coaching offer irresistible?',
            a: 'An irresistible offer names a specific person, a painful problem and a concrete result with a timeframe, then makes that result feel likely, fast and low-effort — backed by proof and a fair guarantee. Most offers are vague on at least one of these, which is exactly what the review pinpoints.',
          },
          {
            q: 'How do I know if my offer is the problem, not my marketing?',
            a: 'A useful signal is lots of interest but few buyers: people click, book calls or ask questions, then do not buy. That usually means the offer — its clarity, perceived value or proof — is not landing. If almost nobody sees it at all, marketing is the bigger issue.',
          },
          {
            q: 'How do I compete with free AI tools and free content?',
            a: 'Free information is abundant; what people pay for is a specific result, accountability, personalization and proof that it works for someone like them. The review compares your offer with the alternative your buyers name and suggests positioning lines that make that difference obvious.',
          },
          {
            q: 'Should I raise my prices?',
            a: 'Raising prices usually works best once your outcome, proof and risk-reversal are strong enough that the value clearly exceeds the price. If you are selling steadily and want to raise prices, the review flags which parts of the offer to strengthen first.',
          },
          {
            q: 'Is the AI offer review free?',
            a: 'Yes. It is free, takes about five minutes, and there is no signup required to start.',
          },
        ],
      },
    },
    {
      publicToken: '46vugnry',
      slug: 'ai-search-visibility-review',
      order: 18,
      alsoIn: ['content-creator-coaching'],
      seo: {
        title: 'AI Search Visibility Check — Will ChatGPT Recommend You?',
        description:
          'Will ChatGPT, Gemini or Google AI Overviews recommend your business? Get a free AI visibility score, a six-part scorecard and a prioritized fix list.',
        overview:
          'More buyers now ask ChatGPT, Gemini, Perplexity or Google’s AI Overviews who to hire before they ever click a website. This free AI Search Visibility Review asks 17 questions about your business, the exact question your ideal client types, your website and where else you show up online, and returns an AI Visibility Score from 1 to 10, a six-part scorecard (entity clarity, answer-ready content, proof, off-site mentions, consistency and measurement), an answer-first FAQ you can publish this week, and a prioritized action plan sized to the hours you actually have.',
        whoFor:
          'Coaches, consultants, course creators, agencies and local service businesses that rely on being found online — especially if search traffic has dipped, competitors show up in AI answers and you do not, or you have never checked what AI assistants say about your niche.',
        whatYouLearn: [
          'Your AI Visibility Score (1–10) and the answers that drive it most',
          'A six-part scorecard showing where you are strong, need work or are missing',
          'What the zero-click shift means for your main client source',
          'A ready-to-publish, answer-first FAQ for the question your clients actually ask',
          'Three to five prioritized fixes, including a rewritten homepage positioning line',
        ],
        sampleQuestions: [
          'What do you sell, and who is it for?',
          'Type the exact question an ideal client might ask ChatGPT or Google right before hiring someone like you.',
          'Have you ever asked an AI assistant to recommend someone in your niche — and did you show up?',
          'Which of these does your website already have: an FAQ, detailed service pages, case studies, original research?',
          'How consistent are your business name, description and main offer across your website and profiles?',
        ],
        howItWorks:
          'Three short parts — your business and buyers, your digital footprint, and your results and goals — take about six minutes; you can optionally upload a screenshot of your homepage or an AI answer. The AI then reviews your answers the way a generative engine optimization (GEO) consultant would. The stakes are real: Ahrefs research comparing hundreds of thousands of keywords found that the top-ranking page gets roughly 58% fewer clicks when Google shows an AI Overview, so being cited inside the answer increasingly matters as much as ranking below it. The review never promises guaranteed placement or recommends buying links or reviews. It is free and needs no signup to start.',
        faq: [
          {
            q: 'What is AI search visibility (GEO)?',
            a: 'AI search visibility — often called generative engine optimization (GEO) or answer engine optimization (AEO) — is how likely AI assistants such as ChatGPT, Gemini, Perplexity and Google’s AI Overviews are to mention or recommend your business when someone asks a relevant question.',
          },
          {
            q: 'How do I get my business recommended by ChatGPT?',
            a: 'There is no switch to flip, but the same signals come up again and again: a website that states plainly who you help, what you do and where; answer-first content for real client questions; consistent descriptions across profiles; and independent mentions such as reviews, directories, podcasts and press. The review scores each of these for your business.',
          },
          {
            q: 'Do AI Overviews reduce website traffic?',
            a: 'Studies point that way. Ahrefs found click-through rates for the top-ranking result fall by roughly 58% when an AI Overview is shown, and other industry studies report similar drops. Businesses that rely on informational search traffic are the most exposed; referral-led businesses less so.',
          },
          {
            q: 'Is GEO different from SEO?',
            a: 'They overlap heavily — clear pages, useful content and a trustworthy reputation help both. GEO puts extra weight on being easy for a machine to summarize and on what the rest of the web says about you, because AI answers are assembled from many sources rather than a single ranked page.',
          },
          {
            q: 'Is the AI search visibility review free?',
            a: 'Yes. It is free, takes about six minutes, and there is no signup required to start.',
          },
        ],
      },
    },
  ],
}
