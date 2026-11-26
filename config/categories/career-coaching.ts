import type { CategoryFile } from '../schema'

/**
 * niche · 职业教练
 * 2026-11-24 收录 ai-work-style-quiz（xtgcnq3u，outcome 10 题 5 型）。
 * 引用：Gallup AI 职场使用指标（2026 年 2 月 13% 每日使用；约半数至少偶尔使用）
 *   https://www.gallup.com/699797/indicator-artificial-intelligence.aspx
 * 2026-11-26 收录 ai-performance-review-prep（aj6wqu7h，ai_quiz 18 题，年终述职季）。
 *   引用：Kickresume self-review survey https://www.kickresume.com/en/press/self-review-honesty-survey/
 */
export const careerCoaching: CategoryFile = {
  category: {
    slug: 'career-coaching',
    name: 'Career Coaching',
    title: 'Career Coaching Quizzes & Assessments',
    description:
      'Discover your strengths, work style, and ideal career path with free career coaching assessments — career archetype, change readiness, and interview prep.',
    emoji: '🚀',
    heroCopy: 'Figure out your next career move with assessments built around real coaching frameworks.',
    order: 1,
    parent: 'career-business-leadership',
    intro: [
      'Career coaching helps you make deliberate decisions about your working life — clarifying your strengths, work style, and direction so your next move is a choice rather than a reaction. Unlike a one-off piece of advice, it focuses on patterns: what energizes you, where you add the most value, and what a good next step actually looks like for you.',
      'These free career-coaching quizzes are a fast way to get that clarity. Each is a short self-assessment that turns a vague feeling — stuck, restless, unsure whether to stay or go — into something specific you can act on, whether that is your career archetype, your readiness to change roles, your productivity style, or how prepared you are for your next interview.',
      'Not sure where to start? If you are weighing a move, try the career-change readiness scorecard. If you have an interview coming up, start with the interview readiness scorecard — or, if you are senior and keep reaching final rounds without an offer, the senior interview scorecard, which measures how you position yourself rather than how you prepare. Each takes just a few minutes, is free, and ends with a personalized result and a suggested next step.',
    ],
    faq: [
      {
        q: 'What does a career coach do?',
        a: 'A career coach helps you gain clarity on your strengths, values, and goals, then build a concrete plan for your next move — whether that is a promotion, a pivot, or a full career change. The focus is forward-looking and action-oriented rather than therapeutic.',
      },
      {
        q: 'What can a career-coaching quiz tell me?',
        a: 'A good career quiz turns a broad question like "what should I do next?" into something specific — your natural career archetype, whether you are genuinely ready to change roles, or the interview gap most likely to cost you an offer — along with a practical first step.',
      },
      {
        q: 'Are these career-coaching quizzes free?',
        a: 'Yes. Every quiz on this page is free, takes just a few minutes, and gives you a personalized result with no signup required to start.',
      },
      {
        q: 'Is a quiz a substitute for working with a career coach?',
        a: 'No. These quizzes are a starting point for reflection and focus. Working with a qualified career coach adds accountability, tailored guidance, and support over time.',
      },
    ],
  },
  quizzes: [
    {
      publicToken: '2xwn3ra8',
      slug: 'disc-personality-test',
      featured: true,
      order: 2,
      alsoIn: ['personal-development-coaching', 'team-coaching'],
      seo: {
        title: 'DISC Personality Test — Free 12-Question Work Style Quiz',
        description:
          'A free DISC personality test in about 3 minutes. Score your D, I, S and C dimensions, see your radar, your blind spot, and how to work with the other styles.',
        overview:
          'DISC sorts working behaviour into four dimensions — Drive, Influence, Steadiness and Conscientiousness. This free 12-question test asks what you actually did the last time a project slipped, a peer handed you work that was 80% right, or you disagreed with your manager in a room of eight people, rather than how you would describe yourself. You get a radar across all four dimensions, your strongest and weakest, the blind spot that comes with your style, one thing to try this week, and how to work with the other three styles.',
        whoFor:
          'Professionals who want a practical read on how they behave at work, managers building a shared language for a team, and coaches or L&D practitioners running a team session. It works best when a whole team answers separately and then compares radars.',
        whatYouLearn: [
          'Your score across all four DISC dimensions — D (Drive), I (Influence), S (Steadiness) and C (Conscientiousness)',
          'Your dominant style and what colleagues reliably notice about you under real pressure',
          'The blind spot that comes with your style, and the cost it quietly creates for the people around you',
          'One specific thing to try this week that stretches your weakest dimension',
          'How to adapt when you work with each of the other three styles',
        ],
        sampleQuestions: [
          'A project is behind and the team is arguing about why. In the first ten minutes of that meeting, what do you actually do?',
          'You disagree with your manager\'s decision, in a room of eight people.',
          'A teammate hands you work that is 80% right.',
          'Under real pressure, what do colleagues notice first about you?',
          'How do you want feedback about yourself?',
        ],
        howItWorks:
          'Twelve situational questions, each with four responses mapped to the DISC dimensions. Choosing a response adds points to the dimension it expresses, so your result is a profile across all four rather than a single label — most people are a blend with one clear lead. Answer for how you behave at work in a normal week, not how you would like to. A few context questions about your role and team size do not affect your style. It takes about three minutes and is free with no signup.',
        faq: [
          {
            q: 'What do D, I, S and C stand for?',
            a: 'D is Drive — decisive, direct, fast to act. I is Influence — persuasive, energising, people-oriented. S is Steadiness — patient, dependable, protective of the team. C is Conscientiousness — precise, analytical, standards-driven. The model traces back to psychologist William Moulton Marston\'s 1928 book Emotions of Normal People, which was later turned into the assessment format used today.',
          },
          {
            q: 'Is there a best DISC style?',
            a: 'No. DISC describes behaviour, not ability, and every style has a matching cost: Drive moves fast and misses people, Influence builds momentum and skips detail, Steadiness holds a team together and avoids necessary conflict, Conscientiousness raises the standard and slows the decision. The useful part of a result is the blind spot, not the letter.',
          },
          {
            q: 'How is DISC different from MBTI or the Big Five?',
            a: 'DISC is about observable workplace behaviour and adapts easily to team conversation. MBTI describes cognitive preferences across 16 types. The Big Five is the model with the strongest research support and measures five broad traits. If you want a shared vocabulary for how a team works together, DISC is the most immediately practical of the three.',
          },
          {
            q: 'Can DISC be used for hiring?',
            a: 'It should not be. DISC is a development and communication tool, not a selection, clinical or diagnostic instrument, and it is not designed to predict job performance. Reputable practitioners use it to improve self-awareness and team conversation, and keep it out of hiring and promotion decisions.',
          },
          {
            q: 'How do I use this with my team?',
            a: 'Have everyone answer separately before any discussion, and type the same team name so results can be lined up. Then compare radars: the dimension your team is collectively missing usually explains a recurring failure mode — an all-D team that decides fast and re-decides often, or an all-C team that never ships.',
          },
          {
            q: 'How long does the DISC test take, and is it free?',
            a: 'About three minutes for twelve questions. It is free, gives an instant personalized profile with a radar chart, and needs no signup to start.',
          },
        ],
      },
    },
    {
      publicToken: '8sq49p2w',
      slug: 'ai-readiness',
      featured: true,
      order: 4,
      seo: {
        title: 'Are You AI-Ready? Test Your Workplace AI Skills',
        description:
          'A free quiz that tests your workplace AI skills and readiness — from prompting to judgment — so you can see where you stand and what to learn next.',
        overview:
          'AI is reshaping work faster than almost any skill shift before it, and the gap is no longer about access — nine in ten employees now touch AI tools at least occasionally, while around a third have had no training at all. This quick quiz tests how ready you are to use AI on the job — from writing effective prompts to knowing when to trust or double-check its output — and shows exactly where to level up.',
        whoFor:
          'Any professional who wants to stay competitive as AI reshapes their field, whether you are already using AI tools daily or just starting to figure out where they fit into your work.',
        whatYouLearn: [
          'Your workplace AI readiness across practical skill areas',
          'How confidently you can prompt, evaluate, and apply AI output',
          'The gaps most worth closing for your role',
          'A first step to build the AI skills employers now reward',
        ],
        sampleQuestions: [
          'When an AI tool gives you a confident but wrong answer, how do you usually catch it?',
          'How would you rewrite a vague prompt to get a more useful result?',
          'Which tasks in your job are best suited to AI assistance today?',
          'What is a responsible way to handle sensitive data when using AI tools?',
        ],
        howItWorks:
          'You answer a set of scenario-based questions about using AI at work. Your answers are scored across core AI-readiness skills, and your result shows how prepared you are along with the areas to focus on. It takes about five minutes, is free, and needs no signup to start.',
        faq: [
          {
            q: 'Why do workplace AI skills matter now?',
            a: 'Demand is climbing fast: analyses in 2025 found employers require AI skills in roughly three times more job postings than two years earlier, and roles that call for AI skills command a meaningful wage premium. Building basic AI fluency is quickly becoming a core professional skill rather than a niche one.',
          },
          {
            q: 'How big is the workplace AI skills gap in 2026?',
            a: 'Wide, and mostly a training gap rather than an adoption gap. Survey data published in 2026 puts regular or occasional AI use at roughly nine in ten employees while about 35% report receiving no AI training of any kind, and analysts expect the majority of large enterprises to hit critical AI skills shortages this year. The practical upshot is that self-assessment matters: most people are already using AI without ever being taught what good use looks like.',
          },
          {
            q: 'Do I need a technical background to be AI-ready?',
            a: 'No. Most workplace AI readiness is about practical judgment — writing clear prompts, checking output, knowing which tasks to delegate to AI, and using it responsibly — not coding or building models.',
          },
          {
            q: 'What actually closes an AI skills gap?',
            a: 'Hours of deliberate practice, not one-off demos. Employees with at least five hours of AI training show markedly higher confidence and regular use, and coached or hands-on formats outperform passive training — which is why identifying your weakest area first is worth more than another tool tutorial.',
          },
          {
            q: 'How long does the quiz take, and is it free?',
            a: 'About five minutes, and it is free with a personalized result — no signup required to start.',
          },
        ],
      },
    },
    {
      publicToken: '9jp9tkkz',
      slug: 'career-archetype',
      featured: true,
      order: 5,
      seo: {
        title: 'Career Archetype Quiz — Discover the Work That Fits You',
        description:
          'A free career archetype quiz revealing the strengths and motivations behind your best work, the roles that fit you, and a smart next move. 3 minutes.',
        overview:
          'What kind of worker are you really? This quick quiz identifies your career archetype — the pattern of strengths and motivations that shapes how you do your best work — then points to the roles that fit you and a smart next move.',
        whoFor:
          'Anyone weighing a career decision, feeling out of sync with their current role, or wanting language for the strengths they naturally bring to work.',
        whatYouLearn: [
          'Your core career archetype',
          'The strengths you bring most naturally',
          'The kinds of roles and environments that fit you best',
          'A suggested next move based on your profile',
        ],
        sampleQuestions: [
          'When you join a new project, what do you naturally do first?',
          'Which kind of work makes you lose track of time?',
          'What do colleagues most often come to you for?',
          'When a plan falls apart, what is your first instinct?',
        ],
        howItWorks:
          'You answer a short set of questions about how you approach work, what energizes you, and where you add the most value. Your answers map to a career archetype, along with the strengths and role types that fit it. It takes about two minutes, is free, and needs no signup to start.',
        faq: [
          {
            q: 'What is a career archetype?',
            a: 'A career archetype is a recurring pattern of strengths, motivations, and working styles that describes how you tend to add value — for example, a builder, a connector, or a problem-solver. Knowing yours helps you choose roles that fit rather than fighting your natural grain.',
          },
          {
            q: 'Can this quiz tell me exactly what job to take?',
            a: 'No single quiz can decide that. It gives you a clear read on your strengths and the types of roles that suit you, which is a strong starting point for a more informed career decision.',
          },
          {
            q: 'How long does the quiz take, and is it free?',
            a: 'About two minutes, and it is free with a personalized result — no signup required to start.',
          },
        ],
      },
    },
    {
      publicToken: 'hr845jez',
      slug: 'career-change-readiness',
      order: 6,
      alsoIn: ['job-search-coaching'],
      seo: {
        title: 'Career Change Readiness Quiz — Should You Stay or Go?',
        description:
          'A free 2-minute career change readiness scorecard: stay and build, start exploring, or make your move — based on where you actually stand today.',
        overview:
          'Stuck between staying and leaving? This 2-minute scorecard measures your career-change readiness across four areas, then tells you whether to stay and build, start exploring, or make your move — so the decision is based on where you actually stand, not just how you feel on a hard day.',
        whoFor:
          'Anyone torn between staying in their current role and moving on, or who keeps thinking about a change but is not sure whether now is the right time.',
        whatYouLearn: [
          'Your overall career-change readiness (a higher score means more ready to change)',
          'How ready you are across four key areas',
          'Whether to stay and build, start exploring, or make your move',
          'The gap to close before making a change',
        ],
        sampleQuestions: [
          'How clear are you on what you actually want from your next role?',
          'How much financial runway do you have to make a move?',
          'How many of your skills transfer to the direction you are considering?',
          'Do you have a concrete plan for making the change?',
        ],
        howItWorks:
          'You answer questions across four readiness areas — clarity, finances, transferable skills, and planning. Your answers are scored into an overall readiness level with a clear verdict: stay and build, start exploring, or make your move. It takes about two minutes, is free, and needs no signup to start.',
        faq: [
          {
            q: 'How do I know if I am ready for a career change?',
            a: 'Readiness is more than dissatisfaction — it includes clarity on what you want, financial runway, transferable skills, and a plan. This scorecard rates you across those areas so you can tell the difference between a bad week and a genuine signal to move.',
          },
          {
            q: 'What does a higher score mean?',
            a: 'A higher score means you are more ready to change — you have more of the pieces in place to move well. A lower score points to what to strengthen first.',
          },
          {
            q: 'How long does the quiz take, and is it free?',
            a: 'About two minutes, and it is free with a personalized result — no signup required to start.',
          },
        ],
      },
    },
    {
      publicToken: 'vdes5a8j',
      slug: 'productivity-style',
      order: 7,
      alsoIn: ['life-organization-coaching'],
      seo: {
        title: 'Productivity Style Quiz — Find the System That Fits You',
        description:
          'A free productivity style quiz revealing how you focus, plan, and get things done — plus the systems that actually fit you, not generic hacks.',
        overview:
          'Why do some productivity hacks work for you while others fall flat? Because they were built for a different kind of brain. This quick quiz finds your productivity style and the systems that actually fit how you focus, plan, and get things done.',
        whoFor:
          'Anyone who has bounced between apps and methods, feels productive in bursts but not consistently, or wants a system that finally sticks.',
        whatYouLearn: [
          'Your natural productivity style',
          'Why some popular methods have not worked for you',
          'The systems and tools most likely to fit how you work',
          'A first change to try this week',
        ],
        sampleQuestions: [
          'When during the day do you do your most focused work?',
          'How do you feel about detailed to-do lists and rigid schedules?',
          'What usually derails your focus first?',
          'Do you work better in short sprints or long, uninterrupted blocks?',
        ],
        howItWorks:
          'You answer a short set of questions about how you focus, plan, and follow through. Your answers identify your productivity style and the systems most likely to fit it, plus one change to try this week. It takes about two minutes, is free, and needs no signup to start.',
        faq: [
          {
            q: 'Why do productivity systems work for some people and not others?',
            a: 'Because focus, motivation, and planning differ from person to person. A method built around rigid time-blocking can help one person and paralyze another. Matching the system to your style is what makes it stick.',
          },
          {
            q: 'Is there one best productivity method?',
            a: 'No. The best method is the one that fits how you actually think and work. This quiz helps you find that fit instead of forcing a one-size-fits-all routine.',
          },
          {
            q: 'How long does the quiz take, and is it free?',
            a: 'About two minutes, and it is free with a personalized result — no signup required to start.',
          },
        ],
      },
    },
    {
      publicToken: '2duu82y6',
      slug: 'mbti-work-style-test',
      order: 3,
      alsoIn: ['personal-development-coaching'],
      seo: {
        title: 'MBTI Work Style Test — How Your Personality Type Works Best',
        description:
          'A free 3-minute MBTI work style test: find your work archetype, your stall point, the environment that suits you, and the types you pair well with.',
        overview:
          'The same four Myers-Briggs dimensions, pointed at your working life. This free 20-question test shows how your type actually operates at work — where your edge is, where you stall, and the conditions that get your best work out of you. It takes about three minutes and ends with your work archetype, your stall point, your best-fit environment, and the types you pair well with.',
        whoFor:
          'Professionals, managers, and teams who know their four letters but want something more useful than a label — a practical read on how they work, collaborate, and get stuck at work.',
        whatYouLearn: [
          'Your work archetype across the four MBTI dimensions',
          'Your stall point — the situation where your type reliably loses momentum',
          'The working conditions and environments that suit you best',
          'The types you tend to pair well with, and why',
        ],
        sampleQuestions: [
          'Your best working hours are: in the room with people, or head down with the door shut?',
          'Giving someone hard feedback, do you lead with the gap or with what they did well?',
          'The scope changes mid-project — energising, or costly?',
          'A decision is about 80% clear: decide now and adjust, or hold it open a little longer?',
        ],
        howItWorks:
          'You answer 20 forced-choice questions about how you work — energy (E/I), information (S/N), decisions (T/F), and structure (J/P). Your answers map to one of the 16 types, framed around workplace behaviour rather than general personality. Answer as you actually work, not as your performance review says you do. It takes about three minutes, is free, and needs no signup to start.',
        faq: [
          {
            q: 'How is a work style test different from a standard MBTI test?',
            a: 'The dimensions are the same, but every question is set at work — how you run a meeting, give feedback, handle a scope change, or use your calendar. The result describes your working behaviour and best-fit environment rather than your personality in general.',
          },
          {
            q: 'Do employers actually use MBTI?',
            a: 'Widely. Personality type indicators are used in team-building and development at a large majority of Fortune 500 companies, and MBTI is among the most common (background: https://leaders.com/articles/business/personality-tests/). Most reputable practitioners use it for self-awareness and team conversation, not for hiring decisions.',
          },
          {
            q: 'How accurate is a personality type result?',
            a: 'Treat it as a useful lens, not a verdict. Type indicators have limited test-retest stability — a meaningful share of people land on a different type when they retake one — so the value is in the conversation it starts about how you work, not in the four letters themselves.',
          },
          {
            q: 'How long does the test take, and is it free?',
            a: 'About three minutes for 20 questions, and it is free with a personalized result — no signup required to start.',
          },
        ],
      },
    },
    {
      publicToken: 'rwmsuh5m',
      slug: 'job-interview-readiness',
      order: 8,
      alsoIn: ['job-search-coaching'],
      seo: {
        title: 'Job Interview Readiness Scorecard — Are You Interview-Ready?',
        description:
          'A free 3-minute interview readiness scorecard rating your preparation, answers, presence, and follow-up — so you know what to fix before the big day.',
        overview:
          'Most interviews are won or lost before the offer stage — on preparation, storytelling, presence, and follow-up. This 12-question scorecard rates you across four areas that decide most interviews and gives you a score out of 120, so you walk in knowing your strengths and the gaps to close first.',
        whoFor:
          'Anyone with an interview coming up — whether you are actively job-hunting, returning to the market after time away, or want an honest read on how prepared you really are.',
        whatYouLearn: [
          'Your overall interview readiness score out of 120',
          'How you rate across preparation & research, answers & storytelling, communication & presence, and closing & follow-up',
          'The weakest area most likely to cost you the offer',
          'Concrete next steps to walk in more confident',
        ],
        sampleQuestions: [
          'How much do you research a company before the interview?',
          'How do you answer "Tell me about yourself"?',
          'How do you handle "What\'s your greatest weakness?"',
          'Do you send a thank-you note after an interview?',
        ],
        howItWorks:
          'You answer 12 questions about how you prepare for, perform in, and follow up after interviews. Your answers are scored across four areas and totaled into a readiness score out of 120, with a breakdown of where you are strong and where to focus. It takes about three minutes, is free, and needs no signup to start.',
        faq: [
          {
            q: 'What makes someone interview-ready?',
            a: 'Interview readiness is more than a polished resume — it combines company research, structured answers backed by concrete examples, confident presence under pressure, and a strong close and follow-up. This scorecard rates all four so you can see which one is holding you back.',
          },
          {
            q: 'How can I calm interview nerves?',
            a: 'Nerves usually shrink with preparation. Rehearsing structured answers to common questions, researching the role, and using slow breathing before you walk in all help you stay clear and on point. The scorecard flags whether nerves are a top area to work on for you.',
          },
          {
            q: 'How long does the scorecard take, and is it free?',
            a: 'About three minutes for the 12 questions, and it is free with a personalized breakdown — no signup required to start.',
          },
        ],
      },
    },
    {
      publicToken: '6mmcj5uy',
      slug: 'ai-career-risk-scorecard',
      order: 9,
      alsoIn: ['job-search-coaching', 'executive-coaching'],
      seo: {
        title: 'Will AI Take My Job? Free AI Career Risk Scorecard',
        description:
          'A free 12-question test scoring your AI exposure across task texture, human stakes, judgment and AI fluency. Get a resilience score and the gap to close.',
        overview:
          'Asking whether AI will replace your job title is the wrong question — exposure attaches to tasks, accountability and context, and two people with identical titles can land fifteen points apart. This free 12-question scorecard scores the work you actually do across four dimensions and returns an AI-resilience score out of 36, a radar of the four, and the specific move that closes your weakest one. Exposure is not destiny: the lowest dimension is usually the most learnable.',
        whoFor:
          'Anyone who has read the layoff headlines and wants a concrete read instead of a vibe — mid-career professionals in knowledge roles especially, plus freelancers and people between jobs deciding what to retrain into.',
        whatYouLearn: [
          'Your AI-resilience score out of 36, and what band it falls in',
          'A radar across four dimensions: Task Texture, Human Stakes, Context & Judgment, AI Fluency',
          'Which single dimension is doing least work for you — the one worth acting on',
          'Why AI Fluency is the only dimension most people can move inside a quarter',
          'The difference between a role being eliminated and a role being reshaped, and which one your answers point to',
        ],
        sampleQuestions: [
          'In a normal week, how much of your work has the same shape as the week before?',
          'If you wrote a perfect step-by-step procedure for your job, how much of it could a careful stranger then do?',
          'When a decision in your area goes badly wrong, who actually carries it?',
          'How much of what makes you good at this job is written down anywhere?',
          'If a tool arrived next month that did 40% of your current work, what would you realistically do?',
        ],
        howItWorks:
          'You answer 12 questions, three for each of four dimensions, scored 0 to 3 — giving each dimension a maximum of 9 and a total resilience score out of 36 across four bands from "high exposure" to "highly AI-resilient". The dimensions reflect what current tools actually struggle with: work whose shape changes week to week, accountability a named person has to carry, judgment that was never written down, and fluency with the tools themselves. The framing follows the task-level approach used in serious labour-market analysis rather than occupation-level predictions, because within-title variation turns out to be larger than between-title variation — and because skills in AI-exposed roles are currently shifting faster than in other jobs, which is an argument for moving early rather than for alarm.',
        faq: [
          {
            q: 'Will AI take my job?',
            a: 'Nobody can answer that for an individual, and any tool claiming to is overselling. What can be assessed is exposure: how routine, documented and screen-based your tasks are, how much accountability sits with you personally, how much of your expertise is tacit, and how fluent you already are with the tools. This scorecard measures those four and tells you which one is weakest.',
          },
          {
            q: 'Which jobs are most exposed to AI?',
            a: 'Exposure tracks task characteristics more closely than job titles. Work that is highly repeatable, fully screen-based, well documented and individually low-stakes is absorbed first — which cuts across industries rather than landing on specific professions. Roles built on ambiguous judgment, named accountability and deep organisational context are considerably more insulated.',
          },
          {
            q: 'What can I actually do to become more AI-proof?',
            a: 'Of the four dimensions, AI Fluency is the only one most people can move substantially within a quarter — and fluency means rebuilding a whole workflow around a tool, not using it occasionally. Human Stakes grows by taking visible ownership of decisions and relationships. Context & Judgment compounds with years spent making calls rather than executing them. Task Texture usually requires a change of scope rather than of skill.',
          },
          {
            q: 'Is a higher score better?',
            a: 'Yes — the score measures resilience, so higher means more insulated. But the total matters less than the shape: your lowest bar on the radar is the dimension doing least work for you, and the one where effort pays back fastest.',
          },
          {
            q: 'How long does it take, and is it free?',
            a: 'About four minutes for the 12 questions. It is free, needs no signup to start, and ends with your score, the four-dimension radar, and specific next steps for your weakest dimension.',
          },
        ],
      },
    },
    {
      publicToken: 'aw8pnx6d',
      slug: 'ai-career-plan',
      order: 10,
      alsoIn: ['job-search-coaching'],
      seo: {
        title: 'How AI-Proof Is Your Career? Free Personal AI Career Plan',
        description:
          'Answer 14 questions about your real tasks and get a free AI career plan: a resilience rating, which tasks AI will automate or assist, and a 90-day action plan.',
        overview:
          'The question is not whether your work changes but whether you shape that change. Employers surveyed for the World Economic Forum’s Future of Jobs Report 2025 expect 39% of the key skills required in the job market to change by 2030, with AI and big data the fastest-growing skills. This free AI career plan asks 14 questions about the tasks you actually do, how you use AI today and where you want to go, then sorts your work into likely automated, AI-assisted and human-core, and gives you a Career Resilience rating and a 90-day plan with AI workflows to try this week.',
        whoFor:
          'Professionals who have read the AI layoff headlines and want a concrete plan rather than a vague worry — knowledge workers, managers, freelancers and anyone weighing a move into an AI-related role. Career coaches and L&D teams can use it to start a development conversation.',
        whatYouLearn: [
          'A Career Resilience rating from 1 to 10 with a clear verdict',
          'Your main tasks sorted into likely automated, AI-assisted and human-core',
          'A six-area breakdown of your AI readiness',
          'The skills worth building now for your specific 12-month goal',
          'A 90-day action plan, including AI workflows to try this week',
        ],
        sampleQuestions: [
          'What is your job title, and what are you responsible for in one or two sentences?',
          'Which activities take up most of your working week — writing, data processing, analysis, client conversations, managing people, coding?',
          'Describe three to five specific tasks you did last week and roughly how long each took.',
          'How often do you use AI tools in your work today?',
          'What is your main career goal for the next 12 months?',
        ],
        howItWorks:
          'The quiz has three parts: your work today, you and AI, and your direction. Because exposure attaches to tasks rather than job titles, it asks you to describe real tasks from last week instead of choosing a generic occupation. An AI then writes your report from your answers, classifying each task, rating your readiness and building a plan that fits the learning time you actually have. It pairs well with the AI Career Risk Scorecard on this site, which gives a quick numeric score; this plan goes further and tells you what to do next (source for the skills-change figure: World Economic Forum, Future of Jobs Report 2025, https://www.weforum.org/publications/the-future-of-jobs-report-2025/).',
        faq: [
          {
            q: 'Will AI replace my job?',
            a: 'For most people AI changes the mix of tasks in a job before it replaces the job itself. Routine, documented, screen-based tasks are the most exposed; work built on judgment, relationships and accountability is more insulated. This plan sorts your own tasks into those groups so you can see where you stand.',
          },
          {
            q: 'How is this different from the AI Career Risk Scorecard?',
            a: 'The scorecard is a fast 12-question test that gives you a resilience score and a four-dimension radar. This AI career plan asks about your actual tasks and goals in more depth and returns a written, personalized 90-day plan with specific skills and AI workflows to try.',
          },
          {
            q: 'What skills should I learn to stay relevant as AI spreads?',
            a: 'It depends on your role and goal, but two themes recur: fluency in using AI tools within your own workflow, and the human skills AI handles poorly, such as judgment, persuasion and leading people. Your plan recommends specific skills based on your tasks and your 12-month goal.',
          },
          {
            q: 'Is it free, and how long does it take?',
            a: 'Yes, it is free and needs no signup to start. It takes about five minutes — the more specific you are about your real tasks, the sharper the plan.',
          },
        ],
      },
    },
    {
      publicToken: 'xtgcnq3u',
      slug: 'ai-work-style-quiz',
      order: 11,
      alsoIn: ['corporate-coaching'],
      seo: {
        title: 'AI Work Style Quiz — How Do You Really Work With AI?',
        description:
          'Take the free AI work style quiz: 10 real-workday scenarios reveal which of 5 AI work styles you are, plus your strengths, blind spots and next steps.',
        overview:
          'Everyone is being told to use AI at work, but people use it in very different ways. This free 10-question quiz puts you in everyday scenarios — a new tool launches, a report is due tomorrow, AI gives you a confidently wrong answer — and identifies which of five AI work styles fits you best: The Careful Skeptic, The Curious Explorer, The Efficient Delegator, The Creative Collaborator or The Systems Architect. Your result explains the strengths your style brings, the blind spots that quietly cost you time or quality, three concrete next steps and one practice to try this week.',
        whoFor:
          'Employees and managers figuring out how AI fits into their own work, people who feel either behind or overwhelmed by new tools, and career coaches, leadership coaches and L&D teams who want a quick, non-judgmental way to open a conversation about AI skills with a client or team.',
        whatYouLearn: [
          'Which of the five AI work styles describes you best',
          'The strengths your style brings to an AI-powered workplace',
          'The blind spots that may be costing you time, quality or credibility',
          'Three practical next steps matched to how you already work',
          'One simple practice — such as a source-first prompt or a three-critics review — to try this week',
        ],
        sampleQuestions: [
          'A new AI tool launches and everyone at work is talking about it — what do you do first?',
          'Your manager needs a first draft of a report by tomorrow morning. What is your first move?',
          'AI gives you a confidently wrong answer. What happens next?',
          'Which work task would you most happily hand over to AI?',
          'What worries you most about AI at work?',
        ],
        howItWorks:
          'Answer 10 scenario-based questions in about three minutes; there are no right answers, so pick what you would really do. Each choice counts toward one of the five styles, and the style with the most votes becomes your result. The gap the quiz explores is real: Gallup’s 2026 workforce surveys found that roughly half of U.S. employees now use AI at work at least occasionally, yet only about one in seven use it daily — and the difference is often habit and working style rather than the tool. It pairs well with the AI Readiness quiz and the AI Career Plan on this site. It is free and needs no signup to start.',
        faq: [
          {
            q: 'What are the five AI work styles?',
            a: 'The Careful Skeptic checks everything and protects quality; the Curious Explorer tries new tools first; the Efficient Delegator hands routine work to AI to save time; the Creative Collaborator uses AI as a thinking partner; and the Systems Architect turns what works into repeatable prompts, templates and automations.',
          },
          {
            q: 'Is one AI work style better than the others?',
            a: 'No. Each style has real strengths and predictable blind spots — the Skeptic may under-use AI on low-risk tasks, while the Delegator may let generic output slip through. The goal is to keep your strengths and borrow one or two habits from other styles.',
          },
          {
            q: 'How many people actually use AI at work?',
            a: 'Gallup’s 2026 surveys of U.S. employees found that about half use AI in their role at least a few times a year, roughly three in ten use it a few times a week or more, and around one in seven use it every day, with technology, finance and professional services leading adoption.',
          },
          {
            q: 'Can managers or coaches use this quiz with a team?',
            a: 'Yes. Because it describes working styles rather than skill levels, it is a low-pressure way to start a team conversation about how AI is being used, where guardrails are needed and who could share practices with whom.',
          },
          {
            q: 'Is the AI work style quiz free?',
            a: 'Yes. It is free, takes about three minutes, and there is no signup required to start.',
          },
        ],
      },
    },
    {
      publicToken: 'aj6wqu7h',
      slug: 'ai-performance-review-prep',
      order: 12,
      alsoIn: ['leadership-coaching', 'personal-development-coaching'],
      seo: {
        title: 'Performance Review Prep — Free AI Self-Review Check',
        description:
          'Is your self-review underselling your year? Get a free AI performance review prep report: a 1–10 readiness score, rewritten wins and scripts for the meeting.',
        overview:
          'Year-end review season rewards people who arrive with specific evidence and a clear ask — and quietly penalizes everyone who writes a vague list of tasks. Answer 18 questions about your role, your biggest wins and setbacks, how visible your work has been and what you want from the conversation, optionally paste or upload your current draft, and get a personalized AI Performance Review Prep Report: a 1–10 readiness score, a six-part breakdown (evidence, impact, narrative, setbacks, visibility and your ask), your top wins rewritten as impact statements, talking points for a raise or promotion, and a prioritized checklist for the days before the meeting.',
        whoFor:
          'Employees, team leads and managers with a self-review or annual review coming up — especially anyone asking for a raise or promotion, anyone whose best work went unnoticed, and career or leadership coaches helping clients prepare for review season.',
        whatYouLearn: [
          'Your review readiness score (1–10) and an honest overall verdict',
          'Which of six review essentials are strong, need work or are missing',
          'How to turn your top three wins into evidence-backed impact statements',
          'How to talk about a missed goal or setback without sounding defensive',
          'Scripts for pushback, budget freezes and a manager who disagrees with your rating',
        ],
        sampleQuestions: [
          'What are your top three wins this year, with numbers or outcomes if you have them?',
          'How much of your work can you back up with concrete results?',
          'What was your biggest setback this year, and what did you do about it?',
          'How aware is your manager of what you actually contributed?',
          'What exactly will you ask for — a title, a pay range, a project or a budget?',
        ],
        howItWorks:
          'Three short parts — your context, your evidence and the conversation itself — take about eight to ten minutes. The AI reads your answers the way a seasoned manager would, flags where your case is thin, rewrites your strongest wins in a clear situation-action-result style, and sizes its advice to how close your review is. The anxiety is common: in a Kickresume survey of 1,365 workers, only 11% said they feel no fear at all when writing a self-review and more than half said they need outside help to write one. It never invents achievements or numbers for you. It is free and needs no signup to start.',
        faq: [
          {
            q: 'How do I write a strong self-review?',
            a: 'Lead with outcomes rather than activities, attach a number or a concrete before-and-after to each win, connect your work to the goals your manager is measured on, name one setback with what you learned, and finish with a specific ask for next year. The report checks your draft against each of these.',
          },
          {
            q: 'How do I avoid underselling myself without sounding arrogant?',
            a: 'Let evidence do the bragging. A sentence such as "rebuilt the onboarding flow; trial-to-paid rose from 9% to 12%" is factual rather than boastful. Crediting collaborators where it is true also makes your own contribution more believable, not less.',
          },
          {
            q: 'How should I talk about a missed goal in my performance review?',
            a: 'Name it before your manager does, explain briefly what changed, show what you did in response and what you would do differently. Owning a setback with a clear lesson usually costs far less credibility than leaving it out.',
          },
          {
            q: 'Can I ask for a raise in my annual review?',
            a: 'Yes — review season is often when budgets are set. Be specific about the number or title, tie it to the evidence in your review, and prepare a fallback ask such as a scope change or a date to revisit if budgets are frozen. The report includes scripts for that conversation.',
          },
          {
            q: 'Is the AI performance review prep report free?',
            a: 'Yes. It is free, takes about eight to ten minutes, and there is no signup required to start.',
          },
        ],
      },
    },
  ],
}
