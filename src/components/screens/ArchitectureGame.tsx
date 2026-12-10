import { useState } from 'react';
import { sfx } from '../../game/audio';
import { ARCHITECTURE_ITEMS } from '../../game/data';
import type { Layer, SprintResult } from '../../game/types';
import { Panel, ScreenHeader, Tag } from '../Panel';

function cycleLayer(current: Layer | null): Layer {
  if (current === null || current === 'DB') return 'UI';
  if (current === 'UI') return 'API';
  return 'DB';
}

export function ArchitectureGame({
  onDone,
}: {
  onDone: (result: SprintResult) => void;
}) {
  const [picks, setPicks] = useState<Array<Layer | null>>(() =>
    ARCHITECTURE_ITEMS.map(() => null),
  );
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);

  const incomplete = picks.some((pick) => pick === null);

  const cycle = (index: number) => {
    setPicks((previous) =>
      previous.map((pick, itemIndex) =>
        itemIndex === index ? cycleLayer(pick) : pick,
      ),
    );
    sfx.click();
  };

  const check = () => {
    const correct = ARCHITECTURE_ITEMS.filter(
      (item, index) => picks[index] === item.layer,
    ).length;
    setScore(correct);
    setChecked(true);
    if (correct >= 5) sfx.success();
    else sfx.error();
  };

  const submit = () => {
      onDone({
        perf: score / 6,
        detail: `You placed ${score}/6 components correctly. HTML/CSS render the UI, Express routes handle the API, and MongoDB stores the data. Each layer has one job.`,
      });
  };

  return (
    <Panel className="architecture-panel">
      <ScreenHeader
        eyebrow="MODULE 1 // WEB FOUNDATIONS"
        title="Map the three-layer app"
        icon="🌐"
        tags={['6 COMPONENTS', 'HTML/CSS + EXPRESS + MONGO']}
      />

      <p className="prompt">
        Click each component to cycle it into the right layer. HTML and CSS
        render the UI; Express routes form the API; MongoDB stores the data.
      </p>

      <div className="layer-legend" aria-label="Layers">
        <span className="layer-pill layer-ui">UI</span>
        <span className="layer-desc">HTML/CSS/React</span>
        <span className="layer-pill layer-api">API</span>
        <span className="layer-desc">Express routes</span>
        <span className="layer-pill layer-db">DB</span>
        <span className="layer-desc">MongoDB</span>
      </div>

      <div className="arch-list">
        {ARCHITECTURE_ITEMS.map((item, index) => {
          const pick = picks[index];
          const isCorrect = checked && pick === item.layer;
          const isWrong = checked && pick !== item.layer;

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
                      {isCorrect ? 'CORRECT' : `SHOULD BE ${item.layer}`}
                    </Tag>
                    {item.why}
                  </span>
                ) : null}
              </div>
              <button
                type="button"
                className={`layer-pill layer-button ${pick ? `layer-${pick.toLowerCase()}` : 'layer-empty'}`}
                onClick={() => cycle(index)}
                disabled={checked}
                aria-label={`${item.title}: ${pick ?? 'not assigned'}. Click to cycle layer.`}
              >
                {pick ?? '? PICK'}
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
            Check my design
          </button>
        )}
        {!checked && incomplete ? (
          <span className="note">Assign all six components first.</span>
        ) : null}
      </div>
    </Panel>
  );
}
