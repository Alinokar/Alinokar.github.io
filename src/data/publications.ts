export type Publication = {
  id: string;
  title: string;
  authors: string[]; // "First Last"; the site owner is bolded automatically
  venue: string;
  publisher?: string;
  type: 'Journal article' | 'Conference paper';
  year: number;
  month: number;
  note?: string;
  doi?: string; // bare DOI, without https://doi.org/
  url?: string; // publisher or conference page
  pdf?: string; // PLACEHOLDER: add a path under /public/papers/ or a URL when you have a PDF
  code?: string; // PLACEHOLDER: add a repository URL when available
};

const ICISE = '12th International Conference on Industrial and Systems Engineering (ICISE 2026)';

export const publications: Publication[] = [
  {
    id: 'nokar2026hybrid',
    title: 'Hybrid Deep Learning Architectures for Multi-Target Bitcoin Forecasting and Algorithmic Trading: A Comparative Study of Attention-Based Models with Mamdani Fuzzy Inference',
    authors: ['Ali Nokar', 'Zahra Ebrahiminezhad', 'Ali Yeganeh'],
    venue: 'Applied Artificial Intelligence',
    publisher: 'Taylor & Francis',
    type: 'Journal article',
    year: 2026,
    month: 6,
    doi: '10.1080/08839514.2026.2684165',
  },
  {
    id: 'nokar2026combination',
    title: 'A Data-Driven Framework for Combination Meal Design in Fast-Food Restaurants Using Market Basket Analysis and Association Rule Mining',
    authors: ['Ali Nokar', 'Amirmohammad Khani', 'Seyedeh Arefeh Madani-Talab', 'Hamidreza Koosha'],
    venue: ICISE,
    type: 'Conference paper',
    year: 2026,
    month: 9,
    note: 'Presented at ICISE 2026.',
    url: 'https://icise.um.ac.ir/fa/Home/Article/4f0dd146-c57e-4007-bb5f-966a682b9472',
  },
  {
    id: 'nokar2026signal',
    title: 'Demand-Weighted Signal Timing for Over-Saturated Intersections via Integrated Discrete-Event Simulation and Convex Optimization: A Case Study of Ahmadabad Intersection, Mashhad',
    authors: ['Ali Nokar'],
    venue: ICISE,
    type: 'Conference paper',
    year: 2026,
    month: 9,
    note: 'Accepted for publication and presentation; presented at ICISE 2026.',
    url: 'https://icise.um.ac.ir/fa/Home/Article/64eaaa70-a0f7-4885-a833-b1de9b58f198',
  },
];
