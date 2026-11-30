import type { CategoryFile } from '../schema'

/**
 * niche · 语言教练
 * 已上线（非 draft）。现有 5 道测评，均含完整 GEO 内容：
 *   - english-vocabulary-quiz  常见错词/语法陷阱
 *   - language-learning-style-quiz  学习风格分型
 *   - english-level-test  CEFR A1–C2 分级（featured，并 alsoIn exam/academic）
 *   - ielts-readiness-scorecard  IELTS 四项技能+应试策略备考度（2026-11-03 收录，alsoIn exam）
 *   - which-english-course-quiz  英语课程类型匹配（2026-12-01 收录 s8mfg7h6，alsoIn learning）
 */
export const languageCoaching: CategoryFile = {
  category: {
    slug: 'language-coaching',
    name: 'Language Coach',
    title: 'Language Coaching Quizzes & English Tests',
    description:
      'Free English tests and language quizzes: check your CEFR level, test IELTS readiness, catch common mistakes and find the English course that fits you.',
    emoji: '🗣️',
    heroCopy: 'Learn a language effectively. Start by seeing exactly where your skills stand today.',
    intro: [
      'Language coaching helps you learn a new language faster by focusing on how you practice, not just how much. A coach helps you set a clear goal, target the gaps holding you back, and build habits that turn study time into real fluency — speaking, listening, reading, and writing with confidence.',
      'These free quizzes are a quick way to benchmark where you are right now. Instead of guessing, you get a concrete score and see the specific mistakes — the tricky vocabulary, grammar traps, and words even native speakers mix up — that separate an intermediate learner from a confident one.',
      'Start with the quiz that matches your goal. Not sure of your level? Take the English level test. Preparing for an exam? Try the IELTS readiness scorecard. Comparing classes, apps and tutors? The English course quiz matches your goal, time and learning style to the type of course most likely to stick. Each is free, needs no signup to start, and ends with a personalized breakdown.',
    ],
    faq: [
      {
        q: 'What does a language coach do?',
        a: 'A language coach helps you learn more efficiently — clarifying your goal (travel, work, exams, or fluency), diagnosing your weak spots, choosing the right methods, and keeping you accountable. Unlike a traditional teacher who follows a fixed syllabus, a coach tailors the plan to how you learn best.',
      },
      {
        q: 'What can a language quiz tell me?',
        a: 'A good quiz gives you a fast, honest benchmark — your current level and the specific vocabulary, grammar, or usage mistakes you make most — so you can focus your practice where it will move the needle instead of studying at random.',
      },
      {
        q: 'Are these language quizzes free?',
        a: 'Yes. Every quiz on this page is free, takes just a few minutes, and gives you a personalized result with no signup required to start.',
      },
    ],
    order: 14,
    parent: 'learning-education',
  },
  quizzes: [
    {
      publicToken: 'ebw5krcp',
      slug: 'english-vocabulary-quiz',
      featured: true,
      order: 1,
      alsoIn: ['writing-coaching', 'academic-coaching', 'reading-coaching'],
      seo: {
        title: 'Test Your English: Vocabulary & Common Mistakes Quiz (Free)',
        description:
          'A free 10-question English test on tricky vocabulary, grammar, and the words even native speakers mix up. Get your score and see how sharp your English is.',
        overview:
          'Think your English is on point? This free 10-question quiz tests the tricky vocabulary, grammar, and confusable words that trip up even native speakers — their vs there, affect vs effect, fewer vs less, and more. Answer, get your score out of 100, and see exactly which common mistakes to fix, with a clear explanation for every question.',
        whoFor:
          'English learners who want to benchmark their level, and confident speakers who want to see whether the classic grammar and spelling traps still catch them out.',
        whatYouLearn: [
          'Your English level score from Beginner to Fluent Pro',
          'Which commonly confused words and grammar rules you still mix up',
          'The correct answer and a short explanation for every question',
          'Where to focus your practice next',
        ],
        sampleQuestions: [
          'Choose the correct word: “They forgot ____ umbrella.” (their / there / they’re / thier)',
          'Choose the correct word: “I have ____ books than you.” (less / fewer / lesser / little)',
          'Choose the correct word: “This medicine will ____ your mood.” (affect / effect / afect / effekt)',
          'What does the idiom “a piece of cake” mean?',
        ],
        howItWorks:
          'You answer 10 multiple-choice and true/false questions covering vocabulary, spelling, grammar, and idioms. Each correct answer adds to your score out of 100, which maps to an English level from Beginner to Fluent Pro, and every question comes with an explanation so you learn as you go. It takes about three minutes, is free, and needs no signup to start.',
        faq: [
          {
            q: 'What does this English test cover?',
            a: 'It focuses on the vocabulary, grammar, and spelling mistakes people make most often — commonly confused words (their/there/they’re, its/it’s, affect/effect, than/then), countable vs uncountable (fewer/less), tricky spellings, idioms, and irregular plurals.',
          },
          {
            q: 'What score means my English is strong?',
            a: 'Scores map to four levels: Beginner, Improving, Confident, and Fluent Pro. Reaching Confident or Fluent Pro means you handle the common traps well, including the words native speakers themselves often mix up.',
          },
          {
            q: 'How long does it take, and is it free?',
            a: 'About three minutes for the 10 questions, and it is free with a score and per-question explanations — no signup required to start.',
          },
        ],
      },
    },
    {
      publicToken: 'hbhx5f2b',
      slug: 'language-learning-style-quiz',
      featured: true,
      order: 2,
      alsoIn: ['learning-coaching'],
      seo: {
        title: 'What’s Your Language-Learning Style? Free Quiz',
        description:
          'A free 8-question quiz that reveals how you learn a language best — immersion, structure, conversation, or visual review — plus your path to fluency.',
        overview:
          'This free 8-question quiz reveals how you learn a language best, then hands you a path to fluency built around that style. You are matched to one of four learner types — the Immersion Explorer, the Structured Scholar, the Social Speaker, or the Visual Organizer — each with concrete next steps and a common pitfall to avoid. It takes about two minutes and needs no signup to start.',
        whoFor:
          'Anyone learning a new language — beginners choosing where to start and stalled intermediates who suspect they are using the wrong method for how they actually learn.',
        whatYouLearn: [
          'Your language-learning style: immersion, structured, social, or visual',
          'The study methods most likely to click for you — and which to stop forcing',
          'A tailored path to fluency with a specific next step',
          'The blind spot your style tends to create, so you can balance it',
        ],
        sampleQuestions: [
          'You have 30 free minutes for a new language — do you reach for a podcast, a grammar chapter, a chat with a partner, or a flashcard deck?',
          'A new grammar rule confuses you. What helps most: hearing it in real content, a clear table of examples, using it in conversation, or a color-coded diagram?',
          'How do you most enjoy building vocabulary — picking words up from what you watch, organized themed lists, words you need for real talks, or spaced-repetition cards?',
          'Your ideal language teacher would fill class with real audio and stories, follow a structured curriculum, keep you talking, or give you great notes and visuals.',
        ],
        howItWorks:
          'You answer 8 quick multiple-choice questions about how you like to study, handle grammar, build vocabulary, and track progress. Each answer maps to one of four learning styles, and your most-chosen style becomes your result — with a tailored path to fluency and a caution to keep your practice balanced. Language research consistently finds that regular speaking and listening practice, not passive review alone, is what drives real fluency, so every result pairs your natural style with the input and output you still need.',
        faq: [
          {
            q: 'Is there a “best” language-learning style?',
            a: 'No single style is best — the most effective learners blend all four. This quiz shows your natural default so you can lean into what motivates you while deliberately adding the piece your style tends to skip, such as speaking practice for visual learners or structure for immersion learners.',
          },
          {
            q: 'Will this tell me which language to learn?',
            a: 'No — it focuses on how you learn rather than what to learn. The result works for any language and helps you pick methods, tools, and routines that fit the way you naturally absorb and remember new material.',
          },
          {
            q: 'How long does it take, and is it free?',
            a: 'About two minutes for the 8 questions. It is completely free and gives you a personalized learning-style result with tailored tips — no signup required to start.',
          },
        ],
      },
    },
    {
      publicToken: 'twmxyhkz',
      slug: 'english-level-test',
      featured: true,
      order: 3,
      alsoIn: ['exam-coaching', 'academic-coaching'],
      seo: {
        title: 'English Level Test: Find Your CEFR Level A1–C2 (Free)',
        description:
          'A free 20-question English level test that places you on the CEFR scale from A1 to C2. Get your level in 5 minutes and what to study next.',
        overview:
          'This free 20-question placement test maps your English onto the CEFR scale — the A1 to C2 framework language schools, universities and employers use worldwide. The questions get harder as you go, moving from basic present-simple agreement up to inversion, register and idiom. In about five minutes you get your level, a plain-English summary of what you can already handle at it, and the specific grammar and vocabulary to work on to reach the next one.',
        whoFor:
          'Learners who need a number before choosing a course, booking an exam, or writing a CV — and confident speakers who want to know whether they sit at B2, C1 or C2 rather than guessing.',
        whatYouLearn: [
          'Your CEFR level from A1 Beginner through to C2 Proficient',
          'What you can realistically do in English at that level, in concrete terms',
          'The exact grammar and vocabulary to study next to move up one level',
          'A rough sense of the study hours each jump typically takes',
          'An explanation for every question, so you learn from the ones you miss',
        ],
        sampleQuestions: [
          'Complete the sentence: “She ___ to school every day.” (go / going / goes / gone)',
          'Complete the sentence: “I ___ in London since 2019.” (live / lived / am living / have lived)',
          'Complete the sentence: “If I ___ about the traffic, I would have left earlier.” (knew / know / would know / had known)',
          'Complete the sentence: “Not only ___ the deadline, but he also exceeded every target.” (he met / did he meet / he did meet / met he)',
          'What does the idiom “to take something with a pinch of salt” mean?',
        ],
        howItWorks:
          'You answer 20 multiple-choice questions covering grammar, vocabulary, phrasal verbs, collocation and register, ordered from easiest to hardest. Each correct answer scores one point, and your total maps to one of the six CEFR bands: A1 Beginner, A2 Elementary, B1 Intermediate, B2 Upper-Intermediate, C1 Advanced or C2 Proficient. Every question comes with a short explanation. The CEFR itself was developed by the Council of Europe and describes what a learner can do in a language rather than how many words they know, which is why the same six bands appear on course catalogues, university entry requirements and job adverts across Europe and beyond.',
        faq: [
          {
            q: 'What is the CEFR scale?',
            a: 'The Common European Framework of Reference for Languages is a six-level scale — A1, A2, B1, B2, C1, C2 — created by the Council of Europe to describe language ability in terms of what you can actually do, such as handling travel situations or following technical discussion in your field. It is the standard language schools, universities and employers use to state requirements.',
          },
          {
            q: 'Which CEFR level do universities and employers usually ask for?',
            a: 'B2 Upper-Intermediate is the most common threshold for university study and professional work in English, because it is the point at which you can follow complex material in your own field and hold a conversation with fluent speakers without strain on either side. C1 is typical for more demanding academic or client-facing roles.',
          },
          {
            q: 'How accurate is a 20-question placement test?',
            a: 'It is a fast estimate of your grammar, vocabulary and usage, which is enough to pick the right course level or decide whether to sit an exam. It does not test listening, speaking or writing, so a full assessment or an official exam will give you a more complete picture.',
          },
          {
            q: 'How long does it take to move up one CEFR level?',
            a: 'It varies by learner and by level, but the jumps get longer as you climb — early levels often take roughly 100 to 200 hours of guided study each, while B1 to B2 is commonly the longest stretch and the point where most self-taught learners stall. Your result includes an estimate for the level you land on.',
          },
          {
            q: 'Is the test free, and do I need to sign up?',
            a: 'It is free and takes about five minutes. No signup is required to start, and you get your CEFR level plus a per-question explanation at the end.',
          },
        ],
      },
    },
    {
      publicToken: 'qf73asx4',
      slug: 'ielts-readiness-scorecard',
      order: 4,
      alsoIn: ['exam-coaching'],
      seo: {
        title: 'Am I Ready for IELTS? Free IELTS Readiness Test',
        description:
          'A free 15-question IELTS readiness scorecard covering listening, reading, writing, speaking and exam strategy. See which skill is holding your band score down.',
        overview:
          'Most people book their IELTS test date by guessing. This free 15-question scorecard replaces the guess with a number: you rate your readiness across all four skills — listening, reading, writing and speaking — plus exam strategy, and see which one is most likely to hold your band score down. It takes about four minutes and tells you what to fix first before you pay for a test date.',
        whoFor:
          'Candidates preparing for IELTS Academic or General Training for study, work or migration — especially anyone deciding whether to book now or wait — and English teachers or tutors checking a student’s readiness.',
        whatYouLearn: [
          'Your overall IELTS readiness score',
          'A breakdown across Listening, Reading, Writing, Speaking and Exam Strategy',
          'The single skill furthest from your target band',
          'Exam-specific gaps such as timing, True/False/Not Given and the Part 2 long turn',
          'Whether you are ready to book or should practise for a few more weeks',
        ],
        sampleQuestions: [
          'When you listen to a podcast or news broadcast at native speed with no subtitles, how much do you follow?',
          'Can you finish three long reading passages and 40 questions within 60 minutes?',
          'How reliably can you tell “Not Given” from “False” in the reading test?',
          'How confident are you writing the overview sentence and describing trends in Writing Task 1?',
          'Speaking Part 2 gives you one minute to prepare and two to talk — can you fill the time with a clear structure?',
        ],
        howItWorks:
          'You answer 15 questions — three for each of the four IELTS skills and three on exam strategy and test-day admin. Each answer is scored, and the results combine into an overall readiness score and a per-skill breakdown that shows which area is weakest. Questions focus on the specific demands of the test: following one-play audio across British, Australian, North American and New Zealand accents, finishing the reading section in an hour, writing both tasks within 60 minutes, and sustaining the two-minute speaking long turn. It is a self-assessment, not an official band prediction.',
        faq: [
          {
            q: 'How do I know if I am ready to take IELTS?',
            a: 'Good signs are completing full timed practice in every skill, finishing reading and writing within the time limits, getting band-scored feedback on your writing, and knowing the band you need for your goal. This scorecard checks each of those and shows which skill is furthest from ready.',
          },
          {
            q: 'Does this predict my IELTS band score?',
            a: 'No. It is a readiness self-assessment, not an official band prediction. Use it to decide what to practise and when to book, and use a full timed mock test for a closer band estimate.',
          },
          {
            q: 'Which IELTS skill do most candidates find hardest?',
            a: 'It varies, but writing and speaking are where many candidates stall because they are hardest to practise alone and need feedback to improve. The scorecard asks whether you have had band-scored feedback for exactly this reason.',
          },
          {
            q: 'How long does it take, and is it free?',
            a: 'About four minutes for the 15 questions. It is free and needs no signup to start.',
          },
        ],
      },
    },
    {
      publicToken: 's8mfg7h6',
      slug: 'which-english-course-quiz',
      order: 5,
      alsoIn: ['learning-coaching'],
      seo: {
        title: 'Which English Course Is Right for Me? Free 3-Minute Quiz',
        description:
          'Exam prep, business English, conversation, intensive or 1:1 tutoring? Answer 12 questions about your goal, time and style to find the English course that fits.',
        overview:
          'Choosing an English course is mostly guesswork — people sign up for whatever is advertised loudest, then quit because it never matched why they were learning. This free 12-question quiz asks about your real goal, your weekly time, your deadline, how you feel about groups, what is stopping you now and how you like to learn, and matches you to the type of English course that fits: exam preparation, business English, conversation practice, a general structured course, an intensive course, or one-to-one tutoring. It takes about three minutes and also tells you which options to stop considering.',
        whoFor:
          'Adult English learners comparing courses, apps or tutors — whether you are preparing for IELTS or another exam, need English for meetings and emails, want to speak without freezing, or are returning after a course that did not stick — plus teachers and schools advising students.',
        whatYouLearn: [
          'Which of six course types best fits your goal, schedule and learning style',
          'Why that format suits you — and which popular options are likely to waste your time and money',
          'Whether a group class or one-to-one tutoring is the better fit for how you learn',
          'How your deadline and weekly hours should shape the course you choose',
        ],
        sampleQuestions: [
          'What is the main reason you want to improve your English right now?',
          'How much time can you realistically give English each week?',
          'How do you feel about learning in a group?',
          'You have a free evening to spend on English — what do you actually do?',
          'What happened the last time you tried to study English?',
        ],
        howItWorks:
          'Twelve multiple-choice questions cover your goal, available time, deadline, group preference, biggest obstacle, preferred lesson style, budget, writing needs and past attempts. Each answer points toward one or more course types, and the type with the strongest match becomes your result, with a short explanation of why it fits and what to look for when you compare providers. If you are not sure of your current level, take the free English level test on this page first — the right course depends on both your goal and your CEFR level. The quiz is free and needs no signup to start.',
        faq: [
          {
            q: 'How do I choose the right English course?',
            a: 'Start with why you are learning, not with the provider. A fixed deadline such as a visa or university place points to exam preparation; daily work in English points to business English; freezing in conversation points to speaking-focused practice. Then match the format to your time, budget and whether you learn better in a group or one-to-one.',
          },
          {
            q: 'Is a group English class or a private tutor better?',
            a: 'Groups suit learners who are motivated by other people, want structure and need to keep costs down. One-to-one tutoring suits learners with very specific needs, unpredictable schedules or strong self-consciousness about speaking in front of others. Many learners do best combining a structured course with occasional private sessions.',
          },
          {
            q: 'How many hours does it take to improve my English level?',
            a: 'Cambridge English guidance suggests roughly 200 guided learning hours to move up one CEFR level, though it varies with your starting point, practice outside class and how close your languages are. That is why weekly time is one of the most important questions in this quiz.',
          },
          {
            q: 'What should I do if I keep missing my target exam score?',
            a: 'If your general English is solid but your score has stalled, a focused exam-preparation course with timed practice tests and feedback on writing and speaking usually helps more than another general course. The IELTS readiness scorecard on this page shows which skill is holding your band score down.',
          },
          {
            q: 'Is the English course quiz free?',
            a: 'Yes. It is free, takes about three minutes, and there is no signup required to start.',
          },
        ],
      },
    },
  ],
}
