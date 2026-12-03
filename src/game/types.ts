export type Skill =
  | 'Requirements'
  | 'Design'
  | 'Engineering'
  | 'AI Collaboration'
  | 'Communication';

export type Mode = 'hand' | 'ai';

export type Layer = 'UI' | 'API' | 'DB';

export type CompareCategory = 'manual' | 'ai' | 'both';

export interface GameState {
  level: number;
  days: number;
  quality: number;
  trust: number;
  debt: string[];
  skills: Partial<Record<Skill, number>>;
  modes: Mode[];
  caught: number;
  reviews: number;
}

export interface SprintResult {
  perf: number;
  detail: string;
}

export interface SprintOutcome {
  message: string;
  qualityDelta: number;
  trustDelta: number;
  skillValue: number;
}

export interface InterviewQuestion {
  text: string;
  answer: string;
  points: number;
  tag: string;
}

export interface AiReview {
  prompt: string;
  lines: string[];
  flaw: number;
  explain: string;
  code?: boolean;
}

export type HandGameKind = 'interview' | 'architecture' | 'build' | 'compare';

export interface Level {
  name: string;
  skill: Skill;
  icon: string;
  kind: string;
  objective: string;
  handText: string;
  aiText: string;
  flaw: string;
  handGame: HandGameKind;
  review: AiReview;
}

export interface ArchitectureItem {
  title: string;
  layer: Layer;
  why: string;
}

export interface ComparisonItem {
  title: string;
  category: CompareCategory;
  why: string;
}

export interface DemoOption {
  text: string;
  score: number;
  feedback: string;
}

export interface DemoScenario {
  text: string;
  options: DemoOption[];
}

export interface EndingResult {
  score: number;
  rank: string;
  badges: string[];
}
