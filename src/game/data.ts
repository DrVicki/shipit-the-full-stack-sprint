import type {
  ArchitectureItem,
  ComparisonItem,
  DemoScenario,
  InterviewQuestion,
  Level,
  Skill,
} from './types';

export const INITIAL_DAYS = 26;
export const INITIAL_TRUST = 60;
export const HAND_COST = 5;
export const AI_COST = 2;
export const QUESTIONS_PER_INTERVIEW = 3;

export const SKILLS: Skill[] = [
  'Requirements',
  'Design',
  'Engineering',
  'AI Collaboration',
  'Communication',
];

export const PHASES = [
  {
    week: 'WEEK 2',
    name: 'Requirements & Design',
    fullName: 'Requirement Analysis and Design',
    short: 'REQUIRE',
    icon: '🔍',
    milestones: [
      'Conduct a needs analysis based on community requirements',
      'Create logins for Google and GitHub',
    ],
  },
  {
    week: 'WEEK 3',
    name: 'Kiln Full Stack',
    fullName: 'Basic Full Stack Application Using Kiln',
    short: 'KILN',
    icon: '🧱',
    milestones: [
      'Develop a full stack application using Kiln',
      'Create multiple JSX pages',
      'Add data to a MongoDB database',
      'Run a full stack application',
    ],
  },
  {
    week: 'WEEK 4',
    name: 'AI-Enhanced App',
    fullName: 'Create AI-Enhanced Full Stack Application',
    short: 'AI BUILD',
    icon: '🤖',
    milestones: [
      'Create a full stack application using an AI prompt',
      'Publish a web page',
    ],
  },
  {
    week: 'WEEK 5',
    name: 'Edit & Compare',
    fullName: 'Edit a Full Stack Application',
    short: 'COMPARE',
    icon: '🛠️',
    milestones: [
      'Compare manual coding versus AI studio development',
      'Modify and improve the AI-generated full stack application',
    ],
  },
  {
    week: 'WEEK 6',
    name: 'Final Project',
    fullName: 'Final Project',
    short: 'REPORT',
    icon: '📊',
    milestones: [
      'Prepare a report detailing the process of creating a full stack application',
      'Present and defend your choices',
    ],
  },
];

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  {
    text: 'What problem does the community have sharing resources today?',
    answer:
      "We coordinate in scattered group chats. Nobody can see who has what or who's free.",
    points: 2,
    tag: 'Open-ended ✓',
  },
  {
    text: 'Walk me through the last time a community project went wrong.',
    answer:
      "A tutor no-showed before an exam. No one was notified and we couldn't rebook.",
    points: 2,
    tag: 'Story-based ✓',
  },
  {
    text: 'Who else needs to use this besides students?',
    answer:
      'Tutors set availability, coordinators export monthly hours — and everyone signs in with Google or GitHub. No new passwords.',
    points: 2,
    tag: 'Finds stakeholders + auth ✓',
  },
  {
    text: 'You want us to use Kiln and MongoDB, right?',
    answer: 'Uh… sure, I guess.',
    points: 0,
    tag: 'Leading question ✗',
  },
  {
    text: 'Should we build the pages in JSX?',
    answer: "That's your department! I just need it to work on phones.",
    points: 1,
    tag: 'Jumped to solutions ✗ (but a mobile hint)',
  },
  {
    text: 'What does success look like in six months?',
    answer: '70% of sessions booked through the app and no-shows under 10%.',
    points: 2,
    tag: 'Measurable goals ✓',
  },
];

export const ARCHITECTURE_ITEMS: ArchitectureItem[] = [
  {
    title: 'Search page built with JSX',
    layer: 'UI',
    why: 'Kiln renders React pages: the presentation layer.',
  },
  {
    title: 'Google/GitHub OAuth callback',
    layer: 'API',
    why: 'The sign-in exchange runs on the server.',
  },
  {
    title: 'MongoDB users collection',
    layer: 'DB',
    why: 'Profiles and linked accounts persist in MongoDB.',
  },
  {
    title: 'Double-booking check',
    layer: 'API',
    why: 'Business rules belong in server logic, not the browser.',
  },
  {
    title: 'Responsive mobile layout',
    layer: 'UI',
    why: 'Layout and styling are presentation concerns.',
  },
  {
    title: 'booking → tutor reference',
    layer: 'DB',
    why: 'MongoDB references connect bookings to tutors.',
  },
];

export const BUILD_STEPS: string[] = [
  'Write a precise prompt for the AI app builder',
  'Generate the React/JSX pages and API routes',
  'Connect the app to MongoDB',
  'Validate and sanitize form input',
  'Run the full-stack app and test the flow',
  'Publish the web page',
];

