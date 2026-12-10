import type {
  ArchitectureItem,
  DemoScenario,
  Level,
  Skill,
} from './types';

export const INITIAL_DAYS = 40;
export const INITIAL_TRUST = 60;
export const HAND_COST = 5;
export const AI_COST = 2;

export const SKILLS: Skill[] = [
  'HTML & CSS',
  'JavaScript',
  'React',
  'Node & Express',
  'MongoDB',
  'Auth & Security',
  'Career Readiness',
  'Project Delivery',
];

export const PHASES = [
  {
    module: 'MODULE 1',
    name: 'Web Foundations',
    fullName: 'Structure of Web Applications',
    short: 'WEB',
    icon: '🌐',
    milestones: [
      'Trace a request from the React UI to the Express API to MongoDB',
      'Build semantic HTML and responsive CSS layouts',
    ],
  },
  {
    module: 'MODULE 2',
    name: 'JavaScript',
    fullName: 'Fundamentals of JavaScript',
    short: 'JS',
    icon: '⚡',
    milestones: [
      'Use variables, functions, arrays and objects',
      'Debug logic, return values and data transformations',
    ],
  },
  {
    module: 'MODULE 3',
    name: 'React',
    fullName: 'Client-side Web Development with React.js',
    short: 'REACT',
    icon: '⚛️',
    milestones: [
      'Build reusable components with props and state',
      'Render lists with stable keys and immutable updates',
    ],
  },
  {
    module: 'MODULE 4',
    name: 'Node & Express',
    fullName: 'Server-side Web Development with Node.js and Express.js',
    short: 'NODE',
    icon: '🖥️',
    milestones: [
      'Create Express routes, middleware and JSON responses',
      'Move secrets into server-side environment variables',
    ],
  },
  {
    module: 'MODULE 5',
    name: 'MongoDB',
    fullName: 'Introduction to MongoDB',
    short: 'MONGO',
    icon: '🍃',
    milestones: [
      'Model documents, collections and references',
      'Write validated, injection-safe database queries',
    ],
  },
  {
    module: 'MODULE 6',
    name: 'Auth & Security',
    fullName: 'Introduction to Authentication and Authorization',
    short: 'AUTH',
    icon: '🔐',
    milestones: [
      'Hash passwords and verify JSON Web Tokens',
      'Enforce least-privilege access control',
    ],
  },
  {
    module: 'MODULE 7',
    name: 'Careers',
    fullName: 'Careers in Full Stack Development',
    short: 'CAREER',
    icon: '🚀',
    milestones: [
      'Explore full-stack roles, internships and portfolio evidence',
      'Practice explaining your project, decisions and trade-offs',
    ],
  },
  {
    module: 'MODULE 8',
    name: 'Capstone',
    fullName: 'Senior Project Capstone',
    short: 'CAPSTONE',
    icon: '🎓',
    milestones: [
      'Integrate the full stack in one senior project',
      'Present the report, demo and reflection',
    ],
  },
];

export const ARCHITECTURE_ITEMS: ArchitectureItem[] = [
  {
    title: 'Book catalog landing page',
    layer: 'UI',
    why: 'HTML gives the BookNook storefront meaning and structure in the browser.',
  },
  {
    title: 'Responsive book grid and cover images',
    layer: 'UI',
    why: 'CSS layout and responsive grids are client-side presentation concerns.',
  },
  {
    title: 'Search, genre filters and cart controls',
    layer: 'UI',
    why: 'The browser collects shopper input, but it is never a security boundary.',
  },
  {
    title: 'Express route: GET /api/books',
    layer: 'API',
    why: 'Server routes receive requests and return catalog data.',
  },
  {
    title: 'Server-side cart totals and stock checks',
    layer: 'API',
    why: 'Never trust browser prices; recalculate totals and inventory on the server.',
  },
  {
    title: 'books and orders collections in MongoDB',
    layer: 'DB',
    why: 'MongoDB stores the catalog, customer and order records.',
  },
];

