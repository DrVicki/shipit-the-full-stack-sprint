import {
  AI_COST,
  HAND_COST,
  INITIAL_DAYS,
  INITIAL_TRUST,
  LEVELS,
} from './data';
import type {
  EndingResult,
  GameState,
  Mode,
  SprintOutcome,
  SprintResult,
} from './types';

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function createInitialGame(): GameState {
  return {
    level: 0,
    days: INITIAL_DAYS,
    quality: 0,
    trust: INITIAL_TRUST,
    debt: [],
    skills: {},
    modes: [],
    caught: 0,
    reviews: 0,
  };
}

export function finishSprint(
  game: GameState,
  mode: Mode,
  result: SprintResult,
): { game: GameState; outcome: SprintOutcome } {
  const level = LEVELS[game.level];
  let qualityDelta: number;
  let skillValue: number;
  let trustDelta: number;
  let message: string;
  let caught = game.caught;
  let reviews = game.reviews;
  let debt = game.debt;

  if (mode === 'hand') {
    qualityDelta = 6 + Math.round(6 * result.perf);
    skillValue = Math.round(60 + 40 * result.perf);
    trustDelta = 4;
    message = 'You did the work yourself and sharpened the skill.';
  } else {
    reviews += 1;
    if (result.perf === 1) {
      caught += 1;
      qualityDelta = 7;
      skillValue = 55;
      trustDelta = 2;
      message = 'You saved 3 days and kept quality high by reviewing the AI.';
    } else {
      qualityDelta = 4;
      skillValue = 20;
      trustDelta = -3;
      debt = [...debt, level.flaw];
      message =
        'You saved time, but the flaw shipped. Technical debt +1. It will come back in the capstone review.';
    }
  }

  const next: GameState = {
    ...game,
    days: game.days - (mode === 'hand' ? HAND_COST : AI_COST),
    quality: Math.min(100, game.quality + qualityDelta),
    trust: clamp(game.trust + trustDelta, 0, 100),
    debt,
    skills: { ...game.skills, [level.skill]: skillValue },
    modes: [...game.modes, mode],
    caught,
    reviews,
  };

  return {
    game: next,
    outcome: {
      message,
      qualityDelta,
      trustDelta,
      skillValue,
    },
  };
}

export function finishDemo(
  game: GameState,
  totalScore: number,
  finalTrust: number,
): GameState {
  const perf = totalScore / 3;
  return {
    ...game,
    days: game.days - 3,
    quality: Math.min(100, game.quality + Math.round(12 * perf)),
    trust: clamp(finalTrust, 0, 100),
    skills: {
      ...game.skills,
      'Project Delivery': Math.round(40 + 60 * perf),
    },
    level: 7,
  };
}

const RANKS: Array<{ min: number; label: string }> = [
  { min: 1300, label: 'Full-Stack Capstone Lead 🏆' },
  { min: 1150, label: 'Production-Ready Developer ⭐' },
  { min: 950, label: 'Full-Stack Apprentice 🛠️' },
  { min: 0, label: 'Junior Builder 🌱 (keep shipping!)' },
];

export function getEnding(game: GameState): EndingResult {
  const hybridBonus =
    game.modes.includes('ai') &&
    game.modes.includes('hand') &&
    game.debt.length === 0
      ? 100
      : 0;

  const score = Math.round(
    game.quality * 10 + game.days * 10 + game.trust * 5 + hybridBonus,
  );

  const rank =
    RANKS.find((entry) => score >= entry.min)?.label ?? RANKS[3].label;
  const badges: string[] = [];

  if (game.skills['Project Delivery']) {
    badges.push('🎓 Capstone Complete');
  }
  if (game.debt.length === 0) badges.push('🛡️ Zero Tech Debt');
  if (game.modes.includes('ai') && game.modes.includes('hand')) {
    badges.push('🤝 Hybrid Engineer');
  }
  if (game.reviews > 0 && game.caught === game.reviews) {
    badges.push('🔎 Eagle-Eyed Reviewer');
  }
  if (game.modes.filter((mode) => mode === 'hand').length === LEVELS.length) {
    badges.push('✋ Craftsperson');
  }
  if (game.trust >= 85) badges.push('🏅 Mentor’s Choice');

  return { score, rank, badges };
}

export function demoTrustDelta(score: number): number {
  return Math.round(score * 20 - 8);
}