export const COMPARISON_ITEMS: ComparisonItem[] = [
  {
    title: 'Writing every JSX page and component by hand',
    category: 'manual',
    why: 'Manual coding gives you exact control over structure and styling.',
  },
  {
    title: 'Describing a screen in a prompt and regenerating it',
    category: 'ai',
    why: 'AI studio turns prompts into drafts fast.',
  },
  {
    title: 'Reviewing generated code for security holes',
    category: 'both',
    why: 'Generation is fast; review is human work.',
  },
  {
    title: 'Connecting MongoDB collections and environment variables',
    category: 'both',
    why: 'Both routes still need a real database and real secrets.',
  },
  {
    title: 'Controlling exact component structure and styling',
    category: 'manual',
    why: 'Hand-written code is predictable and easy to tune.',
  },
  {
    title: 'Iterating on layouts by rewriting the prompt',
    category: 'ai',
    why: 'AI studio shines when you need rapid variations.',
  },
];

export const LEVELS: Level[] = [
  {
    name: 'Requirements & Design',
    skill: 'Requirements',
    icon: '🔍',
    kind: 'NEEDS ANALYSIS · OAUTH',
    objective:
      'Run a community needs analysis and design Google + GitHub logins.',
    handText:
      'Interview the community, capture testable needs, and design both sign-in paths.',
    aiText: 'Let AI draft the requirements and auth flow, then audit it.',
    flaw: 'a vague, untestable requirement (Phase 1)',
    handGame: 'interview',
    review: {
      prompt:
        'You asked an AI to turn the community interview into a requirements list for PeerPal. One requirement is a problem.',
      lines: [
        'Users can sign in with Google or GitHub.',
        'Students can search tutors by course and availability.',
        'The system shall be fast and user-friendly.',
        'Coordinators can export monthly tutoring-hour reports.',
        'Tutors can set their weekly availability.',
      ],
      flaw: 2,
      explain:
        '“Fast and user-friendly” is vague and untestable. A good requirement is measurable: “Search results load in under 2 seconds for 95% of requests.” AI loves plausible-sounding filler, so always ask: how would I test this?',
    },
  },
  {
    name: 'Kiln Full Stack',
    skill: 'Design',
    icon: '🧱',
    kind: 'KILN · JSX · MONGODB',
    objective:
      'Build a running Kiln app with multiple JSX pages and MongoDB data.',
    handText:
      'Architect the Kiln stack yourself: JSX pages, API routes and MongoDB collections.',
    aiText: 'Let AI propose the MongoDB schema, then audit it.',
    flaw: 'a plaintext password in the MongoDB schema (Phase 2)',
    handGame: 'architecture',
    review: {
      prompt:
        'An AI proposed this MongoDB schema for PeerPal. Find the design flaw.',
      lines: [
        'users { _id, name, email, password: "hunter2" }',
        'tutors { _id, userId, bio }',
        'courses { _id, code, title }',
        'tutorCourses { tutorId, courseId }',
        'bookings { _id, tutorId, studentId, startsAt, endsAt }',
      ],
      flaw: 0,
      explain:
        'Storing passwords in plaintext is a serious security flaw. Store a salted hash (bcrypt/argon2) — or skip passwords entirely and use Google/GitHub OAuth. The rest of the schema, including the join collection, is sound.',
      code: true,
    },
  },
  {
    name: 'AI-Enhanced App',
    skill: 'Engineering',
    icon: '🤖',
    kind: 'AI PROMPT · PUBLISH',
    objective:
      'Create an AI-enhanced full-stack app and publish the web page.',
    handText:
      'Work the AI build pipeline in order, from prompt to published page.',
    aiText: 'Let AI write the app and API, then review the generated code.',
    flaw: 'a MongoDB write inside the browser component (Phase 3)',
    handGame: 'build',
    review: {
      prompt:
        'An AI generated this booking flow for your Kiln app. Which line would you block in code review?',
      lines: [
        'export default function BookingForm() {',
        "  const result = await db.collection('bookings').insertOne(req.body);",
        '  return <form onSubmit={createBooking}>…</form>;',
        '}',
        "app.post('/api/bookings', requireAuth, createBooking);",
      ],
      flaw: 1,
      explain:
        'This MongoDB write is inside a React component, so it runs in the browser and would expose your database credentials. Browser code must call the API; database access belongs on the server.',
      code: true,
    },
  },
  {
    name: 'Edit & Compare',
    skill: 'AI Collaboration',
    icon: '🛠️',
    kind: 'MANUAL VS AI · REFACTOR',
    objective:
      'Compare manual coding with AI studio development, then improve the generated app.',
    handText: 'Classify what belongs to manual coding, AI studio, or both.',
    aiText:
      'Let AI refactor the app, then catch the regression it introduced.',
    flaw: 'a removed ownership check in the refactor (Phase 4)',
    handGame: 'compare',
    review: {
      prompt:
        'An AI studio refactored your app. Which change would you reject in review?',
      lines: [
        'Moved the MongoDB URI into process.env.MONGODB_URI',
        'Added requireAuth to the delete-booking route',
        'Removed the ownership check so any signed-in user can delete any booking',
        'Split Dashboard.jsx into smaller components',
        'Added a loading state while bookings fetch',
      ],
      flaw: 2,
      explain:
        'Authentication proves who you are; authorization proves you may touch this record. Removing the ownership check lets any signed-in user delete someone else’s booking. AI refactors can silently remove guards — review every changed line.',
    },
  },
];

