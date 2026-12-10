import { AI_COST, HAND_COST } from '../game/data';
import type { Level, Mode } from '../game/types';

export function ModePicker({
  level,
  onChoose,
}: {
  level: Level;
  onChoose: (mode: Mode) => void;
}) {
  return (
    <div className="mode-grid">
      <button
        type="button"
        className="mode-card mode-hand"
        onClick={() => onChoose('hand')}
      >
        <span className="mode-top">
          <span className="mode-icon" aria-hidden="true">
            ✋
          </span>
          <span className="mode-cost">{HAND_COST} DAYS</span>
        </span>
        <span className="mode-name">MANUAL CODE</span>
        <span className="mode-desc">{level.handText}</span>
        <span className="mode-note">
          Slower, but you build control, judgment and a result you can explain.
        </span>
        <span className="mode-cta">CODE IT YOURSELF →</span>
      </button>

      <button
        type="button"
        className="mode-card mode-ai"
        onClick={() => onChoose('ai')}
      >
        <span className="mode-top">
          <span className="mode-icon" aria-hidden="true">
            🤖
          </span>
          <span className="mode-cost">{AI_COST} DAYS</span>
        </span>
        <span className="mode-name">AI STUDIO</span>
        <span className="mode-desc">{level.aiText}</span>
        <span className="mode-note">
          Fast, but the AI draft hides a flaw. Catch it, or it ships as
          technical debt.
        </span>
        <span className="mode-cta">PROMPT THE AI →</span>
      </button>
    </div>
  );
}
