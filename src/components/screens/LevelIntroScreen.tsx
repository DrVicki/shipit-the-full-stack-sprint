import { LEVELS, PHASES } from '../../game/data';
import { COURSE_MODULES } from '../../game/syllabus';
import type { Mode } from '../../game/types';
import { ModePicker } from '../ModePicker';
import { Panel, ScreenHeader, Tag } from '../Panel';

export function LevelIntroScreen({
  levelIndex,
  days,
  onChoose,
  onOpenMap,
}: {
  levelIndex: number;
  days: number;
  onChoose: (mode: Mode) => void;
  onOpenMap: () => void;
}) {
  const level = LEVELS[levelIndex];
  const phase = PHASES[levelIndex];
  const syllabus = COURSE_MODULES[levelIndex];
  const practiceCount = syllabus.practiceGroups.reduce(
    (sum, group) => sum + group.practices.length,
    0,
  );
  const assignmentCount =
    syllabus.discussions.length +
    practiceCount +
    (syllabus.project ? 1 : 0) +
    (syllabus.career ? 1 : 0) +
    (syllabus.capstone ? 1 : 0);

  return (
    <Panel className="intro-panel">
      <ScreenHeader
        eyebrow={`${phase.module} OF ${PHASES.length} · TECH460`}
        title={level.name}
        icon={level.icon}
        tags={[level.kind]}
      />

      <p className="phase-fullname">TECH460 MODULE · {phase.fullName}</p>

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

      <div className="intro-assignments">
        <div className="intro-assignments-top">
          <span className="objective-label">SYLLABUS ASSIGNMENTS</span>
          <span className="assignment-due">DUE {syllabus.due}</span>
        </div>
        <div className="assignment-chips">
          {syllabus.discussions.map((discussion) => (
            <span className="assignment-chip" key={discussion.name}>
              {discussion.name}
              <b>
                {discussion.points === null
                  ? 'Orientation'
                  : `${discussion.points} pts`}
              </b>
            </span>
          ))}
          {practiceCount > 0 ? (
            <span className="assignment-chip">
              Practices
              <b>{practiceCount} items</b>
            </span>
          ) : null}
          {syllabus.project ? (
            <span className="assignment-chip">
              Course Project
              <b>{syllabus.project.points} pts</b>
            </span>
          ) : null}
          {syllabus.career ? (
            <span className="assignment-chip">
              Career Explorer
              <b>{syllabus.career.points} pts</b>
            </span>
          ) : null}
          {syllabus.capstone ? (
            <span className="assignment-chip">
              Capstone
              <b>Report + demo</b>
            </span>
          ) : null}
        </div>
        <div className="intro-assignment-foot">
          <span>
            {assignmentCount} assignment{assignmentCount === 1 ? '' : 's'} ·{' '}
            {syllabus.readings}
          </span>
          <button type="button" className="map-link" onClick={onOpenMap}>
            Open full course map →
          </button>
        </div>
      </div>

      <div className="intro-question">
        <h3>How will you do this work?</h3>
        <Tag tone="yellow">{days} DAYS LEFT</Tag>
      </div>

      <ModePicker level={level} onChoose={onChoose} />

      <p className="note intro-note">
        Every module you skip the review, technical debt gets closer to the
        capstone report. Every module you do by hand, you trade time for
        judgment.
      </p>
    </Panel>
  );
}
