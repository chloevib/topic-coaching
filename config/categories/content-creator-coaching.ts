import type { CategoryFile } from '../schema'

/**
 * niche · 内容创作教练
 * 2026-11-26 收录 ai-30-day-content-plan（xaxr2gdj，ai_quiz 13 题）；现有 2 道自挂题 + alsoIn 交叉题。
 */
export const contentCreatorCoaching: CategoryFile = {
  category: {
    slug: 'content-creator-coaching',
    name: 'Content Creator Coach',
    title: 'Content Creator Coaching Quizzes & Assessments',
    description:
      'Free content-creator quizzes to find your creator style, sharpen your strengths, and grow your audience with intention.',
    emoji: '📱',
    heroCopy: 'Grow as a content creator. Short assessments that show your natural strengths and where to focus next.',
    order: 17,
    parent: 'performance-creativity',
    intro: [
      'Content-creator coaching helps you turn scattered posting into a deliberate craft. Instead of copying whatever is trending, you learn to build on your natural strengths — teaching, entertaining, storytelling, or growth strategy — so your content compounds into an audience that actually sticks.',
      'These free quizzes are a fast way to see yourself clearly. Each one is a short self-assessment that names your creator style, surfaces the blind spot quietly capping your growth, and points to the next skill worth building. That matters because the creator economy is now estimated to include well over 200 million people worldwide (Goldman Sachs Research, 2023), so a clear, differentiated style is what separates channels that grow from those that stall.',
      'Not sure where to start? If you are unsure what makes your content distinctive, take the creator style quiz first. Each assessment takes about two minutes, is free, and gives you a personalized result with a concrete next step.',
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
        a: 'Yes. Every quiz on this page is free and takes about two minutes, with a personalized result and no signup required to start.',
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
  ],
}
