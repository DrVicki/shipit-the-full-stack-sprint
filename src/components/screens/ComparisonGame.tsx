import { useState } from 'react';
import { sfx } from '../../game/audio';
import { COMPARISON_ITEMS } from '../../game/data';
import type { CompareCategory, SprintResult } from '../../game/types';
import { Panel, ScreenHeader, Tag } from '../Panel';

const CATEGORY_LABEL: Record<CompareCategory, string> = {
  manual: 'MANUAL',
  ai: 'AI STUDIO',
  both: 'BOTH',
};

function cycleCategory(current: CompareCategory | null): CompareCategory {
  if (current === null || current === 'both') return 'manual';
  if (current === 'manual') return 'ai';
  return 'both';
}

export function ComparisonGame({
  onDone,
}: {
  onDone: (result: SprintResult) => void;
}) {
  const [picks, setPicks] = useState<Array<CompareCategory | null>>(() =>
    COMPARISON_ITEMS.map(() => null),
  );
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);

  const incomplete = picks.some((pick) => pick === null);

  const cycle = (index: number) => {
    setPicks((previous) =>
      previous.map((pick, itemIndex) =>
        itemIndex === index ? cycleCategory(pick) : pick,
      ),
    );
    sfx.click();
  };

  const check = () => {
    const correct = COMPARISON_ITEMS.filter(
      (item, index) => picks[index] === item.category,
    ).length;
    setScore(correct);
    setChecked(true);
    if (correct >= 5) sfx.success();
    else sfx.error();
  };

  const submit = () => {
    onDone({
      perf: score / 6,
      detail: `You placed ${score}/6 tasks correctly. Manual coding gives control; AI studio gives speed; production work needs both — generate, then review, secure and document.`,
    });
  };

  return (
    <Panel className="comparison-panel">
      <ScreenHeader
        eyebrow="PHASE 4 // EDIT & COMPARE"
        title="Manual vs AI studio"
        icon="🛠️"
        tags={['6 TASKS', 'WEEK 5']}
      />

      <p className="prompt">
        Cycle each task into where it belongs: <b>manual coding</b>,{' '}
        <b>AI studio</b>, or <b>both</b>. Then check your comparison.
      </p>

      <div className="layer-legend compare-legend" aria-label="Comparison categories">
        <span className="layer-pill compare-pill compare-manual">MANUAL</span>
        <span className="layer-desc">you write it</span>
        <span className="layer-pill compare-pill compare-ai">AI STUDIO</span>
        <span className="layer-desc">you prompt it</span>
        <span className="layer-pill compare-pill compare-both">BOTH</span>
        <span className="layer-desc">generate + review</span>
      </div>

      <div className="arch-list">
        {COMPARISON_ITEMS.map((item, index) => {
          const pick = picks[index];
          const isCorrect = checked && pick === item.category;
          const isWrong = checked && pick !== item.category;

          return (
            <div
              className={`arch-row ${isCorrect ? 'is-correct' : ''} ${isWrong ? 'is-wrong' : ''}`}
              key={item.title}
            >
              <div className="arch-info">
                <span className="arch-name">{item.title}</span>
                {checked ? (
                  <span className="arch-why">
                    <Tag tone={isCorrect ? 'green' : 'magenta'}>
                      {isCorrect
                        ? 'CORRECT'
                        : `SHOULD BE ${CATEGORY_LABEL[item.category]}`}
                    </Tag>
                    {item.why}
                  </span>
                ) : null}
              </div>
              <button
                type="button"
                className={`layer-pill compare-pill compare-button ${pick ? `compare-${pick}` : 'compare-empty'}`}
                onClick={() => cycle(index)}
                disabled={checked}
                aria-label={`${item.title}: ${pick ? CATEGORY_LABEL[pick] : 'not assigned'}. Click to cycle category.`}
              >
                {pick ? CATEGORY_LABEL[pick] : '? PICK'}
              </button>
            </div>
          );
        })}
      </div>

      <div className="screen-actions">
        {checked ? (
          <button type="button" className="btn btn-primary" onClick={submit}>
            Continue →
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-primary"
            onClick={check}
            disabled={incomplete}
          >
            Check my comparison
          </button>
        )}
        {!checked && incomplete ? (
          <span className="note">Assign all six tasks first.</span>
        ) : null}
      </div>
    </Panel>
  );
}
