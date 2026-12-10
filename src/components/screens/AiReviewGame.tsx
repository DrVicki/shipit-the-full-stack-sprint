import { useState } from 'react';
import { sfx } from '../../game/audio';
import type { AiReview, SprintResult } from '../../game/types';
import { Panel, ScreenHeader } from '../Panel';

export function AiReviewGame({
  review,
  levelIndex,
  onDone,
}: {
  review: AiReview;
  levelIndex: number;
  onDone: (result: SprintResult) => void;
}) {
  const [picked, setPicked] = useState<number | null>(null);
  const ok = picked === review.flaw;

  const choose = (index: number) => {
    if (picked !== null) return;
    setPicked(index);
    if (index === review.flaw) sfx.success();
    else sfx.error();
  };

  return (
    <Panel className="review-panel">
      <ScreenHeader
        eyebrow={`MODULE ${levelIndex + 1} // AI STUDIO`}
        title="Review the AI output"
        icon="🤖"
        tags={['AI DRAFT', 'REVIEW REQUIRED']}
      />

      <div className="ai-callout">
        <span className="ai-pulse" aria-hidden="true" />
        <p>{review.prompt}</p>
      </div>

      <div className={review.code ? 'code-block' : 'review-list'}>
        {review.lines.map((line, index) => {
          const classes = ['review-line'];
          classes.push(review.code ? 'code-line' : 'list-line');

          if (picked !== null) {
            if (picked === index) classes.push(ok ? 'is-good' : 'is-bad');
            if (!ok && index === review.flaw) classes.push('is-good', 'is-reveal');
          }

          return (
            <button
              type="button"
              key={index}
              className={classes.join(' ')}
              onClick={() => choose(index)}
              disabled={picked !== null}
              aria-label={`${review.code ? `Line ${index + 1}` : `Option ${index + 1}`}: ${line}`}
            >
              <span className="line-n">
                {review.code ? String(index + 1).padStart(2, '0') : '▸'}
              </span>
              <span className="line-text">{line}</span>
              {picked !== null && index === review.flaw ? (
                <span className="line-flag">FLAW</span>
              ) : null}
            </button>
          );
        })}
      </div>

      <p className="note review-hint">
        The AI says: “Done! This is production-ready.” Click the one line you
        would flag in review.
      </p>

      {picked !== null ? (
        <div
          className={`feedback-card ${ok ? 'is-good' : 'is-bad'}`}
          role="status"
        >
          <p className="feedback-title">
            {ok
              ? '🎯 Nice catch!'
              : '😬 Missed it — that line looked fine, but it wasn’t.'}
          </p>
          <p>{review.explain}</p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onDone({ perf: ok ? 1 : 0, detail: review.explain })}
          >
            Continue →
          </button>
        </div>
      ) : null}
    </Panel>
  );
}
