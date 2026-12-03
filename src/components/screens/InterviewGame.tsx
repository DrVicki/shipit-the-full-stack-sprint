import { useState } from 'react';
import { sfx } from '../../game/audio';
import {
  INTERVIEW_QUESTIONS,
  QUESTIONS_PER_INTERVIEW,
} from '../../game/data';
import type { SprintResult } from '../../game/types';
import { Panel, ScreenHeader, Tag } from '../Panel';

export function InterviewGame({
  onDone,
}: {
  onDone: (result: SprintResult) => void;
}) {
  const [asked, setAsked] = useState<number[]>([]);
  const left = QUESTIONS_PER_INTERVIEW - asked.length;

  const ask = (index: number) => {
    setAsked((previous) => [...previous, index]);
    sfx.select();
  };

  const submit = () => {
    const points = asked.reduce(
      (total, index) => total + INTERVIEW_QUESTIONS[index].points,
      0,
    );
    onDone({
      perf: points / 6,
      detail: `You earned ${points}/6 insight points. Open-ended, story-based questions uncover needs; leading questions and early tool talk waste scarce stakeholder time.`,
    });
  };

  return (
    <Panel className="interview-panel">
      <ScreenHeader
        eyebrow="PHASE 1 // REQUIREMENTS"
        title="Community needs interview"
        icon="🎤"
        tags={[
          left > 0
            ? `${left} QUESTION${left === 1 ? '' : 'S'} LEFT`
            : 'INTERVIEW COMPLETE',
          '15:00 ON THE CLOCK',
        ]}
      />

      {left > 0 ? (
        <p className="prompt">
          Community lead <b>Dana Reyes</b>, PeerPal’s coordinator, has 15
          minutes. You can only ask{' '}
          <b>
            {left} more question{left === 1 ? '' : 's'}
          </b>
          . Choose wisely.
        </p>
      ) : (
        <p className="prompt">
          That’s all the time Dana has. Write up what you learned.
        </p>
      )}

      <div
        className="question-pips"
        aria-label={`${asked.length} of ${QUESTIONS_PER_INTERVIEW} questions asked`}
      >
        {Array.from({ length: QUESTIONS_PER_INTERVIEW }, (_, index) => (
          <span
            key={index}
            className={`q-pip ${index < asked.length ? 'is-used' : ''}`}
          />
        ))}
      </div>

      <div className="chat" aria-live="polite">
        {asked.length === 0 ? (
          <div className="chat-empty">
            <span className="chat-empty-icon" aria-hidden="true">
              💬
            </span>
            <p>Dana opens her notebook. “So — what does the community need?”</p>
          </div>
        ) : null}

        {asked.map((index) => {
          const question = INTERVIEW_QUESTIONS[index];
          return (
            <div className="chat-exchange" key={index}>
              <div className="bubble bubble-me">
                <span className="bubble-who">YOU</span>
                <p>{question.text}</p>
              </div>
              <div className="bubble bubble-them">
                <span className="bubble-who">DANA REYES</span>
                <p>{question.answer}</p>
                <Tag tone="yellow">{question.tag}</Tag>
              </div>
            </div>
          );
        })}
      </div>

      {left > 0 ? (
        <div className="option-list" aria-label="Questions to ask the community">
          {INTERVIEW_QUESTIONS.map((question, index) =>
            asked.includes(index) ? null : (
              <button
                type="button"
                className="option"
                key={index}
                onClick={() => ask(index)}
              >
                <span className="option-key">
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="option-text">{question.text}</span>
                <span className="option-arrow" aria-hidden="true">
                  ASK →
                </span>
              </button>
            ),
          )}
        </div>
      ) : (
        <div className="screen-actions">
          <button type="button" className="btn btn-primary" onClick={submit}>
            Write up requirements →
          </button>
        </div>
      )}
    </Panel>
  );
}
