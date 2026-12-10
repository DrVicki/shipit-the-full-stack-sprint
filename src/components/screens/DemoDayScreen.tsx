import { useState } from 'react';
import { sfx } from '../../game/audio';
import { getDemoScenarios } from '../../game/data';
import { clamp, demoTrustDelta } from '../../game/scoring';
import type { GameState } from '../../game/types';
import { Panel, ScreenHeader, Tag } from '../Panel';

export function DemoDayScreen({
  game,
  onTrustChange,
  onDone,
}: {
  game: GameState;
  onTrustChange: (trust: number) => void;
  onDone: (totalScore: number, finalTrust: number) => void;
}) {
  const scenarios = getDemoScenarios(game.debt, game.modes);
  const [round, setRound] = useState(0);
  const [total, setTotal] = useState(0);
  const [trust, setTrust] = useState(game.trust);
  const [chosen, setChosen] = useState<number | null>(null);
  const [feedback, setFeedback] = useState('');
  const [trustDelta, setTrustDelta] = useState(0);

  const scenario = scenarios[round];
  const chosenOption = chosen === null ? null : scenario.options[chosen];

  const choose = (index: number) => {
    if (chosen !== null) return;

    const option = scenario.options[index];
    const requested = demoTrustDelta(option.score);
    const nextTrust = clamp(trust + requested, 0, 100);

    setChosen(index);
    setFeedback(option.feedback);
    setTotal((value) => value + option.score);
    setTrust(nextTrust);
    setTrustDelta(nextTrust - trust);
    onTrustChange(nextTrust);

    if (option.score >= 0.9) sfx.success();
    else if (option.score > 0) sfx.select();
    else sfx.error();
  };

  const next = () => {
    if (round < 2) {
      setRound(round + 1);
      setChosen(null);
      setFeedback('');
      setTrustDelta(0);
    } else {
      onDone(total, trust);
    }
  };

  return (
    <Panel className="demo-panel">
      <ScreenHeader
        eyebrow="MODULE 8 OF 8 · CAPSTONE"
        title={`Capstone Review — ${round + 1}/3`}
        icon="🎓"
        tags={['REPORT · DEMO · REFLECTION']}
      />

      <p className="note demo-deliverable">
        MODULE 8 DELIVERABLE · The senior project report, live demo and
        reflection on the full-stack process.
      </p>

      <div
        className="demo-progress"
        aria-label={`Capstone review scenario ${round + 1} of 3`}
      >
        {[0, 1, 2].map((index) => (
          <span
            key={index}
            className={`demo-pip ${index < round ? 'is-done' : ''} ${index === round ? 'is-current' : ''}`}
          />
        ))}
      </div>

      <div className="demo-scene">
        <span className="demo-scene-label">THE SITUATION</span>
        <p>{scenario.text}</p>
      </div>

      <div className="option-list demo-options">
        {scenario.options.map((option, index) => {
          let stateClass = '';
          if (chosen === index) {
            if (option.score >= 0.9) stateClass = 'is-good';
            else if (option.score > 0) stateClass = 'is-partial';
            else stateClass = 'is-bad';
            stateClass += ' is-picked';
          }

          return (
            <button
              type="button"
              key={option.text}
              className={`option ${stateClass}`}
              onClick={() => choose(index)}
              disabled={chosen !== null}
              aria-pressed={chosen === index}
            >
              <span className="option-key">
                {String.fromCharCode(65 + index)}
              </span>
              <span className="option-text">{option.text}</span>
              {chosen === index ? (
                <span className="option-mark" aria-hidden="true">
                  ◉
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      {chosen !== null ? (
        <div className="demo-feedback" role="status">
          <div className="demo-feedback-head">
            <Tag
              tone={
                chosenOption && chosenOption.score >= 0.9
                  ? 'green'
                  : chosenOption && chosenOption.score > 0
                    ? 'yellow'
                    : 'magenta'
              }
            >
              MENTOR TRUST {trustDelta >= 0 ? '+' : ''}
              {trustDelta}
            </Tag>
            <Tag>{trust}/100 NOW</Tag>
          </div>
          <p>{feedback}</p>
          <button type="button" className="btn btn-primary" onClick={next}>
            {round < 2 ? 'Next situation →' : 'See results →'}
          </button>
        </div>
      ) : null}
    </Panel>
  );
}
