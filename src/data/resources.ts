export interface Resource {
  slug: string;
  category: 'Data analytics' | 'Data engineering' | 'Artificial Intelligence' | 'AI evaluation' | 'Product management' | 'Software development' | 'Business automation' | 'Professional development';
  title: string;
  description: string;
  format: string;
  date: string;
  includes: string[];
  preview?: { src: string; alt: string };
  attribution?: string;
  kitUid?: string;
  kitScript?: string;
  kitShareUrl?: string;
}

// Add another entry here to publish another kit without changing the UI.
// VITE_* values are public embed configuration, never API keys.
export const resources: Resource[] = [
  {
    slug: 'ai-evaluation-toolkit',
    category: 'Artificial Intelligence',
    title: 'The Practical AI Evaluation Toolkit',
    description: 'A free, reproducible experiment for evaluating AI-generated business analysis using a synthetic retail sales dataset, standardized prompts, an editable evaluation workbook and reference answers.',
    format: 'ZIP · CSV, Excel & text',
    date: 'December 2026',
    includes: [
      'Synthetic retail sales dataset (26 records)',
      'Eight evaluation questions and a review prompt',
      'Editable Excel scorecard and worked results',
      'Reference answers, scoring guide and experiment limitations',
    ],
    attribution: 'Independent experiment by Tobi Oladimeji · Data, Made Simple',
    kitUid: import.meta.env.VITE_KIT_AI_EVALUATION_UID,
    kitScript: import.meta.env.VITE_KIT_AI_EVALUATION_SCRIPT,
    kitShareUrl: import.meta.env.VITE_KIT_AI_EVALUATION_URL,
  },
];
