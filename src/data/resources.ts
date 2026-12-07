export interface Resource {
  slug: string;
  category: 'AI' | 'Data' | 'Product';
  title: string;
  description: string;
  format: string;
  date: string;
  includes: string[];
  kitUid?: string;
  kitScript?: string;
  kitShareUrl?: string;
}

// Add another entry here to publish another kit without changing the UI.
// VITE_* values are public embed configuration, never API keys.
export const resources: Resource[] = [
  {
    slug: 'ai-evaluation-toolkit',
    category: 'AI',
    title: 'The Practical AI Evaluation Toolkit',
    description: 'Run a small, reproducible evaluation of AI-generated retail sales analysis and see how a second review changes the answers.',
    format: 'ZIP · CSV, Excel & text',
    date: 'December 2026',
    includes: [
      'Synthetic retail sales dataset (26 records)',
      'Eight evaluation questions and a review prompt',
      'Editable Excel scorecard and worked results',
      'Reference answers, scoring guide and experiment limitations',
    ],
    kitUid: import.meta.env.VITE_KIT_AI_EVALUATION_UID,
    kitScript: import.meta.env.VITE_KIT_AI_EVALUATION_SCRIPT,
    kitShareUrl: import.meta.env.VITE_KIT_AI_EVALUATION_URL,
  },
];
