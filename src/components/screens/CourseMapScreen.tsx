import { COURSE_MODULES, COURSE_GRADE_SCALE, COURSE_GRADE_WEIGHTS, COURSE_TOTAL_POINTS } from '../../game/syllabus';
import { Panel, ScreenHeader, Tag } from '../Panel';

function pointLabel(points: number | null, fallback = 'Required') {
  return points === null ? fallback : `${points} pts`;
}

export function CourseMapScreen({
  currentLevel,
  onBack,
}: {
  currentLevel: number;
  onBack: () => void;
}) {
  const totalPractices = COURSE_MODULES.reduce(
    (sum, module) =>
      sum +
      module.practiceGroups.reduce(
        (groupSum, group) => groupSum + group.practices.length,
        0,
      ),
    0,
  );
  const totalAssignments = COURSE_MODULES.reduce((sum, module) => {
    const practices = module.practiceGroups.reduce(
      (groupSum, group) => groupSum + group.practices.length,
      0,
    );
    return (
      sum +
      module.discussions.length +
      practices +
      (module.project ? 1 : 0) +
      (module.career ? 1 : 0) +
      (module.capstone ? 1 : 0)
    );
  }, 0);
  const gradedDiscussions = COURSE_MODULES.reduce(
    (sum, module) =>
      sum + module.discussions.filter((discussion) => discussion.points).length,
    0,
  );

  return (
    <div className="course-map-screen">
      <Panel className="course-map-hero">
        <ScreenHeader
          eyebrow="TECH460 · SYLLABUS MAP"
          title="The whole course. One sprint."
          icon="🗺️"
          tags={['8 MODULES', '1,000 POINTS', 'ALL ASSIGNMENTS']}
        />
        <p className="map-lede">
          Every graded discussion, practice, course-project milestone, the
          Career Explorer Activity and the capstone report and presentation from
          the TECH460 assignment schedule. Use this map to see exactly where
          each game module sits in the course and in the individual BookNook
          capstone.
        </p>
        <div className="map-stat-grid" aria-label="Course map totals">
          <div className="map-stat">
            <b>08</b>
            <span>MODULES</span>
          </div>
          <div className="map-stat">
            <b>{String(totalAssignments).padStart(3, '0')}</b>
            <span>ASSIGNMENT ITEMS</span>
          </div>
          <div className="map-stat">
            <b>{String(totalPractices).padStart(2, '0')}</b>
            <span>PRACTICES</span>
          </div>
          <div className="map-stat">
            <b>{gradedDiscussions}</b>
            <span>GRADED DISCUSSIONS</span>
          </div>
          <div className="map-stat">
            <b>{COURSE_TOTAL_POINTS.toLocaleString()}</b>
            <span>COURSE POINTS</span>
          </div>
        </div>
      </Panel>

      <div className="course-weight-grid" aria-label="Course grade weights">
        {COURSE_GRADE_WEIGHTS.map((weight) => (
          <div className="course-weight" key={weight.name}>
            <span className="hud-label">{weight.name.toUpperCase()}</span>
            <b>{weight.points} pts</b>
            <span>{weight.weight}</span>
            <small>{weight.detail}</small>
          </div>
        ))}
      </div>

      <div className="course-map-modules">
        {COURSE_MODULES.map((module, index) => {
          const practiceCount = module.practiceGroups.reduce(
            (sum, group) => sum + group.practices.length,
            0,
          );
          const assignmentCount =
            module.discussions.length +
            practiceCount +
            (module.project ? 1 : 0) +
            (module.career ? 1 : 0) +
            (module.capstone ? 1 : 0);
          const status =
            index < currentLevel
              ? 'complete'
              : index === currentLevel
                ? 'current'
                : 'locked';

          return (
            <details
              className={`course-module is-${status}`}
              key={module.number}
              open={index === currentLevel}
            >
              <summary>
                <span className="course-module-code">M{module.number}</span>
                <span className="course-module-heading">
                  <b>{module.topic}</b>
                  <small>
                    {module.co} · {module.due} · {assignmentCount} assignment
                    {assignmentCount === 1 ? '' : 's'}
                  </small>
                </span>
                <span className="course-module-status">
                  {status === 'complete'
                    ? 'CLEARED'
                    : status === 'current'
                      ? 'CURRENT'
                      : 'LOCKED'}
                </span>
                <span className="course-module-open" aria-hidden="true">
                  ▾
                </span>
              </summary>

              <div className="course-module-body">
                <div className="course-meta-grid">
                  <div>
                    <span>READINGS</span>
                    <b>{module.readings}</b>
                  </div>
                  <div>
                    <span>COURSE OBJECTIVE</span>
                    <b>{module.co}</b>
                  </div>
                  <div>
                    <span>DUE</span>
                    <b>{module.due}</b>
                  </div>
                </div>

                <div className="course-assignment-block">
                  <div className="course-block-head">
                    <h4>Discussions</h4>
                    <Tag tone="cyan">{module.discussions.length}</Tag>
                  </div>
                  <ul className="assignment-list">
                    {module.discussions.map((discussion) => (
                      <li key={discussion.name}>
                        <span className="assignment-check" aria-hidden="true">
                          ◈
                        </span>
                        <span className="assignment-name">
                          {discussion.name}
                          <small>{discussion.note}</small>
                        </span>
                        <span className="assignment-points">
                          {pointLabel(discussion.points, 'Orientation')}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {module.project ? (
                  <div className="course-deliverable">
                    <div>
                      <span className="hud-label">COURSE PROJECT</span>
                      <b>{module.project.name}</b>
                      <small>{module.project.note}</small>
                    </div>
                    <Tag tone="yellow">{pointLabel(module.project.points)}</Tag>
                  </div>
                ) : null}

                {module.career ? (
                  <div className="course-deliverable">
                    <div>
                      <span className="hud-label">CAREER EXPLORER</span>
                      <b>{module.career.name}</b>
                      <small>{module.career.note}</small>
                    </div>
                    <Tag tone="magenta">{pointLabel(module.career.points)}</Tag>
                  </div>
                ) : null}

                {module.capstone ? (
                  <div className="course-deliverable">
                    <div>
                      <span className="hud-label">CAPSTONE</span>
                      <b>{module.capstone.name}</b>
                      <small>{module.capstone.note}</small>
                    </div>
                    <Tag tone="green">Required</Tag>
                  </div>
                ) : null}

                <div className="course-assignment-block course-practice-block">
                  <div className="course-block-head">
                    <h4>Practices</h4>
                    <Tag tone="green">{practiceCount}</Tag>
                    <span className="practice-points">
                      Part of 500 pts across Modules 1–6
                    </span>
                  </div>
                  {practiceCount === 0 ? (
                    <p className="practice-empty">
                      No practice sets are scheduled in this module.
                    </p>
                  ) : (
                    <div className="practice-groups">
                      {module.practiceGroups.map((group) => (
                        <div className="practice-group" key={group.lesson}>
                          <h5>{group.lesson}</h5>
                          <ul className="assignment-list">
                            {group.practices.map((practice, practiceIndex) => (
                              <li
                                key={`${group.lesson}-${practiceIndex}-${practice}`}
                              >
                                <span
                                  className="assignment-check"
                                  aria-hidden="true"
                                >
                                  ✎
                                </span>
                                <span className="assignment-name">
                                  {practice}
                                </span>
                                <span className="assignment-points">
                                  Practice
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </details>
          );
        })}
      </div>

      <Panel className="gradebook-panel">
        <h3 className="panel-title">📊 COURSE GRADEBOOK</h3>
        <p className="note">
          The game maps to the syllabus point structure; it does not replace the
          actual MySkillSphere gradebook. Every graded category is represented.
        </p>
        <div className="gradebook-table-wrap">
          <table className="gradebook-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Details</th>
                <th>Points</th>
                <th>Weight</th>
              </tr>
            </thead>
            <tbody>
              {COURSE_GRADE_WEIGHTS.map((weight) => (
                <tr key={weight.name}>
                  <td>{weight.name}</td>
                  <td>{weight.detail}</td>
                  <td>{weight.points}</td>
                  <td>{weight.weight}</td>
                </tr>
              ))}
              <tr className="gradebook-total">
                <td>Total</td>
                <td>All course requirements</td>
                <td>{COURSE_TOTAL_POINTS.toLocaleString()}</td>
                <td>100%</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="grade-scale">
          {COURSE_GRADE_SCALE.map((grade) => (
            <div className="grade-scale-item" key={grade.grade}>
              <b>{grade.grade}</b>
              <span>{grade.range}</span>
              <small>{grade.percent}</small>
            </div>
          ))}
        </div>
      </Panel>

      <div className="course-map-actions">
        <button type="button" className="btn btn-primary btn-xl" onClick={onBack}>
          ← Back to the sprint
        </button>
        <p className="note">
          Course map transcribed from the attached TECH460 syllabus assignment
          schedule. Due dates follow the 2026 schedule.
        </p>
      </div>
    </div>
  );
}