const TEAMMATE_SCENARIO: DemoScenario = {
  text: 'Your teammate’s section of the final report is thin and the presentation is tomorrow. How do you respond?',
  options: [
    {
      text: 'Quietly rewrite it yourself tonight',
      score: 0.3,
      feedback: 'Hides the problem and burns you out.',
    },
    {
      text: 'Call them out in front of the group',
      score: 0,
      feedback: 'Public blame kills psychological safety.',
    },
    {
      text: 'Ask privately what’s blocking them and split the remaining work',
      score: 1,
      feedback: 'Curious, direct and solution-focused.',
    },
  ],
};

const COMPARISON_SCENARIO: DemoScenario = {
  text: 'A reviewer asks: “Your report compares manual coding and AI studio development. Which was better?”',
  options: [
    {
      text: '“Manual was better. AI is just a gimmick.”',
      score: 0,
      feedback: 'Dismissive, and not true in general.',
    },
    {
      text: '“AI was faster, so we used it for everything.”',
      score: 0.3,
      feedback: 'Speed without review is how technical debt ships.',
    },
    {
      text: '“Manual gave control; AI gave speed. We used AI for drafts and kept review, security and final decisions human.”',
      score: 1,
      feedback: 'Balanced, evidence-based and honest about the process.',
    },
  ],
};

export function getDemoScenarios(
  debt: string[],
  modes: string[],
): DemoScenario[] {
  let judgeScenario: DemoScenario;

  if (debt.length) {
    judgeScenario = {
      text: `During your final review, a reviewer finds ${debt[0]}, the flaw you didn’t catch. The room goes quiet.`,
      options: [
        {
          text: 'Pretend it’s a one-off glitch and move on',
          score: 0,
          feedback: 'Hiding problems destroys trust.',
        },
        {
          text: 'Own it, explain the cause, and show your fix plan and new review checklist',
          score: 1,
          feedback: 'Accountability and a plan rebuild trust fast.',
        },
        {
          text: 'Blame the AI tool for the mistake',
          score: 0.2,
          feedback:
            'You shipped it. Responsible engineers own what they release.',
        },
      ],
    };
  } else if (modes.includes('ai')) {
    judgeScenario = {
      text: 'A reviewer asks: “How did AI change your process, and what did you verify?”',
      options: [
        {
          text: 'Dodge the question',
          score: 0,
          feedback: 'Evasion looks like you have something to hide.',
        },
        {
          text: 'Explain where AI helped, how you verified its output, and what you did by hand',
          score: 1,
          feedback: 'Transparent and credible.',
        },
        {
          text: '“It wrote most of it. We just pasted.”',
          score: 0.2,
          feedback: 'Honest but shows no engineering judgment.',
        },
      ],
    };
  } else {
    judgeScenario = {
      text: 'A reviewer asks: “Why did you do so much by hand when AI could speed you up?”',
      options: [
        {
          text: '“AI is bad.”',
          score: 0,
          feedback: 'Dismissive, and not true in general.',
        },
        {
          text: '“I did the foundations by hand to build skill, and would use AI as a reviewed draft for boilerplate.”',
          score: 1,
          feedback: 'Shows you weigh speed against learning and risk.',
        },
        {
          text: '“We didn’t know how.”',
          score: 0,
          feedback: 'Misses the chance to show your reasoning.',
        },
      ],
    };
  }

  return [TEAMMATE_SCENARIO, COMPARISON_SCENARIO, judgeScenario];
}
