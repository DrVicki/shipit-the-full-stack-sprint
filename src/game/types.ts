export type Skill =
  | 'HTML & CSS'
  | 'JavaScript'
  | 'React'
  | 'Node & Express'
  | 'MongoDB'
  | 'Auth & Security'
  | 'Career Readiness'
  | 'Project Delivery';

export type Mode = 'hand' | 'ai';

export type Layer = 'UI' | 'API' | 'DB';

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

export interface AiReview {
  prompt: string;
  lines: string[];
  flaw: number;
  explain: string;
  code?: boolean;
}

export interface QuizOption {
  text: string;
  correct: boolean;
  feedback: string;
}

export interface QuizQuestion {
  prompt: string;
  code?: string[];
  options: QuizOption[];
  explain: string;
}

export type HandGameKind = 'architecture' | 'quiz';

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
  quiz?: QuizQuestion[];
  review: AiReview;
}

export interface ArchitectureItem {
  title: string;
  layer: Layer;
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

export interface SyllabusDiscussion {
  name: string;
  points: number | null;
  note: string;
}

export interface PracticeGroup {
  lesson: string;
  practices: string[];
}

export interface SyllabusDeliverable {
  name: string;
  points: number | null;
  note: string;
}

export interface CourseModule {
  number: number;
  topic: string;
  co: string;
  due: string;
  readings: string;
  discussions: SyllabusDiscussion[];
  practiceGroups: PracticeGroup[];
  project?: SyllabusDeliverable;
  career?: SyllabusDeliverable;
  capstone?: SyllabusDeliverable;
}
