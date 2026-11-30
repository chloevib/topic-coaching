import type { CategoryFile } from '../schema'

/**
 * niche · 内容创作教练
 * 2026-11-26 收录 ai-30-day-content-plan（xaxr2gdj，ai_quiz 13 题）；2026-12-01 收录 ai-course-outline-review（a386p4wy）；现有 3 道自挂题 + alsoIn 交叉题。
 */
export const contentCreatorCoaching: CategoryFile = {
  category: {
    slug: 'content-creator-coaching',
    name: 'Content Creator Coach',
    title: 'Content Creator Coaching Quizzes & Assessments',
    description:
      'Free content creator quizzes and AI tools: find your creator style, get a 30-day content plan and review your online course outline before you build it.',
    emoji: '📱',
    heroCopy: 'Grow as a content creator. Short assessments that show your natural strengths and where to focus next.',
    order: 17,
    parent: 'performance-creativity',
    intro: [
      'Content-creator coaching helps you turn scattered posting into a deliberate craft. Instead of copying whatever is trending, you learn to build on your natural strengths — teaching, entertaining, storytelling, or growth strategy — so your content compounds into an audience that actually sticks.',
      'These free quizzes are a fast way to see yourself clearly. Each one is a short self-assessment that names your creator style, surfaces the blind spot quietly capping your growth, and points to the next skill worth building. That matters because the creator economy is now estimated to include well over 200 million people worldwide (Goldman Sachs Research, 2023), so a clear, differentiated style is what separates channels that grow from those that stall.',
      'Not sure where to start? If you are unsure what makes your content distinctive, take the creator style quiz first. If you know your style but not what to post, the AI 30-day content plan maps your next month. And if you are turning your expertise into an online course, the AI course outline review checks your promise, structure and demand before you record a single video. Each is free and ends with a personalized result and a concrete next step.',
    ],
    faq: [
      {
        q: 'What is content-creator coaching?',
        a: 'Content-creator coaching is a forward-looking process that helps you clarify your creative identity, play to your strengths, and build the habits and systems that grow an audience. It focuses on your style, positioning, and consistency rather than chasing every trend.',
      },
      {
        q: 'What can a content-creator quiz tell me?',
        a: 'A good creator quiz names your dominant style — for example educator, entertainer, storyteller, or strategist — along with the strengths it gives you, the blind spot it hides, and the next skill to develop so your content stands out.',
      },
      {
        q: 'Are these content-creator quizzes free?',
        a: 'Yes. Every quiz on this page is free, takes between two and six minutes, and ends with a personalized result, with no signup required to start.',
      },
      {
        q: 'Is a quiz a substitute for a content strategy?',
        a: 'No. These quizzes are a starting point for self-awareness. Knowing your style makes strategy easier, but consistent publishing, audience feedback, and iteration are what actually grow a channel.',
      },
    ],
  },
  quizzes: [
    {
      publicToken: 'vnfh3666',
      slug: 'content-creator-style',
      featured: true,
      order: 1,
      alsoIn: ['creativity-coaching'],
      seo: {
        title: 'Content Creator Style Quiz — Find Your Creator Archetype',
        description:
          'A free 2-minute quiz revealing your content creator archetype — educator, entertainer, storyteller, or strategist — with strengths and blind spots.',
        overview:
          'Every creator who grows has a signature style. This quick quiz maps how you think about creating across four creator archetypes — the Educator, the Entertainer, the Storyteller, and the Strategist — and returns the one that fits you best, with the strengths it gives you and the blind spot to watch as you scale.',
        whoFor:
          'Creators, coaches, and small businesses building a personal brand who want to know what makes their content distinctive and where to focus to grow an audience with intention.',
        whatYouLearn: [
          'Your dominant creator archetype: Educator, Entertainer, Storyteller, or Strategist',
          'The specific strengths your style gives you',
          'The blind spot that most often caps growth for your type',
          'One concrete way to level up your content next',
        ],
        sampleQuestions: [
          'When you sit down to create, what excites you most — explaining something clearly, making people laugh, telling a story, or cracking what will grow?',
          'Your ideal piece of content is one that teaches a useful skill, is impossible to scroll past, makes people feel connected to you, or converts.',
          'Which metric do you secretly care about most: saves and shares, watch time, comments and DMs, or follower growth?',
          'Long-term, you want your channel known for being the go-to resource, genuinely entertaining, a connected community, or smart growth and a real business.',
        ],
        howItWorks:
          'You answer eight quick questions about what motivates you, how you decide what to make, and the metrics you care about. Your answers are scored across four creator archetypes, and your result highlights your dominant style with its strengths, its blind spot, and a growth tip. It takes about two minutes, is free, and needs no signup to start.',
        faq: [
          {
            q: 'What are the four content creator archetypes?',
            a: 'This quiz uses four creator styles: the Educator (teaches and explains), the Entertainer (hooks and delights), the Storyteller (connects through narrative), and the Strategist (grows and optimizes). Most creators lead with one but borrow from the others.',
          },
          {
            q: 'Can I be more than one type?',
            a: 'Yes. The strongest creators blend styles — for example an educator who adds storytelling, or an entertainer who layers in a clear takeaway. The quiz names your dominant style so you know what to build on first.',
          },
          {
            q: 'How long does the quiz take, and is it free?',
            a: 'About two minutes for eight questions, and it is free with a personalized result — no signup required to start.',
          },
        ],
      },
    },
    {
      publicToken: 'xaxr2gdj',
      slug: 'ai-30-day-content-plan',
      order: 2,
      alsoIn: ['business-coaching'],
      seo: {
        title: 'Free 30-Day Content Plan — AI Content Ideas & Hooks',
        description:
          'Not sure what to post next? Get a free 30-day AI content plan: 4 content pillars, weekly themes, 12 post ideas with hooks and a CTA ladder for your platform.',
        overview:
          'Feeds are fuller and more generic than ever, so posting more is rarely the answer — posting with a clear point of view for a specific audience is. Answer 13 questions about what you do, who you serve, the questions they bring you, your main platform and how much time you really have, and get a personalized 30-Day AI Content Plan: a Content Readiness rating from 1 to 10, four content pillars with a weekly theme, twelve post ideas with ready-to-use hooks, advice on sounding like yourself rather than like everyone else’s AI, and a call-to-action ladder that moves followers toward your offer.',
        whoFor:
          'Coaches, consultants, course creators, freelancers, small-business owners and creators who know they should post consistently but keep stalling on ideas, consistency or turning followers into leads — on LinkedIn, Instagram, TikTok, YouTube, a newsletter or a podcast.',
        whatYouLearn: [
          'Your Content Readiness rating (1–10) and the biggest thing holding your content back',
          'Four content pillars built around your audience’s real questions and your offer',
          'A weekly theme for the next month, sized to the hours you actually have',
          'Twelve post ideas with opening hooks for the platform you chose',
          'A call-to-action ladder that turns attention into email sign-ups, calls or sales',
        ],
        sampleQuestions: [
          'What do you do, and who do you do it for?',
          'What are the top three questions, struggles or myths your audience brings to you?',
          'Which one platform should this plan focus on?',
          'Describe a post that did well for you. Why do you think it worked?',
          'How much time can you give content each week?',
        ],
        howItWorks:
          'Three short parts — your business and audience, your channels and style, and your capacity — take about five minutes. The AI turns your answers into a month-long plan for one platform, matched to the formats you are comfortable creating and any launches or seasonal moments you mention. The more specific you are about your audience, the sharper the ideas. It is free, needs no signup to start, and pairs well with the Content Creator Style quiz and the AI Search Visibility Review on this site.',
        faq: [
          {
            q: 'How do I plan a month of social media content?',
            a: 'Start from three or four content pillars tied to your audience’s recurring questions and your offer, give each week a theme, then fill a simple calendar at a frequency you can sustain. Planning around pillars rather than single posts is what keeps you consistent.',
          },
          {
            q: 'What are content pillars?',
            a: 'Content pillars are the three to five recurring topics your content returns to — for example a how-to pillar, a myth-busting pillar, a behind-the-scenes pillar and a client-story pillar. They make your feed recognizable and make idea generation much faster.',
          },
          {
            q: 'How often should a coach or small business post?',
            a: 'As often as you can sustain with quality. For most solo businesses two to four thoughtful posts a week on one main platform beats daily posting that burns out after a fortnight. The plan is sized to the time you say you have.',
          },
          {
            q: 'How do I stand out when so much content is AI-written?',
            a: 'Use what AI cannot invent: your stories, client examples, opinions and specific numbers. Write the hook and the point of view yourself even if you use tools for editing. The plan includes prompts for each pillar that pull that material out of you.',
          },
          {
            q: 'Is the 30-day AI content plan free?',
            a: 'Yes. It is free, takes about five minutes, and there is no signup required to start.',
          },
        ],
      },
    },
    {
      publicToken: 'a386p4wy',
      slug: 'ai-course-outline-review',
      order: 3,
      alsoIn: ['business-coaching', 'entrepreneur-coaching'],
      seo: {
        title: 'Free AI Course Outline Review — Is Your Course Ready?',
        description:
          'Check whether your online course will sell and get finished before you record it. Free AI review: readiness rating, tighter module outline and validation plan.',
        overview:
          'Most online courses fail before launch day — not because the content is weak, but because the promise is vague, the structure is too long, or nobody checked demand first. Answer 12 questions about your topic, ideal student, outcome, format, module list, price and evidence of demand — and upload a full outline or sales page if you have one — and get a personalized AI Course Outline Review: a Course Readiness rating from 1 to 10, a six-area breakdown (promise, student fit, structure, practice, completion design and demand evidence), a tightened module-by-module outline with outcomes, and a low-risk validation plan before you build.',
        whoFor:
          'Course creators, coaches, trainers, consultants and educators planning a self-paced video course, a live cohort, a hybrid program, an email course or a workshop — whether it is a first course or a relaunch of one that did not sell.',
        whatYouLearn: [
          'Your Course Readiness rating (1–10) and a clear verdict',
          'How your course scores on promise, student fit, structure, practice, completion design and demand evidence',
          'Why students still pay for a course when AI can explain almost anything for free',
          'A tightened, module-by-module outline with an outcome for each module',
          'A low-risk way to validate demand before you record a single video',
        ],
        sampleQuestions: [
          'What is your course about, and what does it promise in one sentence?',
          'By the end, what will students be able to do — not just know?',
          'Paste your module list in the order you plan to teach it.',
          'Which will the course include: exercises, quizzes, worksheets, community, live Q&A or feedback on student work?',
          'What evidence of demand do you have so far — repeat questions, a waitlist, pre-sales?',
        ],
        howItWorks:
          'Three short parts — the course and the student, format and outline, and demand and launch — take about five minutes. The AI checks whether your promise is specific, whether the modules move a student step by step toward a result they can do, and whether the course is built to be finished: completion rates in large open online courses have stayed stubbornly low for years (Reich & Ruipérez-Valiente, “The MOOC Pivot”, Science, 2019), so practice, feedback and accountability matter as much as content. Your report ends with a tighter outline and a validation plan. It is free and needs no signup to start.',
        faq: [
          {
            q: 'How do I know if my online course idea will sell?',
            a: 'Look for evidence before you build: people regularly asking you about the topic, results from teaching it one-to-one or in workshops, a waitlist, or — strongest of all — pre-sales or deposits. Similar courses selling well is a good sign, not proof. The review weighs the evidence you have and suggests the cheapest next test.',
          },
          {
            q: 'How long should an online course be?',
            a: 'As short as it can be while still getting students to the promised result. Many successful courses take two to ten hours to complete; longer courses suffer more drop-off. Cutting modules that do not move a student toward the outcome usually improves both completion and reviews.',
          },
          {
            q: 'How do I structure a course outline?',
            a: 'Start from the outcome — what students will be able to do at the end — then work backward into three to eight modules, each with its own small result and a practice task. Put the quickest meaningful win early so students build momentum. The review returns a module-by-module version of your outline with outcomes.',
          },
          {
            q: 'Why do students not finish online courses?',
            a: 'Common reasons are a course that is longer than it needs to be, little or no practice, no feedback, and nothing that keeps students accountable. Live elements, assignments with feedback and short modules tend to raise completion more than adding more video.',
          },
          {
            q: 'Is the AI course outline review free?',
            a: 'Yes. It is free, takes about five minutes, and there is no signup required to start.',
          },
        ],
      },
    },
  ],
}
