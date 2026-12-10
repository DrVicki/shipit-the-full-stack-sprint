import { LEVELS, PHASES } from '../../game/data';
import type {
  GameState,
  Mode,
  SprintOutcome,
  SprintResult,
} from '../../game/types';
import { Panel } from '../Panel';

export function SprintCompleteScreen({
  levelIndex,
  mode,
  outcome,
  result,
  game,
  onNext,
}: {
  levelIndex: number;
  mode: Mode;
  outcome: SprintOutcome;
  result: SprintResult;
  game: GameState;
  onNext: () => void;
}) {
  const level = LEVELS[levelIndex];
  const phase = PHASES[levelIndex];

  return (
    <Panel className="complete-panel">
      <span className="complete-stamp" aria-hidden="true">
        CLEARED
      </span>

      <div className="complete-head">
        <span className="complete-icon" aria-hidden="true">
          {level.icon}
        </span>
        <div>
          <p className="eyebrow">
            {phase.module} // TECH460 // COMPLETE
          </p>
          <h2 className="complete-title">Module {levelIndex + 1} complete</h2>
        </div>
        <span className={`mode-stamp is-${mode}`}>
          {mode === 'hand' ? '✋ BY HAND' : '🤖 WITH AI'}
        </span>
      </div>

      <p className="result-message">{outcome.message}</p>
      <p className="result-detail">{result.detail}</p>

      <div className="delta-grid">
        <div className="delta">
          <span className="hud-label">QUALITY</span>
          <b className="is-good">+{outcome.qualityDelta}</b>
        </div>
        <div className="delta">
          <span className="hud-label">MENTOR TRUST</span>
          <b className={outcome.trustDelta >= 0 ? 'is-good' : 'is-bad'}>
            {outcome.trustDelta >= 0 ? '+' : ''}
            {outcome.trustDelta}
          </b>
        </div>
        <div className="delta">
          <span className="hud-label">{level.skill.toUpperCase()}</span>
          <b>{outcome.skillValue}</b>
        </div>
        <div className="delta">
          <span className="hud-label">DAYS LEFT</span>
          <b>{game.days}</b>
        </div>
      </div>

      <div className="screen-actions">
        <button type="button" className="btn btn-primary" onClick={onNext}>
          {levelIndex < LEVELS.length - 1
            ? 'Next module →'
            : 'On to Capstone Review →'}
        </button>
      </div>
    </Panel>
  );
}
