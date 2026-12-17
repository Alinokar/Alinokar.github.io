// Content taken from Ali_Nokar_CV.pdf. Edit here; the home page, /cv and search all read this file.
export const summary = [
  'I am an M.Sc. student in Industrial Engineering (Optimization Methods) at the University of Tehran. Before this, I graduated in Industrial and Systems Engineering from Ferdowsi University of Mashhad, ranking 2nd in my cohort. My research connects classical operations research with data-driven optimization and artificial intelligence. My main interest is optimization under uncertainty—specifically robust, adjustable robust, and distributionally robust optimization—applied to real engineering decisions.',
  'So far I have developed deep learning frameworks for time series forecasting, and combined data mining, simulation and mathematical optimization on urban traffic and restaurant menu design problems. I have a first-author journal paper in Applied Artificial Intelligence and two conference papers, and I served as head of the Ideation and Documentation committees of my university\u2019s Industrial Engineering Scientific Association.',
];

export const interests = [
  { title: 'Data-driven optimization', text: 'Integrating empirical data and statistical models directly into optimization frameworks to make reliable decisions under real-world uncertainty.' },
  { title: 'Robust optimization (RO)', text: 'Decisions that remain feasible for every realization of the uncertain parameters inside a defined uncertainty set.' },
  { title: 'Adjustable robust optimization (ARO)', text: 'Robust models in which some decisions can adapt after the uncertainty is revealed, which reduces over-conservatism.' },
  { title: 'Distributionally robust optimization (DRO)', text: 'Decisions that hedge against the worst probability distribution within an ambiguity set built from data.' },
  { title: 'Deep learning', text: 'Attention-based deep neural networks that automatically learn complex patterns from data for prediction and decision-making.' },
  {title: 'Data mining & transactional analytics', text: 'Market basket analysis, association rules, and recommendation models applied to real-world retail and fast-food transactional data.'},
  { title: 'Simulation-based & convex optimization', text: 'Integrating discrete-event simulation (DES) with convex optimization to solve complex stochastic problems.' },
];

export const education = [
  {
    degree: 'Master of Science (M.Sc.) in Industrial and Systems Engineering (Optimization Methods)',
    school: 'University of Tehran',
    period: 'Oct 2026 \u2013 Present',
    gpa: '-',
    notes: [
      'Granted direct admission to the Master of Science (M.Sc.) program in Industrial Engineering (Optimization Methods)'
    ],

  },
  {
    degree: 'Bachelor of Science (B.Sc.) in Industrial and Systems Engineering',
    school: 'Ferdowsi University of Mashhad',
    period: 'Sep 2022 \u2013 Sep 2026',
    gpa: '18.99/20',
    notes: [
      'Activities and societies: Head of Ideation & Documentation Committees at Scientific Association of Industrial Engineering, Ferdowsi University of Mashhad',
      'Academic Standing: Graduated ranked 2nd in the cohort.',
      'Publications: Authored a first-author journal paper in Applied Artificial Intelligence and presented 2 papers at ICISE 2026.',
      'Honors: 7th place at National Scientific Student Olympiad | Ranked 80th in the Master’s Entrance Exam',
      'Core Coursework: Operations Research, Mathematical Modeling, Machine Learning, Data Mining.',
    ],
  },
];

export const experience = [
    {
    role: 'Graduate Teaching Assistant',
    org: 'Ferdowsi University of Mashhad',
    period: 'Oct 2026 \u2013 Present',
    courses: [
      { course: 'Data Mining', term: 'Fall 2026', instructor: 'Dr. Hamidreza Koosha' },
    ],
    bullets: [] as { head: string; text: string }[],
  },

  {
    role: 'Undergraduate Teaching Assistant',
    org: 'Ferdowsi University of Mashhad',
    period: 'Feb 2024 \u2013 Feb 2026',
    courses: [
      { course: 'Operations Research I', term: 'Fall 2025', instructor: 'Prof. Majid Salari' },
      { course: 'Statistical Quality Control (SQC)', term: 'Spring 2025', instructor: 'Dr. Ali Yeganeh' },
      { course: 'Engineering Statistics', term: 'Spring 2025', instructor: 'Dr. Alireza Shademan' },
      { course: 'Engineering Economy', term: 'Spring 2024', instructor: 'Dr. Hamidreza Koosha' },
    ],
    bullets: [] as { head: string; text: string }[],
  },
  {
    role: 'Internship',
    org: 'Shahr Babana Co.',
    period: 'Jul 2025 \u2013 Sep 2025',
    courses: [],
    bullets: [
      { head: 'Purchasing and inventory analysis', text: 'Analyzed purchasing data, warehouse inventory levels and procurement costs with Excel and Power BI to help draft monthly purchasing plans based on market data.' },
      { head: 'Market and competitor research', text: 'Researched the market and competitors to evaluate consumer trends and product demand.' },
      { head: 'Supply chain and operations exposure', text: 'Gained practical familiarity with production planning, warehousing and procurement through site visits to production lines, storage facilities and suppliers.' },
      { head: 'Standards and compliance', text: 'Became familiar with food safety standards (HACCP) and operating protocols across production and the supply chain.' },
    ],
  },
];

export const certificates = [
  { name: 'Machine Learning with Python', issuer: 'IBM' },
  { name: 'Supervised Machine Learning: Regression and Classification', issuer: 'DeepLearning.AI, Coursera, Stanford CPD, UVM' },
];

export const skills = [
  { group: 'Programming Languages', items: ['Python (Pyomo, Pandas, NumPy, Scikit-Learn)'] },
  { group: 'Optimization under Uncertainty', items: ['Stochastic Optimization'] },
  { group: 'Data Analytics & BI', items: ['Power BI', 'Microsoft Excel', 'Data Mining', 'Data Storytelling', 'Market Basket Analysis'] },
  { group: 'Deterministic Optimization', items: ['LINGO', 'Linear Optimization', 'Convex Optimization', 'Non-Linear Optimization', 'Mixed-Integer Optimization'] },
  { group: 'Machine Learning', items: ['Deep Learning', 'Time-Series Forecasting', 'Supervised & Unsupervised Learning'] },
  { group: 'Database Management', items: ['SQL', 'Microsoft Access'] },
];

export const awards = [
  { title: 'Granted direct admission to the Master of Science (M.Sc.) program in Industrial Engineering (Optimization Methods) at both the University of Tehran and Ferdowsi University of Mashhad.', date: 'Oct 2026' },
  { title: '7th place, National Scientific Student Olympiad of Industrial Engineering and Systems', org: 'National Organization of Educational Testing (Sanjesh)', date: 'Oct 2026' },
  { title: 'Ranked 2nd among top undergraduate students in Industrial and Systems Engineering', org: 'Ferdowsi University of Mashhad', date: 'May 2026' },
  { title: '16th place, National Scientific Student Olympiad of Industrial Engineering and Systems', org: 'National Organization of Educational Testing (Sanjesh)', date: 'Oct 2025' },
];

export const volunteering = [
  {
    org: 'Scientific Association of Industrial Engineering, Ferdowsi University of Mashhad',
    role: 'Committee Member',
    period: 'Oct 2023 \u2013 Feb 2025',
    items: [
      { role: 'Head of Ideation Committee', term: 'Spring 2024' },
      { role: 'Head of Documentation Committee', term: 'Fall 2023' },
    ],
  },
];
