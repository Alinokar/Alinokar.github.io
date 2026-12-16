// Single source of truth for profile details, navigation and optional services.
// Empty strings mean "not configured yet": the related UI is hidden or falls back gracefully.
export const site = {
  name: 'Ali Nokar',
  title: 'Ali Nokar | Optimization under uncertainty and machine learning',
  description:
    'Academic and technical portfolio of Ali Nokar, an Industrial and Systems Engineering graduate working on data-driven optimization, optimization under uncertainty and machine learning.',
  lede: 'I study how to make good decisions when data are uncertain, combining operations research, data-driven optimization and machine learning.',
  affiliation: 'B.Sc. in Industrial and Systems Engineering, Ferdowsi University of Mashhad',
  email: 'Ali.nokar04@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/ali-nokar-1a1999291',
    github: '', // PLACEHOLDER: e.g. https://github.com/your-username
    scholar: '', // PLACEHOLDER: Google Scholar profile URL
    orcid: '', // PLACEHOLDER: e.g. https://orcid.org/0000-0000-0000-0000
  },
  // Put your PDF at public/cv/Ali_Nokar_CV.pdf. The download button appears only when the file exists.
  cvPdf: '/cv/Ali_Nokar_CV.pdf',
  services: {
    formspree: '', // Formspree form ID, e.g. 'xyzabcde'. Empty = show email instead of a form.
    goatcounter: '', // GoatCounter site code. Empty = no analytics.
    giscus: { repo: '', repoId: '', category: '', categoryId: '' }, // Empty = no comments.
  },
};

export type NavItem = { label: string; href: string };
export type NavGroup = { label: string; items: NavItem[] };

export const nav: (NavItem | NavGroup)[] = [
  { label: 'About', href: '/' },
  {
    label: 'Research',
    items: [
      { label: 'Research interests', href: '/research/' },
      { label: 'Publications', href: '/publications/' },
      { label: 'Collaboration', href: '/research/#collaboration' },
    ],
  },
  {
    label: 'Projects',
    items: [
      { label: 'All projects', href: '/projects/' },
      { label: 'Optimization playground', href: '/playground/' },
    ],
  },
  { label: 'Notes', href: '/notes/' },
  { label: 'Contact', href: '/#contact' },
];

// Home page sections, in the same order as the CV (plus Research interests, Notes and Contact).
export const homeSections = [
  { id: 'about', label: 'About' },
  { id: 'research', label: 'Research interests' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'publications', label: 'Publications' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'awards', label: 'Honors & Awards' },
  { id: 'volunteering', label: 'Voluntary Experience' },
  { id: 'notes', label: 'Notes' },
  { id: 'contact', label: 'Contact' },
];