export const LEVELS: Level[] = [
  {
    name: 'Web Foundations',
    skill: 'HTML & CSS',
    icon: '🌐',
    kind: 'HTML · CSS · APP STRUCTURE',
    objective:
      'Map the three layers of the BookNook ecommerce bookstore and see how HTML, CSS, React, Express and MongoDB fit together.',
    handText:
      'Place six BookNook storefront components into the UI, API or database layer.',
    aiText:
      'Ask AI to sketch the bookstore structure, then audit its client/server boundaries.',
    flaw: 'a database call inside browser code (Module 1)',
    handGame: 'architecture',
    review: {
      prompt:
        'An AI drafted this product page for BookNook. Which line would you block before it ships?',
      lines: [
        'export default function BookPage({ bookId }) {',
        '  const addToCart = async () => {',
        "    await db.collection('carts').insertOne({ bookId });",
        '  };',
        '  return <button onClick={addToCart}>Add to cart</button>;',
        '}',
      ],
      flaw: 2,
      explain:
        'A MongoDB handle belongs on the server. Importing it into a React component ships database credentials to the browser and lets shoppers bypass your API. The browser should POST to an Express cart route; only the server talks to MongoDB.',
      code: true,
    },
  },
  {
    name: 'JavaScript',
    skill: 'JavaScript',
    icon: '⚡',
    kind: 'VARIABLES · FUNCTIONS · ARRAYS',
    objective:
      'Use JavaScript values, functions and array methods to turn raw book data into storefront logic.',
    handText:
      'Answer three language questions and debug a cart total.',
    aiText:
      'Let AI draft a discount function, then review its logic.',
    flaw: 'a function that never returns its result (Module 2)',
    handGame: 'quiz',
    quiz: [
      {
        prompt: 'Which declaration creates a block-scoped variable that cannot be reassigned?',
        options: [
          {
            text: 'var total = 0;',
            correct: false,
            feedback:
              '`var` is function-scoped, and its value can be reassigned.',
          },
          {
            text: 'let total = 0;',
            correct: false,
            feedback:
              '`let` is block-scoped, but it can be reassigned.',
          },
          {
            text: 'const total = 0;',
            correct: true,
            feedback:
              '`const` is block-scoped and prevents reassignment.',
          },
        ],
        explain:
          'Use `const` by default. Reach for `let` only when a value must change; avoid `var` in modern JavaScript.',
      },
      {
        prompt: 'What does this expression return?',
        code: ['[1, 2, 3].map((n) => n * 2);'],
        options: [
          {
            text: '[2, 4, 6]',
            correct: true,
            feedback:
              '`map` returns a new array with the callback applied to every item.',
          },
          {
            text: '[1, 2, 3, 1, 2, 3]',
            correct: false,
            feedback:
              'That is what `concat` might do — `map` transforms each item.',
          },
          {
            text: '6',
            correct: false,
            feedback:
              'That is the result of `reduce`, not `map`.',
          },
        ],
        explain:
          '`map` transforms every element and returns a new array of the same length. The original array is untouched.',
      },
      {
        prompt: 'This function should return the cart total. What is missing?',
        code: [
          'function cartTotal(items) {',
          '  let total = 0;',
          '  items.forEach((item) => {',
          '    total += item.price;',
          '  });',
          '}',
        ],
        options: [
          {
            text: 'A return statement',
            correct: true,
            feedback:
              'The function calculates `total` but never sends it back.',
          },
          {
            text: 'A for loop',
            correct: false,
            feedback:
              '`forEach` already visits every item.',
          },
          {
            text: 'An await keyword',
            correct: false,
            feedback:
              'There is no asynchronous work in this function.',
          },
        ],
        explain:
          'Add `return total;` before the closing brace. Without a return, every caller receives `undefined` — a classic logic bug to test for.',
      },
    ],
    review: {
      prompt:
        'The AI wrote this cart helper for the BookNook storefront. What is the bug?',
      lines: [
        'function applyDiscount(cart, pct) {',
        '  const total = cart.reduce((sum, item) => sum + item.price, 0);',
        '  const discounted = total * (1 - pct / 100);',
        '  // TODO: send the result back',
        '}',
      ],
      flaw: 3,
      explain:
        'The function calculates `discounted` but never returns it, so every caller receives `undefined`. Add `return discounted;`. AI often leaves TODOs or forgets return values — test functions with real inputs.',
      code: true,
    },
  },
  {
    name: 'React',
    skill: 'React',
    icon: '⚛️',
    kind: 'COMPONENTS · PROPS · STATE',
    objective:
      'Build reusable React components for the bookstore and update cart state without mutating it.',
    handText:
      'Answer three React questions about cart components, props and state.',
    aiText:
      'Let AI refactor the shopping cart, then catch the state bug.',
    flaw: 'a component mutating state directly (Module 3)',
    handGame: 'quiz',
    quiz: [
      {
        prompt: 'How does a child component receive data from its parent?',
        options: [
          {
            text: 'Through props',
            correct: true,
            feedback:
              'Props flow down from parent to child as read-only inputs.',
          },
          {
            text: 'By reading the parent’s state directly',
            correct: false,
            feedback:
              'State is local to the component that owns it.',
          },
          {
            text: 'Only through useEffect',
            correct: false,
            feedback:
              'Effects handle side effects, not the main data flow.',
          },
        ],
        explain:
          'Data flows down through props; events flow up through callback functions. That one-way flow keeps components predictable.',
      },
      {
        prompt: 'Which update follows React’s immutable-state rule?',
        code: [
          'const [cart, setCart] = useState([]);',
          '// Add newBook to the cart',
        ],
        options: [
          {
            text: 'setCart([...cart, newBook]);',
            correct: true,
            feedback:
              'A new array is created, so React sees a changed reference.',
          },
          {
            text: 'cart.push(newBook); setCart(cart);',
            correct: false,
            feedback:
              'This mutates the existing array and passes back the same reference.',
          },
          {
            text: 'cart = [...cart, newBook];',
            correct: false,
            feedback:
              'Reassigning the variable does not tell React to re-render.',
          },
        ],
        explain:
          'Create a new array or object instead of changing the old one. Immutable updates make changes visible and keep rendering predictable.',
      },
      {
        prompt: 'Why does React ask for a stable `key` on each book card?',
        options: [
          {
            text: 'It helps React match items between renders',
            correct: true,
            feedback:
              'Keys give each item a stable identity during reconciliation.',
          },
          {
            text: 'It applies the CSS automatically',
            correct: false,
            feedback:
              'Styling is separate from list identity.',
          },
          {
            text: 'It turns each item into a global variable',
            correct: false,
            feedback:
              'Keys do not create globals; they are React’s identity hint.',
          },
        ],
        explain:
          'Use a stable, unique value such as a book id — not the array index when the catalog can reorder — so React updates the right card.',
      },
    ],
    review: {
      prompt:
        'The AI generated this shopping-cart component. Which line would cause React not to re-render reliably?',
      lines: [
        'function Cart() {',
        '  const [items, setItems] = useState([]);',
        '  const addBook = (book) => {',
        '    items.push(book);',
        '    setItems(items);',
        '  };',
        '  return <BookList books={items} />;',
        '}',
      ],
      flaw: 3,
      explain:
        '`items.push(book)` mutates the existing array, and `setItems(items)` passes the same reference back to React. Create a new array instead: `setItems([...items, book])`.',
      code: true,
    },
  },
  {
    name: 'Node & Express',
    skill: 'Node & Express',
    icon: '🖥️',
    kind: 'NODE · EXPRESS · REST',
    objective:
      'Build the BookNook Express API with routes, middleware, status codes and environment variables.',
    handText:
      'Answer three server questions about routes, middleware and secrets.',
    aiText:
      'Let AI scaffold a customer sign-up route, then review its defaults.',
    flaw: 'a customer sign-up route that silently grants admin (Module 4)',
    handGame: 'quiz',
    quiz: [
      {
        prompt: 'Which Express route responds to a GET request for /api/books?',
        options: [
          {
            text: "app.get('/api/books', handler);",
            correct: true,
            feedback:
              'The HTTP method and path match the request.',
          },
          {
            text: "app.post('/api/books', handler);",
            correct: false,
            feedback:
              '`post` handles creates, not reads.',
          },
          {
            text: "app.use('/api/books');",
            correct: false,
            feedback:
              '`use` mounts middleware; it does not define this GET handler.',
          },
        ],
        explain:
          'Express pairs an HTTP method with a path: `app.get`, `app.post`, `app.put`, `app.delete`. Return the right status code and JSON body.',
      },
      {
        prompt: 'What is the standard Express middleware signature?',
        options: [
          {
            text: '(req, res, next)',
            correct: true,
            feedback:
              'Middleware receives the request, response and a `next` function.',
          },
          {
            text: '(req, res)',
            correct: false,
            feedback:
              'Without `next`, the request cannot continue to the next handler.',
          },
          {
            text: '(err, req)',
            correct: false,
            feedback:
              'Error-handling middleware has four parameters, starting with `err`.',
          },
        ],
        explain:
          'Call `next()` to pass control onward. Middleware is where you parse JSON, check auth, validate input and handle errors.',
      },
      {
        prompt: 'Where should a MongoDB connection string live?',
        options: [
          {
            text: 'In a server-side environment variable',
            correct: true,
            feedback:
              'Secrets stay on the server and out of source control.',
          },
          {
            text: 'In a React component',
            correct: false,
            feedback:
              'Anything in client code can be read by users.',
          },
          {
            text: 'In a public GitHub README',
            correct: false,
            feedback:
              'That would expose your database to everyone.',
          },
        ],
        explain:
          'Use `process.env.MONGODB_URI` on the server and keep `.env` out of Git. The browser should never receive database credentials.',
      },
    ],
    review: {
      prompt:
        'An AI scaffolded this customer sign-up route for BookNook. What would you reject in review?',
      lines: [
        "app.post('/api/customers', async (req, res) => {",
        '  const customer = await Customer.create({',
        '    email: req.body.email,',
        '    password: await hashPassword(req.body.password),',
        "    role: 'admin'",
        '  });',
        '  res.status(201).json(customer);',
        '});',
      ],
      flaw: 4,
      explain:
        'Every new customer account is created as an admin. Public sign-ups should default to a normal customer role; admin rights must be granted deliberately. The route still needs input validation, but the hard-coded admin is the critical flaw.',
      code: true,
    },
  },
  {
    name: 'MongoDB',
    skill: 'MongoDB',
    icon: '🍃',
    kind: 'DOCUMENTS · COLLECTIONS · QUERIES',
    objective:
      'Model the BookNook catalog and orders in MongoDB collections and write safe, indexed queries.',
    handText:
      'Answer three database questions about catalog documents, references and query safety.',
    aiText:
      'Let AI write a login query, then catch the injection risk.',
    flaw: 'a customer login query that trusts raw user input (Module 5)',
    handGame: 'quiz',
    quiz: [
      {
        prompt: 'How does MongoDB store application data?',
        options: [
          {
            text: 'As documents inside collections',
            correct: true,
            feedback:
              'MongoDB is a document database: collections hold BSON documents.',
          },
          {
            text: 'As rows inside tables',
            correct: false,
            feedback:
              'That is the relational model used by SQL databases.',
          },
          {
            text: 'As one giant JSON file',
            correct: false,
            feedback:
              'Collections are managed by the database, not a single file.',
          },
        ],
        explain:
          'A database contains collections; a collection contains documents. Documents can embed related data or reference other documents.',
      },
      {
        prompt: 'Which query finds only in-stock mystery books?',
        options: [
          {
            text: "{ genre: 'mystery', inStock: true }",
            correct: true,
            feedback:
              'This matches documents with both field values.',
          },
          {
            text: "{ genre: true, inStock: 'mystery' }",
            correct: false,
            feedback:
              'The values are swapped and the types are wrong.',
          },
          {
            text: "{ mystery: 'genre' }",
            correct: false,
            feedback:
              'The field and value are reversed.',
          },
        ],
        explain:
          'A MongoDB filter is an object of field-to-value conditions. Combine conditions to narrow the catalog, add indexes on fields you query often, and shape documents around how the storefront reads them.',
      },
      {
        prompt: 'What is the safest way to handle a user’s email in a MongoDB query?',
        options: [
          {
            text: 'Validate it as a string and pass it as a typed value',
            correct: true,
            feedback:
              'Typed values cannot smuggle query operators into the filter.',
          },
          {
            text: 'Pass req.body directly into findOne',
            correct: false,
            feedback:
              'A crafted object such as `{ $ne: null }` can become an operator.',
          },
          {
            text: 'Trust any object that has an email field',
            correct: false,
            feedback:
              'Attackers can send any shape of JSON, not just a string.',
          },
        ],
        explain:
          'Never pass raw request objects into a query. Validate and cast to the expected type, use a schema library, and compare hashed passwords with bcrypt or argon2.',
      },
    ],
    review: {
      prompt:
        'The AI wrote this customer login lookup for BookNook. Which line lets an attacker inject a query operator?',
      lines: [
        "app.post('/api/login', async (req, res) => {",
        '  const query = { email: req.body.email };',
        "  const user = await db.collection('users').findOne(query);",
        "  if (!user) return res.status(401).json({ error: 'No user' });",
        '  res.json({ ok: user.password === req.body.password });',
        '});',
      ],
      flaw: 1,
      explain:
        '`req.body.email` can be an object such as `{ $ne: null }`, which becomes a MongoDB operator and can match another user. Validate it as a string, reject non-string input, and compare a salted password hash instead of plaintext.',
      code: true,
    },
  },
  {
    name: 'Auth & Security',
    skill: 'Auth & Security',
    icon: '🔐',
    kind: 'AUTHENTICATION · AUTHORIZATION · JWT',
    objective:
      'Separate authentication from authorization for BookNook and verify every token and permission.',
    handText:
      'Answer three security questions about hashing, JWTs and access control.',
    aiText:
      'Let AI review a token middleware, then catch the verification gap.',
    flaw: 'JWT middleware that decodes without verifying (Module 6)',
    handGame: 'quiz',
    quiz: [
      {
        prompt: 'What is the difference between authentication and authorization?',
        options: [
          {
            text: 'Authentication proves identity; authorization decides what that identity may do.',
            correct: true,
            feedback:
              'AuthN is “who are you?”; AuthZ is “what are you allowed to do?”',
          },
          {
            text: 'Authentication decides permissions; authorization checks passwords.',
            correct: false,
            feedback:
              'That reverses the two terms.',
          },
          {
            text: 'They are the same thing with different names.',
            correct: false,
            feedback:
              'A valid login does not automatically grant every permission.',
          },
        ],
        explain:
          'Prove identity first, then enforce permissions on every protected route. Never rely on a hidden button as your access control.',
      },
      {
        prompt: 'How should passwords be stored?',
        options: [
          {
            text: 'As salted hashes made with bcrypt or argon2',
            correct: true,
            feedback:
              'Hashing is one-way, and a unique salt defeats precomputed attacks.',
          },
          {
            text: 'As plaintext so you can show them to users',
            correct: false,
            feedback:
              'A database leak would expose every password.',
          },
          {
            text: 'Base64-encoded',
            correct: false,
            feedback:
              'Base64 is reversible encoding, not security.',
          },
        ],
        explain:
          'Never store or log raw passwords. Hash them with a slow, salted algorithm, and consider OAuth providers such as Google or GitHub for passwordless sign-in.',
      },
      {
        prompt: 'Which function should protect an API route by validating a JWT?',
        options: [
          {
            text: 'jwt.verify(token, secret)',
            correct: true,
            feedback:
              '`verify` checks the signature and expiry before you trust the payload.',
          },
          {
            text: 'jwt.decode(token)',
            correct: false,
            feedback:
              '`decode` only reads the payload; it does not verify anything.',
          },
          {
            text: 'JSON.parse(token)',
            correct: false,
            feedback:
              'A JWT is not plain JSON, and parsing it proves nothing.',
          },
        ],
        explain:
          'Use `jwt.verify` with a server-side secret, then check the user’s role or ownership before allowing the action. Decode is for inspection only.',
      },
    ],
    review: {
      prompt:
        'This Express middleware is supposed to protect the BookNook admin inventory route. Which line is the security hole?',
      lines: [
        "app.use('/api/admin', (req, res, next) => {",
        "  const token = req.headers.authorization?.split(' ')[1];",
        '  const payload = jwt.decode(token);',
        "  if (!payload) return res.status(401).json({ error: 'Unauthorized' });",
        '  req.user = payload;',
        '  next();',
        '});',
      ],
      flaw: 2,
      explain:
        '`jwt.decode()` only reads the payload; it does not verify the signature or expiry. An attacker can forge a token. Use `jwt.verify(token, process.env.JWT_SECRET)` and then check the role before granting access.',
      code: true,
    },
  },
  {
    name: 'Careers',
    skill: 'Career Readiness',
    icon: '🚀',
    kind: 'ROLES · PORTFOLIO · INTERVIEWS',
    objective:
      'Map full-stack career paths and build portfolio evidence from your BookNook project.',
    handText:
      'Answer three career questions about roles, portfolios and interviews.',
    aiText:
      'Ask AI for career advice, then catch the misleading recommendation.',
    flaw: 'career advice that skips evidence and junior roles (Module 7)',
    handGame: 'quiz',
    quiz: [
      {
        prompt: 'Which portfolio item gives a hiring manager the strongest evidence?',
        options: [
          {
            text: 'A deployed ecommerce bookstore with a repo and a README explaining your decisions',
            correct: true,
            feedback:
              'Working software plus a clear explanation shows both skill and judgment.',
          },
          {
            text: 'A list of course titles with no projects',
            correct: false,
            feedback:
              'Courses show exposure, not proof that you can ship.',
          },
          {
            text: 'A screenshot with no link to the code',
            correct: false,
            feedback:
              'A screenshot cannot be explored, run or reviewed.',
          },
        ],
        explain:
          'Build two or three projects you can explain end to end. Include the problem, architecture, a live link, the repo, setup steps and the trade-offs you made.',
      },
      {
        prompt: 'What is a realistic first full-stack role for a new graduate?',
        options: [
          {
            text: 'Junior developer, apprentice or internship',
            correct: true,
            feedback:
              'These roles build experience while you contribute to a real codebase.',
          },
          {
            text: 'Senior architect',
            correct: false,
            feedback:
              'Senior roles generally expect years of production experience.',
          },
          {
            text: 'Chief technology officer',
            correct: false,
            feedback:
              'A CTO role is a leadership track, not an entry point.',
          },
        ],
        explain:
          'The common ladder is internship or apprenticeship → junior developer → mid-level → senior. Titles vary by company, so read the responsibilities, not just the name.',
      },
      {
        prompt: 'How should you prepare to discuss your senior project in an interview?',
        options: [
          {
            text: 'Explain the problem, your architecture, the trade-offs and what you would improve',
            correct: true,
            feedback:
              'This shows engineering judgment and honest reflection.',
          },
          {
            text: 'Memorize every line of code word for word',
            correct: false,
            feedback:
              'Interviewers care about reasoning, not recitation.',
          },
          {
            text: 'Only talk about which AI tools you used',
            correct: false,
            feedback:
              'Tools are not a substitute for your decisions and results.',
          },
        ],
        explain:
          'Practice a short story: the user problem, the stack, the hardest bug, the security choices, and the next improvement. Be ready to whiteboard the request flow.',
      },
    ],
    review: {
      prompt:
        'You asked an AI career coach for a full-stack job plan. Which line should you ignore?',
      lines: [
        '“Build two or three portfolio projects with a React storefront, an Express API, and a MongoDB database.”',
        '“Publish at least one project so recruiters can try it, and link the repository.”',
        '“Skip junior roles and apply only to senior positions to save time.”',
        '“Practice explaining the trade-offs you made in your projects.”',
      ],
      flaw: 2,
      explain:
        'Senior roles expect years of production experience. A realistic entry path is junior developer, internship or apprenticeship — with portfolio evidence and clear explanations. AI career advice can sound confident while skipping the actual hiring ladder.',
    },
  },
];

