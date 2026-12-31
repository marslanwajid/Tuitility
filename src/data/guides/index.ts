import math from './math.json';
import finance from './finance.json';
import health from './health.json';
import science from './science.json';
import utility from './utility.json';
import knowledge from './knowledge.json';
import related from './related.json';

export interface ToolGuide {
  title: string;
  h1?: string;
  description: string;
  keywords: string[];
  summary: string;
  aboutHeading: string;
  overview: string[];
  howToHeading: string;
  howTo: string[];
  exampleHeading: string;
  example: string[];
  featuresHeading: string;
  features: string[];
  tipsHeading: string;
  tips: string[];
  faqHeading: string;
  faqs: { question: string; answer: string }[];
}

const GUIDES: Record<string, ToolGuide> = {
  ...(math as Record<string, ToolGuide>),
  ...(finance as Record<string, ToolGuide>),
  ...(health as Record<string, ToolGuide>),
  ...(science as Record<string, ToolGuide>),
  ...(utility as Record<string, ToolGuide>),
  ...(knowledge as Record<string, ToolGuide>),
};

const RELATED: Record<string, string[]> = related as Record<string, string[]>;

const normalize = (path: string = '/') => (path.length > 1 ? path.replace(/\/$/, '') : path);

export const getToolGuide = (path: string): ToolGuide | null => GUIDES[normalize(path)] || null;

export const getRelatedToolPaths = (path: string): string[] => RELATED[normalize(path)] || [];

export const getAllGuidePaths = (): string[] => Object.keys(GUIDES);
