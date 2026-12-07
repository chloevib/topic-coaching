import type { CategoryFile } from '../schema'

/** niche · 人生教练 */
export const lifeCoaching: CategoryFile = {
  category: {
    slug: 'life-coaching',
    name: 'Life Coaching',
    title: 'Life Coaching Quizzes & Assessments',
    description:
      'Free life-coaching quizzes to clarify your values, habits, and direction — and find the right next step.',
    emoji: '🌱',
    heroCopy: 'Get unstuck. Short, insightful assessments that help you see where you are and where you want to go.',
    order: 1,
    parent: 'life-mindset-relationships',
    intro: [
      'Life coaching helps you close the gap between where you are and where you want to be. Rather than diagnosing problems, it focuses on clarity, direction, and momentum — your values, habits, mindset, and the concrete next step in front of you.',
      'These free life-coaching quizzes are a fast way to start. Each one is a short self-assessment that turns a vague feeling of being stuck into something specific you can name and act on — whether that is a self-sabotage pattern, a procrastination style, a limiting belief, or a confidence gap.',
      'Not sure where to begin? Pick the quiz that matches the feeling you have most often. If you keep starting things but stall, try the self-sabotage or procrastination quiz. If you talk yourself out of opportunities, start with limiting beliefs or the confidence scorecard. Setting a New Year’s resolution? Take the habit science quiz to separate habit myths from what the research shows, then turn your goal into an AI 90-day plan. Each takes about five minutes, is free, and gives you a personalized result with a suggested next step.',
    ],
    faq: [
      {
        q: 'What is life coaching?',
        a: 'Life coaching is a forward-looking, action-oriented process that helps you gain clarity on your goals, values, and habits and make progress toward the life you want. Unlike therapy, it focuses on the present and future rather than diagnosing or treating mental-health conditions.',
      },
      {
        q: 'What can a life-coaching quiz tell me?',
        a: 'A good life-coaching quiz turns a vague sense of being stuck into something specific — such as the pattern that most often derails your goals, your dominant procrastination style, or the beliefs quietly limiting you — along with a practical first step to work on.',
      },
      {
        q: 'Are these life-coaching quizzes free?',
        a: 'Yes. Every quiz on this page is free and takes about five minutes, with a personalized result and no signup required to start.',
      },
      {
        q: 'Is a quiz a substitute for working with a coach?',
        a: 'No. These quizzes are a starting point for self-reflection. They can help you focus, but working with a qualified coach adds accountability, personalized guidance, and support over time.',
      },
    ],
  },
  quizzes: [
    {
      publicToken: 'ssn6kdw6',
      slug: 'self-sabotage-pattern',
      featured: true,
      order: 1,
      alsoIn: ['mindset-coaching'],
      seo: {
        title: 'Self-Sabotage Pattern Quiz — Find What Holds You Back',
        description:
          'A free 5-minute self-sabotage quiz that reveals the pattern quietly working against your goals — and the first step to break it.',
        overview:
          'Self-sabotage is the gap between what you say you want and what you repeatedly do. This free assessment maps your behavior against the most common self-sabotage patterns — procrastination, perfectionism, self-doubt, avoidance, and control — so you can name the one that costs you most and see what to do about it.',
        whoFor:
          'Anyone who keeps setting goals but stalls just before the finish line, feels stuck despite knowing what to do, or notices the same frustrating cycle repeat across work, health, or relationships.',
        whatYouLearn: [
          'Which of the five core self-sabotage patterns is most active for you right now',
          'The hidden payoff that keeps the pattern in place',
          'Where it tends to show up — work, relationships, health, or money',
          'One concrete first step to interrupt the cycle this week',
        ],
        sampleQuestions: [
          'When a goal starts going well, do you often find a reason to slow down or pull back?',
          'How often do you wait until conditions are “perfect” before starting something important?',
          'When you imagine finishing a big goal, what feels riskier — failing, or actually succeeding?',
          'Do you tend to fill your schedule so full that the thing that matters most never gets done?',
        ],
        howItWorks:
          'You answer a short set of statements about how you respond to goals, setbacks, and success. Your answers are scored across five self-sabotage patterns, and your result highlights the dominant one with a plain-language breakdown and a suggested next step. It takes about five minutes, is free, and needs no signup to start.',
        faq: [
          {
            q: 'What is a self-sabotage pattern?',
            a: 'A self-sabotage pattern is a recurring, often unconscious behavior that undermines your own goals — such as procrastinating, over-perfecting, or backing off right when things start to work. The pattern usually protects you from a perceived risk (like failure or judgment), which is why it repeats.',
          },
          {
            q: 'How long does the quiz take?',
            a: 'About five minutes. There are no right or wrong answers — the more honestly you respond, the more accurate your result.',
          },
          {
            q: 'Is the self-sabotage quiz free?',
            a: 'Yes. The quiz and your personalized result are completely free, and you can start without creating an account.',
          },
          {
            q: 'Is this a psychological diagnosis?',
            a: 'No. It is a self-reflection and coaching tool, not a clinical or diagnostic assessment. If self-sabotage is seriously affecting your wellbeing, consider speaking with a licensed professional.',
          },
        ],
      },
    },
    {
      publicToken: '9gcn38sp',
      slug: 'procrastination-type',
      order: 2,
      alsoIn: ['life-organization-coaching', 'exam-coaching'],
      seo: {
        title: 'Procrastination Type Quiz — Why You Put Things Off',
        description:
          'A free 2-minute procrastination quiz revealing your type — Perfectionist, Dreamer, Avoider, or Crisis-Maker — and the first step to break the cycle.',
        overview:
          'Procrastination is rarely about laziness — it is a coping response to a specific trigger like fear, overwhelm, perfectionism, or low interest. This quick quiz identifies your procrastination type, what is really driving it, and a first step that works with your wiring instead of against it.',
        whoFor:
          'Anyone who keeps delaying important tasks, feels guilty about putting things off, or has tried generic "just do it" advice that never sticks.',
        whatYouLearn: [
          'Your dominant procrastination type',
          'The underlying driver — fear, overwhelm, perfectionism, or low interest',
          'Why willpower alone has not fixed it',
          'A first step matched to your type',
        ],
        sampleQuestions: [
          'What usually stops you from starting — it has to be perfect first, you are not sure exactly how, you just do not want to face it, or there is still plenty of time?',
          'You finally get going when the deadline is breathing down your neck, when you feel you can do it flawlessly, when the vision finally feels clear, or when you run out of ways to avoid it?',
          'The story you tell yourself is closest to "if it is not perfect, why bother?", "I will figure out the details later", "I will deal with it when I am ready", or "I work best under pressure"?',
          'Deadlines mostly make you anxious it will not be good enough, realize you never made a real plan, want to hide, or finally spring into action?',
        ],
        howItWorks:
          'You answer six quick questions about how you respond to tasks, stories you tell yourself, and deadlines. Your answers map to four procrastination types — Perfectionist, Dreamer, Avoider, and Crisis-Maker — and your result names your dominant type with the driver behind it and a matched first step. It takes about two minutes, is free, and needs no signup to start.',
        faq: [
          {
            q: 'What causes procrastination?',
            a: 'Procrastination is usually an emotional-regulation problem, not a time-management one. You delay a task to avoid an uncomfortable feeling it triggers — such as fear of failure, boredom, or feeling overwhelmed. Naming that driver is what makes it easier to change.',
          },
          {
            q: 'Does procrastinating mean I am lazy?',
            a: 'No. Laziness means not caring; procrastination usually means you care so much that the task feels threatening. That is why the fix is understanding your specific pattern, not forcing more discipline.',
          },
          {
            q: 'How long does the quiz take, and is it free?',
            a: 'About two minutes, and it is completely free with a personalized result — no signup required to start.',
          },
        ],
      },
    },
    {
      publicToken: '5e6w29n8',
      slug: 'limiting-beliefs',
      order: 3,
      alsoIn: ['mindset-coaching'],
      seo: {
        title: 'Limiting Beliefs Quiz — What Is Really Holding You Back?',
        description:
          'A free 2-minute limiting beliefs scorecard showing how tightly your beliefs grip your choices across self-worth, fear of failure, judgment, and scarcity.',
        overview:
          'The biggest thing standing in your way is often a belief you do not even notice — an assumption about yourself you treat as fact. This 2-minute scorecard reveals how tight a grip limiting beliefs have on your choices and which kind holds you back most.',
        whoFor:
          'Anyone who feels capable but keeps playing small, second-guesses opportunities, or senses an invisible ceiling on what they let themselves attempt.',
        whatYouLearn: [
          'How strong a grip limiting beliefs currently have on you (a higher score means a tighter grip)',
          'Which kind of limiting belief grips you most',
          'Where these beliefs quietly shape your decisions',
          'A starting point for loosening their hold',
        ],
        sampleQuestions: [
          'How true is "I am not really good enough for what I want" — strongly agree, agree, sometimes, or not really?',
          'How true is "I avoid things I might fail at"?',
          'How true is "I hold back because of what people might think"?',
          'How true is "when something good happens, I feel I do not deserve it"?',
        ],
        howItWorks:
          'You rate how true eight short statements feel across four belief types — self-worth, fear of failure, fear of judgment, and scarcity and deserving. Your answers combine into a single grip score out of 80 (a higher score means a tighter grip), and a radar shows which type holds you back most, with a starting point to loosen it. It takes about two minutes, is free, and needs no signup to start.',
        faq: [
          {
            q: 'What is a limiting belief?',
            a: 'A limiting belief is an assumption you hold about yourself, other people, or how the world works that quietly narrows what you attempt — for example, "I am not the kind of person who succeeds at this" or "if I try and fail, it proves something is wrong with me." Because it feels like fact, it usually goes unquestioned.',
          },
          {
            q: 'How is the score calculated?',
            a: 'Your answers are scored into a single grip rating: a higher score means limiting beliefs are shaping more of your choices, and the result highlights which type grips you most.',
          },
          {
            q: 'How long does the quiz take, and is it free?',
            a: 'About two minutes, and it is free with a personalized result — no signup required to start.',
          },
        ],
      },
    },
    {
      publicToken: 'ehr7e6as',
      slug: 'confidence-scorecard',
      order: 4,
      alsoIn: ['mindset-coaching', 'public-speaking-coaching'],
      seo: {
        title: 'Confidence Scorecard — How Confident Are You Really?',
        description:
          'A free 2-minute confidence quiz scoring you across four pillars — self-belief, social confidence, resilience, and self-worth — and which to build next.',
        overview:
          'Confidence is not one thing — it is several. This 2-minute scorecard measures yours across self-belief, social confidence, resilience, and self-worth, then shows where you are already solid and which pillar to build next.',
        whoFor:
          'Anyone who wants a clear read on their confidence — whether they feel shaky in some situations but steady in others, or want to know exactly where to focus to feel more assured.',
        whatYouLearn: [
          'Your confidence across four pillars: self-belief, social confidence, resilience, and self-worth',
          'Your strongest pillar and the one holding you back',
          'Whether your confidence gap is situational or more general',
          'Where to focus first to build a steadier baseline',
        ],
        sampleQuestions: [
          'Facing a hard task, you think "I have got this", "I can probably manage", "I am not sure I can", or "I will fail"?',
          'How often do you second-guess your decisions — rarely, sometimes, often, or constantly?',
          'Speaking up in a group, you feel comfortable, okay, anxious, or usually stay silent?',
          'After criticism or a setback, you bounce back fast, recover in a day or two, dwell on it a while, or spiral?',
        ],
        howItWorks:
          'You answer eight quick questions spread across four pillars — self-belief, social confidence, resilience, and self-worth. Your answers combine into a confidence score out of 80, and a radar breaks it down by pillar so you can see your strongest area and the one to build next. It takes about two minutes, is free, and needs no signup to start.',
        faq: [
          {
            q: 'What does the confidence scorecard measure?',
            a: 'It measures four distinct pillars of confidence — self-belief (trust in your abilities), social confidence (ease around others), resilience (how you recover from setbacks), and self-worth (your baseline sense of value) — because most people are strong in some and shakier in others.',
          },
          {
            q: 'Can confidence actually be built?',
            a: 'Yes. Confidence is largely a set of habits and interpretations rather than a fixed trait, which is why identifying your weakest pillar gives you a concrete place to practice and grow.',
          },
          {
            q: 'How long does the quiz take, and is it free?',
            a: 'About two minutes, and it is free with a personalized breakdown — no signup required to start.',
          },
        ],
      },
    },
    {
      publicToken: '3k53mxxu',
      slug: 'learning-style-vark',
      order: 5,
      alsoIn: ['learning-coaching', 'memory-coaching', 'academic-coaching'],
      seo: {
        title: 'Learning Style Quiz (VARK) — Discover How You Learn Best',
        description:
          'A free 10-question VARK learning style quiz. Find whether you learn best visually, by listening, by reading and writing, or by doing — with study tips.',
        overview:
          'Knowing how you learn best turns study from a slog into something that sticks. Based on the VARK model — Visual, Auditory, Reading/Writing, and Kinesthetic — this quiz reads how you naturally take in new information from everyday situations and returns your dominant learning style plus concrete study tips tailored to how your brain absorbs information.',
        whoFor:
          'Students, self-learners, and anyone picking up a new skill who wants study methods that fit how they actually learn instead of generic advice that never sticks.',
        whatYouLearn: [
          'Your dominant VARK learning style: Visual, Auditory, Reading/Writing, or Kinesthetic',
          'How you most naturally absorb and remember new information',
          'Study and note-taking methods matched to your style',
          'Why some past study habits worked better than others',
        ],
        sampleQuestions: [
          'When you learn something completely new, what helps most — diagrams, listening, reading notes, or trying it hands-on?',
          'You are assembling new furniture: do you study the picture diagrams, ask someone to talk you through it, read the manual, or just start fitting pieces together?',
          'Your ideal way to study for a test is mind maps, rewriting notes, discussing aloud, or practice problems and flashcards?',
          'You truly understand a new concept when you see it illustrated, hear it discussed, read about it in depth, or practice it?',
        ],
        howItWorks:
          'You answer 10 everyday questions about how you prefer to take in and recall information. Your answers are scored across the four VARK channels, and your result names your dominant learning style with study strategies suited to it. It takes about three minutes, is free, and needs no signup to start.',
        faq: [
          {
            q: 'What is the VARK learning style model?',
            a: 'VARK is a framework developed by educator Neil Fleming that groups learning preferences into four channels — Visual, Auditory, Reading/Writing, and Kinesthetic. It describes how you prefer to take in information, and it is a popular starting point for choosing study methods that feel natural to you.',
          },
          {
            q: 'Can I have more than one learning style?',
            a: 'Yes. Many people are multimodal — comfortable across two or more channels. This quiz highlights your strongest preference, but the most effective studying often combines methods, such as pairing diagrams with hands-on practice.',
          },
          {
            q: 'How long does the quiz take, and is it free?',
            a: 'About three minutes for 10 questions, and it is free with a personalized result and study tips — no signup required to start.',
          },
        ],
      },
    },
    {
      publicToken: 'gs9frw8k',
      slug: 'ai-90-day-goal-plan',
      order: 6,
      alsoIn: ['personal-development-coaching', 'life-organization-coaching'],
      seo: {
        title: 'Free AI Goal Setting Plan — Your 90-Day Goal & Habit Plan',
        description:
          'Turn one goal into a realistic 90-day plan. Answer 13 questions and get an AI goal & habit plan with milestones, keystone habits and a weekly check-in.',
        overview:
          'Turn one goal that really matters into a 90-day plan you will actually follow. Answer 13 questions about your goal, your time and energy, and what usually gets in the way, and get a personalized AI Goal & Habit Plan: a Goal Readiness rating from 1 to 10, a breakdown across six areas (clarity, motivation, time, habits, obstacles and accountability), a 3-phase, 12-week roadmap with milestones, two or three keystone habits with if-then plans, and a weekly check-in template.',
        whoFor:
          'Anyone setting a New Year’s resolution, a fresh-start goal or a quarterly goal who has watched past goals fade by week three — and life coaches, wellness coaches and creators who want a structured goal-setting starting point for clients.',
        whatYouLearn: [
          'Your Goal Readiness rating (1–10) and a clear verdict',
          'Where your plan is strong and weak across clarity, motivation, time, habits, obstacles and accountability',
          'Why most goals fade by week three, and the specific safeguard your plan needs',
          'A 3-phase, 12-week roadmap with weekly milestones',
          '2–3 keystone habits with if-then plans, plus a weekly check-in template',
        ],
        sampleQuestions: [
          'What do you want to achieve in the next 90 days, and why does it matter to you now?',
          'How will you know you have succeeded — what does “done” look like?',
          'How much time can you realistically give this goal each week?',
          'What usually gets in the way: time, fading motivation, perfectionism, distractions or other people’s demands?',
          'What kind of accountability works best for you — tracking privately, a friend, a coach, or a group?',
        ],
        howItWorks:
          'Three short parts — your goal, your reality and your support system — take about five minutes. An AI coach reads your answers together, rates how ready your goal is, and builds a 12-week plan around the time, energy and obstacles you described rather than a generic template. The plan leans on what goal research consistently finds works: a study at Dominican University of California found that people who wrote their goals down, committed to action steps and sent weekly progress updates to a friend achieved significantly more than those who only thought about their goals. It is free and needs no signup to start.',
        faq: [
          {
            q: 'Why plan in 90 days instead of a full year?',
            a: 'Ninety days is long enough to make visible progress and short enough to stay urgent. Breaking a big ambition — or a New Year’s resolution — into a 12-week sprint with weekly milestones makes it much easier to keep going and adjust as you learn.',
          },
          {
            q: 'Why do most New Year’s resolutions fail?',
            a: 'Usually not from lack of willpower but from vague goals, plans that ignore real time and energy limits, all-or-nothing thinking, and no accountability. Your plan tackles each of these directly with a clear definition of “done”, realistic weekly time, if-then habits and a check-in routine.',
          },
          {
            q: 'What is a keystone habit?',
            a: 'A small habit that makes other good behaviors easier — for example, a 10-minute planning session every Sunday or a fixed morning block for your goal. Your report suggests two or three keystone habits that fit your schedule and energy.',
          },
          {
            q: 'Can I use this for any kind of goal?',
            a: 'Yes. It works for career, business, health and fitness, money, relationships, learning a skill, creative projects and wellbeing. Pick the one goal that matters most right now for the sharpest plan.',
          },
          {
            q: 'Is the AI goal plan free?',
            a: 'Yes. It is free, takes about five minutes, and there is no signup required to start.',
          },
        ],
      },
    },
    {
      publicToken: 'uwxmf5n3',
      slug: 'habit-science-iq',
      order: 7,
      alsoIn: ['personal-development-coaching', 'health-wellness-coaching'],
      seo: {
        title: 'Habit Science Quiz — Will Your New Year’s Resolutions Stick?',
        description:
          'Is it really 21 days to form a habit? Take this free 14-question habit science quiz and learn what research says makes New Year’s resolutions stick.',
        overview:
          'A free, research-backed quiz on what really makes New Year’s resolutions and new habits stick. In 14 questions you test what you know about resolution statistics, the “fresh start effect”, how long habits actually take to form, what happens when you miss a day, if-then planning, habit stacking and temptation bundling. Every answer comes with instant feedback and the study behind it, and you finish with your Habit Science IQ level plus five evidence-based moves to make your next goal last past January.',
        whoFor:
          'Anyone setting a New Year’s resolution or restarting a goal that slipped — and life coaches, health coaches, wellness educators and productivity creators running a January challenge who want a quick, credible way to replace habit myths with what the research actually shows.',
        whatYouLearn: [
          'Your Habit Science IQ level: Resolution Rookie, Habit Apprentice or Habit Architect',
          'Why the “21 days to form a habit” rule is a myth, and what the studies found instead',
          'Why one missed day does not reset your progress — and the “never miss twice” rule',
          'How if-then plans, habit stacking and temptation bundling make habits easier to keep',
          'Why “start” goals are kept more often than “stop” goals, plus a 5-step plan for your next resolution',
        ],
        sampleQuestions: [
          'Roughly what share of U.S. adults said they planned to make a New Year’s resolution for 2026?',
          'In the best-known study on habit formation, how long did it take, on average, for a new daily behavior to become automatic?',
          'What happened to people’s progress when they skipped a single day of their new habit?',
          'Which of these is an if-then plan — the planning format with the strongest research support?',
          'Are resolutions framed as “start doing X” or “stop doing Y” more likely to be kept after a year?',
        ],
        howItWorks:
          'Three short rounds — resolution reality, how habits really form, and the tools that make them stick — take about four minutes. Each question shows the right answer and the research behind it as soon as you respond, drawing on studies such as Lally and colleagues at UCL (a median of 66 days for a new habit to feel automatic), a 2024 systematic review in Healthcare that found individual habit-formation times ranging from 4 to 335 days, and Wharton’s work on the fresh start effect. Your score maps to one of three levels, each with practical next steps. It is free and needs no signup to start.',
        faq: [
          {
            q: 'Does it really take 21 days to form a habit?',
            a: 'No. The 21-day figure is not supported by habit research. In the best-known study, from University College London, it took a median of 66 days for a new daily behavior to feel automatic, and a 2024 systematic review found individual times ranging from 4 to 335 days depending on the person and the habit. Simple habits form faster; effortful ones like regular exercise can take months.',
          },
          {
            q: 'Why do most New Year’s resolutions fail?',
            a: 'Usually because of strategy, not willpower: goals that are vague, framed as something to stop rather than start, dependent on motivation, or judged a failure after a few weeks. Research points to specific if-then plans, a consistent time and place, enjoyable routines and realistic timelines as the factors that make habits stick.',
          },
          {
            q: 'What is the fresh start effect?',
            a: 'Researchers at Wharton found that people are more likely to pursue goals — visiting the gym or searching for diet tips — after “temporal landmarks” such as a new year, month or week, a birthday or a holiday. It means a slipped resolution can be relaunched on the next Monday or the first of the month instead of waiting a year.',
          },
          {
            q: 'What happens if I miss a day of my new habit?',
            a: 'One missed day does not meaningfully slow habit formation, according to the UCL study. The bigger risk is letting one slip turn into quitting, which is why many coaches recommend a simple “never miss twice” rule.',
          },
          {
            q: 'Is the habit science quiz free?',
            a: 'Yes. It is free, takes about four minutes, gives instant feedback on every question, and there is no signup required to start.',
          },
        ],
      },
    },
  ],
}
