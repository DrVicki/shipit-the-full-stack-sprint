import { useState } from 'react';
import { sfx } from '../../game/audio';
import { BUILD_STEPS } from '../../game/data';
import type { SprintResult } from '../../game/types';
import { Panel, ScreenHeader, Tag } from '../Panel';

function shuffle(items: number[]): number[] {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

export function BuildPipelineGame({
  onDone,
}: {
  onDone: (result: SprintResult) => void;
}) {
  const [order] = useState<number[]>(() =>
    shuffle(BUILD_STEPS.map((_, index) => index)),
  );
  const [next, setNext] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [shake, setShake] = useState<number | null>(null);

  const clickStep = (stepIndex: number) => {
    if (stepIndex === next) {
      setNext(next + 1);
      sfx.click();
      return;
    }

    setMistakes((count) => count + 1);
    setShake(stepIndex);
    sfx.error();
    window.setTimeout(() => setShake(null), 380);
  };

  const submit = () => {
    const perf = Math.max(0, 1 - mistakes * 0.25);
    onDone({
      perf,
      detail: `${mistakes} wrong move${mistakes === 1 ? '' : 's'}. Prompt first, then generate, then wire MongoDB, validate input, test the full flow, publish. AI generates quickly, but every layer still has to be connected and verified.`,
    });
  };

  const remaining = order.filter((stepIndex) => stepIndex >= next);

  return (
    <Panel className="build-panel">
      <ScreenHeader
        eyebrow="PHASE 3 // AI BUILD"
        title="Prompt-to-publish pipeline"
        icon="🤖"
        tags={['6 STEPS', 'PROMPT → PUBLISH']}
      />

      <p className="prompt">
        Click the steps in the order a full-stack developer should do them. The
        AI can generate fast — you still have to connect and verify every layer.
      </p>

      <div className="build-status">
        <span className="hud-label">WRONG MOVES</span>
        <Tag tone={mistakes > 0 ? 'magenta' : 'default'}>
          {mistakes === 0
            ? 'NONE YET'
            : `${mistakes} MOVE${mistakes === 1 ? '' : 'S'}`}
        </Tag>
        <span className="build-progress">
          {next}/{BUILD_STEPS.length} STEPS DONE
        </span>
      </div>

      <div className="pipeline">
        {Array.from({ length: next }, (_, index) => (
          <div className="pipeline-row is-done" key={index}>
            <span className="pipeline-num">{index + 1}</span>
            <span className="pipeline-text">{BUILD_STEPS[index]}</span>
            <span className="pipeline-check" aria-hidden="true">
              ✓
            </span>
          </div>
        ))}
      </div>

      {next < BUILD_STEPS.length ? (
        <div className="option-list pipeline-options">
          {remaining.map((stepIndex) => (
            <button
              type="button"
              key={stepIndex}
              className={`option ${shake === stepIndex ? 'is-shaking' : ''}`}
              onClick={() => clickStep(stepIndex)}
            >
              <span className="option-key">›</span>
              <span className="option-text">{BUILD_STEPS[stepIndex]}</span>
            </button>
          ))}
        </div>
      ) : (
        <div className="screen-actions">
          <button type="button" className="btn btn-primary" onClick={submit}>
            Continue →
          </button>
        </div>
      )}
    </Panel>
  );
}