const SOLO_REPORT_SCENARIO: DemoScenario = {
  text: 'It’s two days before your individual capstone presentation, and your report still lacks testing and reflection sections. How do you respond?',
  options: [
    {
      text: 'Paste AI-written paragraphs without checking them',
      score: 0.2,
      feedback: 'Unverified claims can collapse under a reviewer’s questions.',
    },
    {
      text: 'Cut nonessential scope, document what works, and prepare an honest limitations slide',
      score: 1,
      feedback: 'Focused, honest and realistic under a deadline.',
    },
    {
      text: 'Skip the presentation and hope for a passing grade',
      score: 0,
      feedback: 'You lose the chance to defend the work you shipped.',
    },
  ],
};

const INTEGRATION_SCENARIO: DemoScenario = {
  text: 'A reviewer asks: “Walk me through how your React storefront, Express API, MongoDB catalog and auth layer work together.”',
  options: [
    {
      text: '“React talks directly to MongoDB; Express is optional.”',
      score: 0,
      feedback:
        'That would expose the database and skip your server-side controls.',
    },
    {
      text: '“React sends requests to Express; Express validates the cart, checks the JWT and reads or writes the MongoDB catalog. Secrets stay on the server.”',
      score: 1,
      feedback:
        'Accurate, clear, and shows you understand every layer.',
    },
    {
      text: '“MongoDB renders the React pages, and Express stores the JWT.”',
      score: 0,
      feedback:
        'The roles are mixed up; each layer has a distinct job.',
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
      text: `During your capstone demo, a reviewer finds ${debt[0]}, the flaw you didn’t catch. The room goes quiet.`,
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
      text: 'A reviewer asks: “How did AI change your capstone process, and what did you verify?”',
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
          feedback:
            'Honest but shows no engineering judgment.',
        },
      ],
    };
  } else {
    judgeScenario = {
      text: 'A reviewer asks: “Why did you build so much by hand when AI could speed you up?”',
      options: [
        {
          text: '“AI is bad.”',
          score: 0,
          feedback: 'Dismissive, and not true in general.',
        },
        {
          text: '“I did the foundations by hand to build skill, and would use AI as a reviewed draft for boilerplate.”',
          score: 1,
          feedback:
            'Shows you weigh speed against learning and risk.',
        },
        {
          text: '“We didn’t know how.”',
          score: 0,
          feedback:
            'Misses the chance to show your reasoning.',
        },
      ],
    };
  }

  return [SOLO_REPORT_SCENARIO, INTEGRATION_SCENARIO, judgeScenario];
}
