import type { CategoryFile } from '../schema'

/**
 * niche · 幸福教练
 * 2026-12-29 收录：social-connection-iq-quiz（8sffyswk）。
 *   引用：WHO https://www.who.int/news/item/30-06-2025-social-connection-linked-to-improved-heath-and-reduced-risk-of-early-death
 *   引用：NORC https://www.norc.org/research/library/70-percent-us-adults-meet-at-least-one-criterion-social-disconnection.html
 */
export const happinessCoaching: CategoryFile = {
  category: {
    slug: 'happiness-coaching',
    name: 'Happiness Coach',
    title: 'Happiness Quizzes & Assessments',
    description:
      'Free happiness and loneliness quizzes grounded in research — what really raises wellbeing and what helps people connect. Every answer explained.',
    emoji: '😊',
    heroCopy:
      'Most of what we believe about happiness turns out to be wrong. Start by testing what the research actually found.',
    order: 18,
    parent: 'life-mindset-relationships',
    intro: [
      'Happiness coaching applies positive psychology to ordinary life: identifying the habits, relationships and conditions that reliably raise wellbeing, and letting go of the ones that only promise to. The field has a large evidence base, and much of it contradicts intuition — we systematically overestimate how much circumstances matter and underestimate how much attention, relationships and small repeated habits do.',
      'The longest-running evidence points somewhere unglamorous. The Harvard Study of Adult Development has followed participants for more than eight decades, and the strongest predictor of who stayed happy and healthy into old age was not income, fame or social class but the quality of close relationships (source: Harvard Study of Adult Development, https://www.adultdevelopmentstudy.org/).',
      'Everyday habits show the same pattern. The World Happiness Report found that how often people share meals with others is associated with life satisfaction about as strongly as income or employment, and that countries with more shared meals report more social support and less loneliness — while in the United States roughly one in four people now report eating every meal alone (source: World Happiness Report 2025, https://www.worldhappiness.report/ed/2025/sharing-meals-with-others-how-sharing-meals-supports-happiness-and-social-connections/).',
      'Start with the Happiness IQ quiz to test what really raises wellbeing, or take the loneliness and social connection quiz to see what the evidence says about feeling connected. Both are free, take about three to five minutes, and explain the research behind every answer. They are educational rather than clinical: neither is a diagnostic or mental-health assessment.',
    ],
    faq: [
      {
        q: 'What does a happiness coach actually do?',
        a: 'A happiness coach works on the levers the evidence supports — close relationships, sleep, movement, attention, gratitude, and how you spend time and money — and helps you build them into a normal week. It is skills and habit work for people who are functioning, not treatment for depression or anxiety, which is a job for a qualified clinician.',
      },
      {
        q: 'Can happiness really be increased, or is it fixed?',
        a: 'Partly fixed, meaningfully changeable. Temperament sets a baseline and people largely drift back toward it after big life events — the pattern known as hedonic adaptation — but habits, relationships and recurring daily conditions still move average wellbeing. That is why fixing a long commute or a chronic sleep debt tends to pay out more than a one-off windfall.',
      },
      {
        q: 'Does money make people happier?',
        a: 'Yes, with strong diminishing returns. Higher income is associated with higher average wellbeing on roughly a logarithmic scale, so a given raise matters enormously at low incomes and much less at high ones. Spending on experiences and on other people holds up better than spending on possessions.',
      },
      {
        q: 'Are these happiness quizzes free, and are they a mental-health test?',
        a: 'They are free, take about three to five minutes, and require no signup to start. They are educational quizzes about wellbeing research, not screening or diagnostic tools. If low mood is persistent, talking to a qualified professional is a reasonable and effective step.',
      },
    ],
  },
  quizzes: [
    {
      publicToken: 'c25q7f9e',
      slug: 'happiness-iq-quiz',
      order: 1,
      seo: {
        title: 'Happiness IQ Quiz — Test What Really Makes People Happier',
        description:
          'A free 10-question happiness quiz on what positive psychology actually found about money, relationships, gratitude and comparison. Every answer explained.',
        overview:
          'Most of what we believe about happiness turns out to be wrong. This free 10-question quiz tests your knowledge of what decades of positive-psychology research actually found — about money, relationships, gratitude, attention, social comparison and the surprising things that do and do not move wellbeing. Every question is followed by a short explanation, so you learn the evidence as you go, and you get your Happiness IQ score out of 100 in about three minutes.',
        whoFor:
          'Coaches, therapists and HR professionals who want to check their assumptions, plus anyone curious about which wellbeing advice actually survives contact with the research.',
        whatYouLearn: [
          'Your Happiness IQ level from Happiness Myth-Believer to Happiness Researcher',
          'What the Harvard Study of Adult Development found predicts a happy old age',
          'What hedonic adaptation is, and why raises and new cities stop feeling good',
          'How income and wellbeing are really related — and where the returns fall off',
          'Why mind-wandering predicts lower mood even on pleasant topics',
          'The difference between eudaimonic and hedonic wellbeing, and why a full life needs both',
        ],
        sampleQuestions: [
          'In the Harvard Study of Adult Development, which factor best predicted who stayed happy and healthy into old age?',
          'Hedonic adaptation describes which well-documented pattern?',
          'How does the relationship between income and wellbeing generally behave?',
          'Research on attention and mood found that people report being less happy when what happens?',
          'Which everyday factor is most consistently linked to lower reported life satisfaction?',
        ],
        howItWorks:
          'Ten questions — multiple-choice and true/false — cover relationships, adaptation, spending, income, gratitude, attention, commuting, social comparison, meaning versus pleasure, and reliable mood lifters. Each is worth 10 points toward a Happiness IQ out of 100, and every question reveals an explanation of the underlying research, so the quiz doubles as a short lesson. Scores map to three levels: Happiness Myth-Believer, Well-Informed and Happiness Researcher. Free, about three minutes, no signup to start.',
        faq: [
          {
            q: 'Does this quiz measure how happy I am?',
            a: 'No. It measures how well you understand happiness research — the findings on relationships, adaptation, income, attention and habits. It is a knowledge quiz, not a wellbeing scale or a mental-health screening tool.',
          },
          {
            q: 'What is a good Happiness IQ score?',
            a: 'Out of 100: under 50 is Happiness Myth-Believer, 50–80 Well-Informed, and 80 or above Happiness Researcher. Most people lose points on the counterintuitive findings — hedonic adaptation, diminishing returns on income, and mind-wandering.',
          },
          {
            q: 'What are the most reliable ways to feel happier?',
            a: 'The research keeps pointing at unglamorous things: close relationships and regular contact with people you like, protected sleep, regular physical activity, specific rather than generic gratitude, and spending time and money on experiences and other people rather than possessions.',
          },
          {
            q: 'Is this mental-health advice?',
            a: 'No. The quiz is educational and for general interest. If you are dealing with persistent low mood, a qualified professional is the right place to start.',
          },
        ],
      },
    },
    {
      publicToken: '8sffyswk',
      slug: 'social-connection-iq-quiz',
      order: 2,
      alsoIn: ['relationship-coaching'],
      seo: {
        title: 'Loneliness Quiz: Test Your Social Connection IQ',
        description:
          'A free 15-question loneliness quiz on who feels lonely, why social connection matters for health and what really helps. Every answer explained and sourced.',
        overview:
          'Loneliness is common, and much of what people assume about it is wrong. The World Health Organization estimates that about 1 in 6 people worldwide is affected, and a 2026 NORC survey of 1,009 U.S. adults classed 36% as lonely, rising to 48% among 18- to 29-year-olds. This free quiz tests what you know in three rounds — the big picture, why it matters and what actually helps — and explains the research behind every answer. It measures knowledge about loneliness, not how lonely you are.',
        whoFor:
          'Anyone curious about loneliness and human connection, plus coaches, teachers, community groups, charities and volunteer programs looking for an awareness quiz that starts a good conversation.',
        whatYouLearn: [
          'The difference between loneliness and social isolation, and why you can have one without the other',
          'Which age groups and countries report the most loneliness',
          'How social connection is linked to physical health, mental health and school results',
          'Why reaching out to an old friend usually lands better than you expect',
          'Five small ways to help someone feel less alone, starting today',
        ],
        sampleQuestions: [
          'About how many people worldwide does the WHO say are affected by loneliness?',
          'If someone sees people every day but feels that nobody really knows them, is that loneliness or social isolation?',
          'True or false: loneliness is mainly a problem of wealthy countries.',
          'Do people overestimate or underestimate how much an old friend will appreciate hearing from them?',
          'What happened when researchers asked commuters to talk to a stranger on the train?',
        ],
        howItWorks:
          'Fifteen questions in three short rounds take about five minutes. Each correct answer earns one point, and you see the explanation and its source as you go, from the WHO Commission on Social Connection to peer-reviewed psychology studies. Your total places you at one of three levels: Curious Newcomer, Community Builder or Connection Champion. Survey figures above: WHO Commission on Social Connection (June 2025) and NORC AmeriSpeak survey (April 2026). Educational only; not a mental-health assessment.',
        faq: [
          {
            q: 'Does this quiz tell me if I am lonely?',
            a: 'No. It tests what you know about loneliness research rather than measuring your own feelings. Researchers use short validated questionnaires, such as the UCLA three-item scale, to measure loneliness. If loneliness feels heavy or lasting, talk to someone you trust, a health professional or a local support line.',
          },
          {
            q: 'What is the difference between loneliness and social isolation?',
            a: 'Loneliness is the painful feeling of a gap between the connections you want and the ones you have. Social isolation is an objective lack of social contact. Someone with a full calendar can be lonely, and someone who lives alone may not be.',
          },
          {
            q: 'Which age group is the loneliest?',
            a: 'Young people tend to report the most loneliness. The WHO found that 17–21% of 13- to 29-year-olds feel lonely, with the highest rates among teenagers. In a 2026 NORC survey of U.S. adults, 48% of those aged 18 to 29 were lonely, compared with 24% of those 60 and older.',
          },
          {
            q: 'What actually helps with loneliness?',
            a: 'Small, repeated contact is a good place to start. The WHO suggests reaching out to a friend in need, putting your phone away during conversations, greeting a neighbor, joining a local group or volunteering. Studies also find that people tend to underestimate how much others appreciate being contacted.',
          },
          {
            q: 'Is the social connection quiz free?',
            a: 'Yes. It is free, takes about five minutes, and needs no signup to start. For a related topic, try the Happiness IQ Quiz on this page or the Attachment Style Quiz in Relationship Coaching.',
          },
        ],
      },
    },
  ],
}
