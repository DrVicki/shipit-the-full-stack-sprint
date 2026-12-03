import { LEVELS, PHASES } from '../../game/data';
import type { Mode } from '../../game/types';
import { ModePicker } from '../ModePicker';
import { Panel, ScreenHeader, Tag } from '../Panel';

export function LevelIntroScreen({
  levelIndex,
  days,
  onChoose,
}: {
  levelIndex: number;
  days: number;
  onChoose: (mode: Mode) => void;
}) {
  const level = LEVELS[levelIndex];
  const phase = PHASES[levelIndex];

  return (
    <Panel className="intro-panel">
      <ScreenHeader
        eyebrow={`PHASE ${levelIndex + 1} OF 5 · ${phase.week}`}
        title={level.name}
        icon={level.icon}
        tags={[level.kind]}
      />

      <p className="phase-fullname">COURSE PHASE · {phase.fullName}</p>

      <div className="phase-brief">
        <div className="objective-box">
          <span className="objective-label">OBJECTIVE</span>
          <p>{level.objective}</p>
        </div>

        <div className="milestone-box">
          <span className="objective-label">MILESTONES</span>
          <ul className="milestone-list">
            {phase.milestones.map((milestone) => (
              <li key={milestone}>
                <span aria-hidden="true">▸</span>
                {milestone}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="intro-question">
        <h3>How will your team do this work?</h3>
        <Tag tone="yellow">{days} DAYS LEFT</Tag>
      </div>

      <ModePicker level={level} onChoose={onChoose} />

      <p className="note intro-note">
        Every phase you skip the review, technical debt gets closer to the final
        report. Every phase you do by hand, you trade time for judgment.
      </p>
    </Panel>
  );
}
