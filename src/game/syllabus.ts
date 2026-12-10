import type { CourseModule } from './types';

// Transcribed from the TECH460 syllabus assignment schedule (2026).
// Practice titles are grouped by lesson; the syllabus assigns 500 points
// across the Module 1–6 practice sets, not per individual exercise.

export const COURSE_MODULES: CourseModule[] = [
  {
    number: 1,
    topic: "Structure of Web Applications",
    co: "CO1",
    due: "Sun Nov 1, 2026 \u00b7 11:59 pm",
    readings: "Lessons 1\u20135",
    discussions: [
      { name: "Course Objectives Discussion", points: null, note: "Course orientation discussion" },
      { name: "Module 1: Discussion", points: 25, note: "Graded discussion" },
    ],
    practiceGroups: [
      {
        lesson: "Lesson 1",
        practices: [
          "Creating a Personal Blog Page with Basic HTML Elements",
          "Add an Image to Your Blog",
          "Astronaut's Diary Markup Correction",
          "Create a Welcome Section for the Space Blog",
          "Create Your First HTML Webpage",
        ],
      },
      {
        lesson: "Lesson 2",
        practices: [
          "Organize the Kitchen Pantry with HTML Lists and Tables",
          "Formatting HTML Text",
          "Adding Symbols to the Recipe List",
          "Add Ingredients to Cookie Recipe HTML",
          "Stellar Recipe Formatter",
        ],
      },
      {
        lesson: "Lesson 3",
        practices: [
          "Styling a Webpage with CSS Selectors",
          "Cosmic Colors to the Space Mission Webpage",
          "Mars Exploration Code Inspection",
          "Add Stellar Styles to Your Web Page",
          "Styling the Night Sky",
        ],
      },
      {
        lesson: "Lesson 4",
        practices: [
          "Board Game Layout with CSS Grid",
          "Adjust Flexbox Justification on Game Board",
          "Portfolio Page Grid Layout Debug",
          "Adjust the Board Game Layout with CSS Grid Gaps",
          "Crafting a Board Game Layout with HTML and CSS",
        ],
      },
    ],
  },
  {
    number: 2,
    topic: "Fundamentals of JavaScript",
    co: "CO2",
    due: "Sun Nov 8, 2026 \u00b7 11:59 pm",
    readings: "Lessons 1\u20135",
    discussions: [
      { name: "Module 2: Discussion", points: 25, note: "Graded discussion" },
    ],
    practiceGroups: [
      {
        lesson: "Lesson 1",
        practices: [
          "Exploring Expressions with Numbers and Strings",
          "Exploring Arithmetic Operators in JavaScript",
          "Debug the Code Magic",
          "Adding Expressions in JavaScript",
          "JavaScript Console Mastery",
        ],
      },
      {
        lesson: "Lesson 2",
        practices: [
          "Stargazing in JavaScript: Counting Stars in Multiple Galaxies",
          "Planetary Assignment Upgrade",
          "Cosmic Code Correction: Moon Count Challenge",
          "Cosmic Variable Check",
          "Navigating the Variables of the Cosmos",
        ],
      },
      {
        lesson: "Lesson 3",
        practices: [
          "Sunny Day Travel Decisions",
          "Beach Trip Preparedness Check",
          "Troubleshooting Vacation Planner Code",
          "Beach Day Decisions in JavaScript",
          "Planning Your Space Journey: A Conditional Logic Adventure",
        ],
      },
      {
        lesson: "Lesson 4",
        practices: [
          "Gravitational Force Calculator: Earth and Moon",
          "Refining the Circle Area Function",
          "Mars Weight Calculator: Mission Debug",
          "Greeting Travelers in the Cosmos",
          "Creating a Personalized Greeting Function",
        ],
      },
    ],
    project: { name: "Course Project \u2014 BookNook milestone", points: 50, note: "50 pts; one milestone toward the ecommerce bookstore" },
  },
  {
    number: 3,
    topic: "Client-side Web Development with React.js",
    co: "CO3",
    due: "Sun Nov 15, 2026 \u00b7 11:59 pm",
    readings: "Lessons 1\u20135",
    discussions: [
      { name: "Module 3: Discussion", points: 25, note: "Graded discussion" },
    ],
    practiceGroups: [
      {
        lesson: "Lesson 1",
        practices: [
          "Launching Your Portfolio into the Web Universe",
          "Personalize Your Welcome Message",
          "Greeting Message Not Displaying",
          "Welcome Aboard the Cosmos Explorer",
          "Mars Mission: Crafting the Welcome Message",
        ],
      },
      {
        lesson: "Lesson 2",
        practices: [
          "Assembling the React Robot",
          "Adding a Body to Our React Robot",
          "Component Contraption Confusion",
          "Assembling the Robot Components",
          "Assembling the React Robot",
        ],
      },
      {
        lesson: "Lesson 3",
        practices: [
          "Player Health Meter Tracker",
          "Starting Hits Adjustment",
          "Hit Counter Not Counting",
          "Initializing Health State and Visual Representation in a Game Environment",
          "Creating a Treasure Counter in React",
        ],
      },
      {
        lesson: "Lesson 4",
        practices: [
          "Embarking on a Digital Journey: Run the Registration Form",
          "Add Destination to Astronaut Form",
          "Astronaut Application Form Troubleshooting",
          "Controlling the Mission Name",
          "Astronaut Application Form: Final Frontier Challenge",
        ],
      },
      {
        lesson: "Lesson 5",
        practices: [
          "Navigating the Cosmos: React Router in Action",
          "Navigating the Cosmos: Refining Routes in the Space Gallery",
          "Cosmic Route Corrections",
          "Navigating the Cosmos: Adding Links and Routes in React Router",
          "Navigating the Stars with React Router",
        ],
      },
    ],
    project: { name: "Course Project \u2014 BookNook milestone", points: 50, note: "50 pts; one milestone toward the ecommerce bookstore" },
  },
  {
    number: 4,
    topic: "Server-side Web Development with Node.js and Express.js",
    co: "CO4",
    due: "Sun Nov 22, 2026 \u00b7 11:59 pm",
    readings: "Lessons 1\u20134",
    discussions: [
      { name: "Module 4: Discussion", points: 25, note: "Graded discussion" },
    ],
    practiceGroups: [
      {
        lesson: "Lesson 1",
        practices: [
          "Exploring Server Responses with Node and Express",
          "Personalize the Space Greeting",
          "Lost Signal in the Space Greeting Station",
          "Space Greetings: Implement the Astronaut's Welcome Message",
          "Building a Space-Themed Full-Stack Application",
        ],
      },
      {
        lesson: "Lesson 2",
        practices: [
          "Exploring the Product List on Our Online Shopping Platform",
          "Deliver the Product Using JSON",
          "Silent Shelves at the Online Store",
          "Creating and Displaying Products on Our Shopping Platform",
          "Building a Product List Feature",
        ],
      },
      {
        lesson: "Lesson 3",
        practices: [
          "Run the Blogging Platform",
          "Adding Post Information to the Message",
          "Debugging Blog Retrieval Logic",
          "Handling POST Requests on the Blogging Platform",
          "Creating a User Management Page from Scratch",
        ],
      },
      {
        lesson: "Lesson 4",
        practices: [
          "Running a Full-Stack Application with React and Express.js",
          "Delete the First Post",
          "Fix the Blog Creation in the Blog Application",
          "Creating an Endpoint to Update Blog Posts",
          "Adding Comments to Blog Posts",
        ],
      },
    ],
    project: { name: "Course Project \u2014 BookNook milestone", points: 50, note: "50 pts; one milestone toward the ecommerce bookstore" },
  },
  {
    number: 5,
    topic: "Introduction to MongoDB",
    co: "CO5",
    due: "Sun Nov 29, 2026 \u00b7 11:59 pm",
    readings: "Lessons 1\u20134",
    discussions: [
      { name: "Module 5: Discussion", points: 25, note: "Graded discussion" },
    ],
    practiceGroups: [
      {
        lesson: "Lesson 1",
        practices: [
          "Establishing Connection with MongoDB Database",
          "Add the Planet Venus to the Cosmos Database",
          "Database Transmission Alignment",
          "Add MongoDB Connection to Fetch Planets Data",
          "Creating a Space-themed Express Server with MongoDB Integration",
        ],
      },
      {
        lesson: "Lesson 2",
        practices: [
          "Find a Book by Title in Library Database",
        ],
      },
    ],
    project: { name: "Course Project \u2014 BookNook milestone", points: 50, note: "50 pts; one milestone toward the ecommerce bookstore" },
  },
  {
    number: 6,
    topic: "Introduction to Authentication and Authorization",
    co: "CO6",
    due: "Sun Dec 6, 2026 \u00b7 11:59 pm",
    readings: "Lessons 1\u20134",
    discussions: [
      { name: "Module 6: Discussion", points: 25, note: "Graded discussion" },
    ],
    practiceGroups: [
    ],
    project: { name: "Course Project \u2014 BookNook milestone", points: 50, note: "50 pts; one milestone toward the ecommerce bookstore" },
  },
  {
    number: 7,
    topic: "Careers in Full Stack Development",
    co: "CO7",
    due: "Sun Dec 13, 2026 \u00b7 11:59 pm",
    readings: "No assigned readings",
    discussions: [
      { name: "Module 7: Discussion", points: 25, note: "Graded discussion" },
    ],
    practiceGroups: [
    ],
    career: { name: "Career Explorer Activity", points: 75, note: "75 pts; explore full-stack roles and portfolio evidence" },
  },
  {
    number: 8,
    topic: "Senior Project Capstone",
    co: "CO1\u2013CO7",
    due: "Capstone review \u00b7 date set by instructor",
    readings: "No assigned readings",
    discussions: [
    ],
    practiceGroups: [
    ],
    capstone: { name: "Final Report & Presentation", points: null, note: "Capstone deliverable: report, live demo and reflection" },
  },
];

export const COURSE_GRADE_WEIGHTS = [
  { name: 'Discussions', detail: '25 points × Modules 1–7', points: 175, weight: '17.5%' },
  { name: 'Practices', detail: 'Modules 1–6 practice sets', points: 500, weight: '50%' },
  { name: 'Course Project', detail: 'Modules 2–6, 50 points each', points: 250, weight: '25%' },
  { name: 'Career Explorer Activity', detail: 'Module 7', points: 75, weight: '7.5%' },
] as const;

export const COURSE_GRADE_SCALE = [
  { grade: 'A', range: '900–1,000', percent: '90%–100%' },
  { grade: 'B', range: '800–899', percent: '80%–89.9%' },
  { grade: 'C', range: '700–799', percent: '70%–79.9%' },
  { grade: 'D', range: '600–699', percent: '60%–69.9%' },
  { grade: 'F', range: '599 and below', percent: 'Below 60%' },
] as const;

export const COURSE_TOTAL_POINTS = 1000;
