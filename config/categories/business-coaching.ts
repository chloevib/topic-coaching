import type { CategoryFile } from '../schema'

/**
 * niche · 商业教练（领导力测评已拆到 leadership-coaching）
 * 2026-11-24 收录：ai-offer-review（4ptsnhwt）、ai-search-visibility-review（46vugnry）。
 * 引用：Ahrefs「AI Overviews Reduce Clicks by 58%」https://ahrefs.com/blog/ai-overviews-reduce-clicks-update/
 * 2026-11-26 收录：lead-magnet-scorecard（qfkt3kwm）、ai-signature-program-blueprint（zxndt49a）。
 *   引用：ICF 2025 Global Coaching Study（表单内引述 122,974 名教练、US$5.34B）。
 * 2026-12-15 收录：ai-pricing-review（mttz3y74）。
 *   引用：Upwork Future Workforce Index 2026 https://www.upwork.com/research/research-future-workforce-index-2026
 * 2026-12-29 收录：ai-marketing-plan-review（f4uu3eze）。
 *   引用：LocaliQ 2027 Small Business Marketing Trends Report https://localiq.com/blog/small-business-marketing-trends-report-2027/
 */
export const businessCoaching: CategoryFile = {
  category: {
    slug: 'business-coaching',
    name: 'Business Coaching',
    title: 'Business & Growth Coaching Quizzes',
    description: 'Free business coaching quizzes and AI reviews: growth readiness, niche, offer, pricing, lead magnet and homepage reviews for coaches and small businesses.',
    emoji: '📈',
    heroCopy: 'Pinpoint what is holding your business back with quick, focused diagnostics.',
    order: 2,
    parent: 'career-business-leadership',
    intro: [
      'Business coaching helps founders and small-business owners work on the business, not just in it — diagnosing what is actually holding growth back and deciding where to focus limited time and money. Rather than generic advice, it starts from an honest read of your current fundamentals: your offer, your market, your systems, and your finances.',
      'These free business-coaching quizzes are a quick way to get that diagnosis. Each turns a fuzzy worry — "are we ready to grow?", "why does everything depend on me?", "who exactly is my client?" — into something specific, from your growth readiness and founder archetype to your selling style and ideal-client clarity.',
      'Not sure where to start? If you are weighing whether to scale, begin with the growth readiness scorecard. If you are still shaping your coaching or service practice, try the coaching niche assessment or the AI Offer Review; if you are setting next year’s rates, run the AI Pricing Review; and if you are planning your 2027 marketing, get a readiness score from the AI Marketing Plan Review. If clients struggle to find you as more searches end inside ChatGPT or Google’s AI Overviews, run the AI Search Visibility Review; if visitors arrive but do not book, the AI Coaching Website Review checks your homepage; and if your freebie grows your list but not your sales, try the AI Lead Magnet Review. Each is free, takes a few minutes, and ends with a personalized result and a clear next step.',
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
    {
      publicToken: 'qfkt3kwm',
      slug: 'lead-magnet-scorecard',
      order: 19,
      alsoIn: ['sales-coaching', 'content-creator-coaching'],
      seo: {
        title: 'Lead Magnet Scorecard — How Strong Is Your Lead Magnet?',
        description:
          'Score your lead magnet in 60 seconds: format, opt-in rate, follow-up, lead data and shareability — plus the one fix that grows your email list fastest.',
        overview:
          'A lead magnet only earns its place if strangers want it, sign up for it and then take a next step. This 60-second scorecard asks five questions — what your lead magnet is, roughly what share of visitors sign up, what happens straight after, how much you know about a lead before you talk to them and how often people share it — and returns a score plus the single change most likely to grow your email list fastest.',
        whoFor:
          'Coaches, consultants, course creators and small-business owners who already offer a PDF, checklist, webinar, email course or quiz — or are about to create their first one — and want a fast, honest read on whether it is pulling its weight.',
        whatYouLearn: [
          'How your current lead magnet format compares with higher-converting alternatives',
          'Whether your opt-in rate suggests a problem with the offer or with the traffic',
          'Whether new subscribers get a next step or simply a download',
          'How much qualifying information you capture before a sales conversation',
          'The one change likely to grow your list fastest',
        ],
        sampleQuestions: [
          'What is your main lead magnet today?',
          'Roughly what share of people who see it sign up?',
          'What happens right after someone signs up?',
          'How much do you know about a new lead before you talk to them?',
          'How often do people share your lead magnet with others?',
        ],
        howItWorks:
          'Five multiple-choice questions take about a minute. Each answer is scored from zero to three, so the total runs from 0 to 15, and the result explains which answer cost you the most points and what to change first. If you want deeper, line-by-line feedback afterwards, try the AI Offer Review or the 30-Day AI Content Plan on this site. It is free and needs no signup to start.',
        faq: [
          {
            q: 'What is a lead magnet?',
            a: 'A lead magnet is something useful you offer in exchange for an email address — a checklist, guide, mini-course, webinar, template or quiz. Its job is to attract the right people and start a relationship that can lead to a sale.',
          },
          {
            q: 'What is a good lead magnet conversion rate?',
            a: 'It varies widely by traffic source and audience, but a dedicated landing page converting in the low double digits is generally considered healthy, while low single digits usually means the promise, the format or the audience match needs work. If you do not know your rate, measuring it is the first fix.',
          },
          {
            q: 'Do quizzes work better than PDFs as lead magnets?',
            a: 'Often, because a quiz gives each person a personalized result, collects useful information about their goals and readiness, and is more likely to be shared. A PDF can still work well if it solves a narrow, urgent problem. The scorecard weighs both.',
          },
          {
            q: 'What should happen after someone downloads my lead magnet?',
            a: 'They should get an immediate, relevant next step — ideally tailored to what they told you — rather than the same generic email sequence as everyone else. Segmenting by interest or answer is one of the quickest ways to lift sales from an existing list.',
          },
          {
            q: 'Is the lead magnet scorecard free?',
            a: 'Yes. It is free, takes about a minute, and there is no signup required to start.',
          },
        ],
      },
    },
    {
      publicToken: 'zxndt49a',
      slug: 'ai-signature-program-blueprint',
      order: 20,
      alsoIn: ['entrepreneur-coaching'],
      seo: {
        title: 'Signature Coaching Program Builder — Free AI Blueprint',
        description:
          'Turn how you already help clients into a named, premium signature program. Free AI blueprint: framework, format, pricing position and program name ideas.',
        overview:
          'Selling hourly sessions makes it hard for clients to see what they are buying and hard for you to raise prices. Answer 13 questions about who you help, the transformation they get, the steps you already take clients through, how you sell today and what you would like to charge, and get a personalized AI Program Blueprint: a Program Readiness rating from 1 to 10, your method turned into a named step-by-step framework, a recommended format, length, inclusions and price positioning, advice on making a paid program worth it when AI advice is free, and three program name ideas with a one-line promise to test.',
        whoFor:
          'Coaches, consultants and experts moving from one-off or hourly sessions to a packaged one-to-one, group or hybrid program — from newer coaches with a handful of clients to experienced practitioners preparing a price rise or a group launch.',
        whatYouLearn: [
          'Your Program Readiness rating (1–10) and what would raise it',
          'Your existing method turned into a named, step-by-step framework',
          'Whether one-to-one, small group, hybrid or self-paced fits your goals and capacity',
          'What to include beyond calls, and where your price should sit',
          'Three program name ideas and a one-line promise you can test with prospects',
        ],
        sampleQuestions: [
          'Who do you help? Describe your ideal client in a sentence or two.',
          'Where are clients when they start, and where are they when you have finished working together?',
          'Walk through the steps you usually take a client through, in order.',
          'How do you sell your services today?',
          'What would you like to charge for your signature program?',
        ],
        howItWorks:
          'Three short parts — who you help, how you work, and pricing and capacity — take about six minutes. The AI looks for the method already hidden in how you describe your work, names and sequences it, and sizes the format to the hours you can give delivery. The market context is a growing one: the ICF 2025 Global Coaching Study counted a record 122,974 coach practitioners worldwide and about US$5.34 billion in coaching revenue, which makes clear packaging one of the simplest ways to stand out. It never invents testimonials or income claims. It is free and needs no signup to start.',
        faq: [
          {
            q: 'What is a signature coaching program?',
            a: 'A signature program is a named, packaged offer that takes a specific client from a defined starting point to a defined result through a repeatable sequence of steps, over a set timeframe and at a set price — instead of open-ended sessions sold by the hour.',
          },
          {
            q: 'How do I create a signature coaching program?',
            a: 'Write down the transformation, list the steps you already take clients through, group them into three to seven named stages, choose a delivery format that fits your capacity, add the support that makes the result more likely, and test a name and a one-line promise with real prospects. The blueprint walks through each step with your answers.',
          },
          {
            q: 'How should I price a coaching program?',
            a: 'Price against the value of the outcome and your proof rather than your hourly rate, and check it against your capacity: the number of clients you can serve well times the price has to meet your income goal. The report suggests a positioning band based on your experience, proof and format.',
          },
          {
            q: 'Should my program be one-to-one or group?',
            a: 'One-to-one suits complex, high-stakes or highly personal outcomes and smaller client numbers; group suits a well-tested process and gives clients peer support at a lower price. A hybrid of group sessions plus a few one-to-one calls is a common middle path.',
          },
          {
            q: 'Is the AI program blueprint free?',
            a: 'Yes. It is free, takes about six minutes, and there is no signup required to start.',
          },
        ],
      },
    },
    {
      publicToken: 'sv24sk2z',
      slug: 'ai-lead-magnet-review',
      order: 21,
      alsoIn: ['sales-coaching', 'content-creator-coaching'],
      seo: {
        title: 'Free AI Lead Magnet Review — Is Your Freebie Converting?',
        description:
          'Find out why your freebie is not growing your list or sales. Free AI lead magnet review: strength rating, new title, 3 better concepts and a 5-email sequence.',
        overview:
          'A lead magnet that gets downloads but never turns into calls or sales is quietly costing you clients. Answer 12 questions about what you sell, the freebie you offer, how you promote it and what happens after someone signs up — and upload the lead magnet itself if you want a deeper read — and get a personalized AI Lead Magnet Review: a Lead Magnet Strength rating from 1 to 10, a six-area breakdown (promise, audience fit, quick win, bridge to your offer, promotion and follow-up), a rewritten title, three alternative lead magnet concepts and a five-email welcome sequence outline that leads to your paid offer.',
        whoFor:
          'Coaches, consultants, course creators and small business owners who already offer a free guide, checklist, quiz or webinar — or are about to create one — and want it to bring in buyers rather than freebie-seekers.',
        whatYouLearn: [
          'Your Lead Magnet Strength rating (1–10) and a plain-language verdict',
          'Where your freebie is weakest across promise, audience fit, quick win, offer bridge, promotion and follow-up',
          'Why generic “10 tips” PDFs struggle now that AI tools answer basic questions instantly',
          'A sharper title plus three alternative lead magnet concepts to test',
          'A five-email welcome sequence outline that moves new subscribers toward your offer',
        ],
        sampleQuestions: [
          'Which paid offer should your lead magnet lead people toward?',
          'What specific problem does your freebie solve, and what can someone do right after using it?',
          'Roughly what share of landing-page visitors sign up?',
          'What happens after someone signs up — a single download, or a sequence that invites them to buy or book?',
        ],
        howItWorks:
          'Three short parts — your business and audience, the lead magnet itself, and promotion and follow-up — take about five minutes. The AI reads your answers (and your uploaded file, if you add one) against what makes opt-in offers convert today: one specific problem, a fast win, and a natural next step to what you sell. Your report scores six areas, explains the biggest leak and gives you rewritten copy to test this week. It is free and needs no signup to start. If you only want a quick check, the one-minute lead magnet scorecard on this page is a faster first step.',
        faq: [
          {
            q: 'What makes a good lead magnet?',
            a: 'A good lead magnet solves one specific, urgent problem for one clearly defined audience, delivers a quick win in minutes rather than hours, and leads naturally to the paid offer you want people to buy next. Long, general ebooks usually underperform short, specific tools such as checklists, templates, quizzes and assessments.',
          },
          {
            q: 'Why is my lead magnet not converting into sales?',
            a: 'The most common reasons are a promise that is too broad, a freebie that attracts people who will never buy, and no follow-up after the download. Many lead magnets also solve a different problem from the one the paid offer solves, so there is no bridge between the two. The review shows which of these applies to yours.',
          },
          {
            q: 'How is this different from the lead magnet scorecard?',
            a: 'The scorecard is a one-minute, five-question health check that gives you a score and one fix. The AI review takes about five minutes, reads your actual title, offer and follow-up (and your file if you upload it), and returns a rewritten title, three new concepts and a welcome-sequence outline.',
          },
          {
            q: 'What should happen after someone downloads my freebie?',
            a: 'At minimum, a short welcome sequence that delivers the resource, gives one more useful idea, shares proof, and invites the right people to the next step — a call, a low-priced product or your main offer. Sending a download and then nothing is the most common way list growth fails to turn into revenue.',
          },
          {
            q: 'Is the AI lead magnet review free?',
            a: 'Yes. It is free, takes about five minutes, and there is no signup required to start.',
          },
        ],
      },
    },
    {
      publicToken: 'cwfrbj27',
      slug: 'ai-coaching-website-review',
      order: 22,
      alsoIn: ['entrepreneur-coaching'],
      seo: {
        title: 'AI Coaching Website Review — Is Your Homepage Converting?',
        description:
          'Find out why visitors leave your coaching website without booking. Free AI homepage review with a conversion rating and a rewritten headline and CTA.',
        overview:
          'Most coaching websites lose visitors in the first few seconds, before anyone reads the About page. Answer 13 questions about who you help, your main offer, the exact headline and button on your homepage, your traffic and your results — and upload a screenshot for a visual read — and get a personalized AI Homepage Review: a Homepage Conversion rating from 1 to 10, a six-area breakdown (five-second clarity, audience, offer and call to action, proof, trust and conversion path), the doubts stopping visitors from booking, and a rewritten headline, subheadline and call to action you can test this week.',
        whoFor:
          'Life, health, business, career, relationship and money coaches — plus consultants and the web designers who build their sites — whose homepage gets visitors but too few discovery calls, or mostly poor-fit inquiries.',
        whatYouLearn: [
          'Your Homepage Conversion rating (1–10) and a clear verdict',
          'Whether a stranger can tell who you help and how within five seconds',
          'Where your homepage is weakest across clarity, audience, offer and CTA, proof, trust and conversion path',
          'The specific doubts stopping visitors from booking, and how to answer them on the page',
          'A rewritten headline, subheadline and call to action, plus how to stand out in AI search tools',
        ],
        sampleQuestions: [
          'Paste your homepage headline and subheadline exactly as they appear.',
          'What does your main button say, and where does it lead?',
          'Which of these does your homepage include — testimonials, offer details, a free resource, a booking calendar?',
          'What best describes your results right now: few visitors, visitors but no inquiries, or poor-fit leads?',
        ],
        howItWorks:
          'Three short parts — your practice, your homepage and your traffic and results — take about five minutes. The AI compares what a visitor sees first with who you say you serve, checks whether the page answers the questions a prospect has before booking, and pinpoints where the path from landing to booking breaks. The stakes are rising: the ICF 2025 Global Coaching Study counted a record 122,974 coach practitioners worldwide, up about 15% since 2023, so a homepage has only seconds to show visitors they are in the right place. It is free and needs no signup to start.',
        faq: [
          {
            q: 'What should a coaching website homepage include?',
            a: 'A headline that names who you help and the result they get, a clear primary call to action (usually booking a call or taking a free assessment), a short description of your offer, real client proof, a photo and brief story that build trust, and answers to the two or three objections prospects raise most. Everything else is optional.',
          },
          {
            q: 'Why does my coaching website get visitors but no bookings?',
            a: 'Usually because the homepage is vague about who it is for, asks for a big commitment too early, or does not show proof. Visitors who cannot tell within a few seconds that they are in the right place leave. The review scores each of these so you know which to fix first.',
          },
          {
            q: 'How can coaches show up in AI search like ChatGPT?',
            a: 'AI assistants tend to recommend businesses that describe a specific audience and outcome clearly and consistently across their website, profiles and directories, and that have visible reviews and expert content. A homepage that states plainly who you help, where and how makes you easier to cite.',
          },
          {
            q: 'Do I need to upload a screenshot?',
            a: 'No. The review works from your answers alone, but a desktop or mobile screenshot of the top of your homepage lets the AI comment on layout, visual hierarchy and how the page looks on a phone.',
          },
          {
            q: 'Is the AI homepage review free?',
            a: 'Yes. It is free, takes about five minutes, and there is no signup required to start.',
          },
        ],
      },
    },
    {
      publicToken: 'mttz3y74',
      slug: 'ai-pricing-review',
      order: 23,
      alsoIn: ['entrepreneur-coaching', 'sales-coaching'],
      seo: {
        title: 'Free AI Pricing Review — Are Your Coaching Rates Ready for 2027?',
        description:
          'Undercharging? Free AI pricing review for coaches and freelancers: a 1–10 pricing score, AI-risk check, objection scripts and a 2027 rate-raise plan.',
        overview:
          'Most coaches and freelancers set a price once and then avoid touching it, even as their results, demand and the market change around them. Answer 16 questions about what you sell, how you charge, how full your calendar is, the objections you hear and how much of your work AI could replace — optionally upload your pricing page or a recent proposal — and get a personalized AI Pricing Review: a Pricing Health Score from 1 to 10 with a clear verdict, six pricing factors rated Strong, Needs work or Missing, an honest read of your “I could just do this with AI” risk, word-for-word answers to your toughest objections, and a prioritized plan to raise your rates for 2027 without losing your best clients.',
        whoFor:
          'Coaches, consultants, freelancers, agency owners and course or group-program creators planning next year’s prices — especially if you have not raised rates in a year or more, your calendar is filling up, or prospects keep comparing you with cheaper options or AI tools. Business coaches can also use it to diagnose pricing problems with their own clients.',
        whatYouLearn: [
          'Your Pricing Health Score (1–10) and whether you are underpriced, roughly right or ready for a premium tier',
          'How you rate on value clarity, proof, pricing model fit, demand signal, price confidence and raise readiness',
          'How exposed your offer is to AI substitution, and how to reposition around outcomes, judgment and accountability',
          'Natural, word-for-word responses to objections like “it’s too expensive” or “I can find someone cheaper”',
          'A suggested increase for new clients, a rate-increase email for existing clients, and a 14-day checklist before January',
        ],
        sampleQuestions: [
          'In one sentence, what do you sell, who is it for, and what result do they get?',
          'When did you last raise your prices?',
          'How full is your calendar right now — under half booked, or fully booked with a waitlist?',
          'How confident do you feel saying your price out loud on a sales call?',
          'How much of your deliverable could a client realistically produce with today’s AI tools?',
        ],
        howItWorks:
          'Three short parts — your offer and current pricing, your value and sales signals, and your AI exposure and 2027 goals — take about six to eight minutes. The AI weighs simple demand signals (how booked you are, how often proposals close and how long since your last raise) against how clearly you communicate value, then explains where your offer sits in a market that is splitting in two: Upwork’s Future Workforce Index 2026 found that freelancers doing AI-related work on its marketplace earned about 34% more per hour, while lower-complexity AI execution is becoming less lucrative as it scales. Any price it suggests is reasoned from your own numbers, never from invented market rates, and it makes no income promises. It is free, needs no signup to start, and the report can be downloaded as a PDF.',
        faq: [
          {
            q: 'How do I know if I’m undercharging as a coach or freelancer?',
            a: 'Common signs are a full or nearly full calendar, a high close rate on proposals, clients who rarely push back on price, and no rate increase in a year or more. If several of these are true, demand is likely ahead of your price. The review checks these signals against your answers and gives a clear verdict.',
          },
          {
            q: 'How much should I raise my rates for 2027?',
            a: 'There is no universal number — it depends on your current price, how booked you are, your proof and your income goal. A common approach is to raise prices for new clients first and give existing clients notice. The review suggests a range reasoned from your own figures and shows the simple math against your goal.',
          },
          {
            q: 'How do I tell existing clients I’m raising my prices?',
            a: 'Give clear notice (often 30–60 days), explain the change briefly in terms of the value and results you deliver, and consider grandfathering loyal clients for a period. Keep it short and confident rather than apologetic. The review includes a ready-to-use rate-increase email you can adapt.',
          },
          {
            q: 'Will AI make my services cheaper?',
            a: 'For work a client could produce with a prompt, prices are under pressure. For work built on judgment, accountability, customization and results, expertise is increasingly a premium. The review estimates how exposed your offer is and suggests concrete ways to move it toward the side of the market clients still pay well for.',
          },
          {
            q: 'Is the AI pricing review free?',
            a: 'Yes. It is free, takes about six to eight minutes, and there is no signup required to start. Uploading a pricing page or proposal is optional.',
          },
        ],
      },
    },
    {
      publicToken: '38hnc37z',
      slug: 'lead-gen-quiz-type-finder',
      order: 24,
      alsoIn: ['sales-coaching', 'content-creator-coaching'],
      seo: {
        title: 'Which Lead Generation Quiz Should You Launch? Quiz Funnel Finder',
        description:
          'Answer 5 questions about how you sell and get the lead-gen quiz format that fits your funnel: personality quiz, scorecard, product finder or level test.',
        overview:
          'Quizzes are one of the highest-converting lead magnets, but only when the format matches how a business sells. ConvertFlow\'s September 2026 benchmark of 1,063 quiz campaigns found quiz landing pages capturing leads from about 11% of visitors on average, well above a typical static opt-in form. This free 60-second quiz asks five questions — what you sell, where new leads stall, what should happen after the quiz, how long people will spend and what result you want to hand them — and recommends one of four quiz-funnel formats: a shareable personality quiz, a lead-qualifying scorecard, a product recommendation quiz or a placement test, with ready-made templates to launch it.',
        whoFor:
          'Coaches, consultants, course creators, tutors, e-commerce and membership businesses who want to add a quiz to their funnel but are not sure which type to build — or who already have a quiz that collects emails without turning them into calls, sales or enrolments.',
        whatYouLearn: [
          'Which of four quiz-funnel formats fits your business model and sales process',
          'Why a personality quiz grows reach, a scorecard books calls, a recommendation quiz sells and a level test enrols',
          'Where to place the email gate and what the result page should do next',
          'How long your quiz should be for the result you want to deliver',
          'Ready-made templates to launch the recommended format the same day',
        ],
        sampleQuestions: [
          'What do you mainly sell — coaching, courses, products or content?',
          'Where does a new lead usually get stuck?',
          'What should happen right after someone finishes your quiz?',
          'How much time can you reasonably ask people to spend on it?',
          'Would you rather hand people a type, a score, a shortlist or a level?',
        ],
        howItWorks:
          'Five multiple-choice questions take under a minute. Each answer points toward one of four formats — the Share Magnet, the Lead Qualifier, the Matchmaker or the Placement Test — and the format with the most votes becomes your recommendation, with templates you can adapt. Benchmark above: ConvertFlow lead generation quiz funnel benchmark, September 2026. If you already run a lead magnet, pair this with the Lead Magnet Scorecard or the AI Lead Magnet Review on this site. Free, no signup required to start.',
        faq: [
          {
            q: 'What is a lead generation quiz?',
            a: 'A lead generation quiz is an interactive quiz that gives each person a personalized result in exchange for their email or a next step, such as booking a call. Because people answer questions about their goals and situation, it also tells you who the lead is before you ever speak to them.',
          },
          {
            q: 'What type of quiz converts best for lead generation?',
            a: 'It depends on what you sell. Personality quizzes tend to get shared the most, scorecards work best for service businesses that sell through discovery calls, product recommendation quizzes suit stores with many options, and level or placement tests suit education and training. The best converter is the format that matches your next step.',
          },
          {
            q: 'What is a good quiz conversion rate?',
            a: 'Benchmarks depend on how the rate is measured. ConvertFlow\'s 2026 data put quiz landing pages at roughly 11% of all visitors becoming leads, while quiz platforms that measure only people who start the quiz commonly report around 40%. Track both numbers so you know whether to fix your traffic or your quiz.',
          },
          {
            q: 'How many questions should a lead generation quiz have?',
            a: 'Most lead-gen quizzes work best at about 5 to 12 questions. Keep fun, shareable quizzes short; scorecards and placement tests can be longer if the result is detailed enough to be worth the time.',
          },
          {
            q: 'Is the quiz funnel finder free?',
            a: 'Yes. It is free, takes under a minute, and needs no signup to start.',
          },
        ],
      },
    },
    {
      publicToken: 'f4uu3eze',
      slug: 'ai-marketing-plan-review',
      order: 25,
      alsoIn: ['entrepreneur-coaching', 'content-creator-coaching'],
      seo: {
        title: 'AI Marketing Plan Review: Is Your 2027 Plan Ready?',
        description:
          'Free AI marketing plan review for small businesses: a 1–10 readiness score, what to keep, cut and test, and your priority moves for the first 90 days of 2027.',
        overview:
          'More small businesses are about to spend more on marketing: 53% plan to raise their budgets in 2027 and only 7% plan to cut them, according to a LocaliQ survey of 389 small business owners and marketers. A bigger budget does not fix a vague plan. This free AI marketing plan review looks at your goal, budget, channels, message, follow-up and tracking, then gives you a readiness score from 1 to 10, rates six plan essentials and sets out what to do first.',
        whoFor:
          'Small business owners, coaches, consultants and lean marketing teams planning 2027, whether the plan is a finished document or still a list of ideas. Agencies and marketing consultants can also use it to see a prospect\'s goals, budget and gaps before a first call.',
        whatYouLearn: [
          'Your plan readiness score from 1 to 10, with the biggest gap between your goal and your plan',
          'How six essentials rate: goal clarity, customer and message, channel focus, lead follow-up, measurement and capacity',
          'Which channels to keep or pause, and one small test with a clear pass/fail rule',
          'Whether your use of AI is helping you stand out or making you sound like everyone else',
          'Three to five priority moves for the first 90 days, plus a rewritten positioning statement and goal',
        ],
        sampleQuestions: [
          'If marketing could fix only one thing for your business in 2027, what should it be?',
          'What number would make 2027 a success, and where is that number today?',
          'Which channel brought in your best customers in 2026, and how do you know?',
          'What happens when a good lead comes in but is not ready to buy yet?',
          'How well can you connect your marketing spend to actual sales?',
        ],
        howItWorks:
          'Sixteen questions in three parts take about six to eight minutes: your goal and resources, your customer and channels, then tracking, AI use and your first move. You can also upload a draft plan, budget or campaign brief; remove anything confidential first. An AI strategist then writes a six-part review based on your answers, not generic tips. Treat it as a second opinion rather than a promise of results. Budget figures: LocaliQ 2027 Small Business Marketing Trends Report (surveyed September 28 to October 12, 2026).',
        faq: [
          {
            q: 'What should a small business marketing plan include?',
            a: 'At minimum: one measurable goal with a starting number, a clear description of your best customer and why they choose you, the few channels you can run well, a monthly budget, a follow-up process for leads, and a way to track which activities produce sales. Add an owner and a date to each action.',
          },
          {
            q: 'How much should a small business spend on marketing in 2027?',
            a: 'There is no single right number. In LocaliQ\'s 2027 report, nearly 60% of businesses with fewer than 10 employees had a marketing budget under $1,000 a month. Start from your goal and what a new customer is worth to you, then fund the one or two channels you can run consistently.',
          },
          {
            q: 'Do I need a finished marketing plan to use this review?',
            a: 'No. Rough answers are fine, and uploading a document is optional. If your plan is still in your head, the review points out what is missing and what to decide first.',
          },
          {
            q: 'Can AI review my marketing plan accurately?',
            a: 'AI is useful for spotting gaps, such as too many channels for the budget or a goal with no baseline. It works only from what you tell it and cannot verify your market or predict revenue, so check its suggestions against your own numbers before you spend.',
          },
          {
            q: 'What should I do after the review?',
            a: 'Start with the first priority move, then review your two or three key numbers every month. If the review flags a specific gap, go deeper with the AI Offer Review, AI Pricing Review or AI Lead Magnet Review on this page.',
          },
        ],
      },
    },
  ],
}
