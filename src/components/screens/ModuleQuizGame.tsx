import { useState } from 'react';
import { sfx } from '../../game/audio';
import type { QuizQuestion, SprintResult } from '../../game/types';
import { Panel, ScreenHeader, Tag } from '../Panel';

export function ModuleQuizGame({
  quiz,
  levelIndex,
  onDone,
}: {
  quiz: QuizQuestion[];
  levelIndex: number;
  onDone: (result: SprintResult) => void;
}) {
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);

  const question = quiz[round];
  const chosen = picked === null ? null : question.options[picked];
  const isLast = round === quiz.length - 1;
  const correctOption = question.options.find((option) => option.correct);

  const choose = (index: number) => {
    if (picked !== null) return;
    const option = question.options[index];
    setPicked(index);
    if (option.correct) {
      setCorrectCount((value) => value + 1);
      sfx.success();
    } else {
      sfx.error();
    }
  };

  const next = () => {
    if (isLast) {
      onDone({
        perf: correctCount / quiz.length,
        detail: `You answered ${correctCount}/${quiz.length} knowledge-check questions correctly. Feedback is part of the lesson: every wrong answer names the rule to review.`,
      });
      return;
    }

    setRound((value) => value + 1);
    setPicked(null);
    sfx.select();
  };

  return (
    <Panel className="quiz-panel">
      <ScreenHeader
        eyebrow={`MODULE ${levelIndex + 1} // KNOWLEDGE CHECK`}
        title="Check your understanding"
        icon="🧠"
        tags={[`QUESTION ${round + 1} OF ${quiz.length}`, 'FEEDBACK INSTANTLY']}
      />

      <div
        className="quiz-progress"
        aria-label={`Knowledge check question ${round + 1} of ${quiz.length}`}
      >
        {quiz.map((_, index) => (
          <span
            key={index}
            className={`quiz-pip ${index < round ? 'is-done' : ''} ${index === round ? 'is-current' : ''}`}
          />
        ))}
        <span className="quiz-score">
          {correctCount}/{quiz.length} CORRECT
        </span>
      </div>

      <div className="quiz-question">
        <p className="quiz-prompt">{question.prompt}</p>
        {question.code ? (
          <pre className="quiz-code">
            <code>{question.code.join('\n')}</code>
          </pre>
        ) : null}
      </div>

      <div className="option-list quiz-options">
        {question.options.map((option, index) => {
          let stateClass = '';
          if (picked !== null) {
            if (index === picked) {
              stateClass = option.correct ? 'is-good is-picked' : 'is-bad is-picked';
            } else if (!chosen?.correct && option.correct) {
              stateClass = 'is-good is-reveal';
            }
          }

          return (
            <button
              type="button"
              key={option.text}
              className={`option ${stateClass}`}
              onClick={() => choose(index)}
              disabled={picked !== null}
              aria-pressed={picked === index}
            >
              <span className="option-key">
                {String.fromCharCode(65 + index)}
              </span>
              <span className="option-text">{option.text}</span>
              {picked !== null && index === picked ? (
                <span className="option-mark" aria-hidden="true">
                  ◉
                </span>
              ) : null}
              {picked !== null && !chosen?.correct && option.correct ? (
                <span className="option-mark" aria-hidden="true">
                  ✓
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      {picked !== null && chosen ? (
        <div
          className={`feedback-card ${chosen.correct ? 'is-good' : 'is-bad'}`}
          role="status"
        >
          <div className="quiz-feedback-head">
            <p className="feedback-title">
              {chosen.correct ? '✓ Correct' : 'Not quite'}
            </p>
            <Tag tone={chosen.correct ? 'green' : 'magenta'}>
              {chosen.correct ? 'RULE APPLIED' : 'REVIEW THIS'}
            </Tag>
          </div>
          <p>{chosen.feedback}</p>
          {!chosen.correct && correctOption ? (
            <p className="quiz-correct-answer">
              Correct answer: <b>{correctOption.text}</b>
            </p>
          ) : null}
          <p className="quiz-explain">{question.explain}</p>
          <button type="button" className="btn btn-primary" onClick={next}>
            {isLast ? 'See module results →' : 'Next question →'}
          </button>
        </div>
      ) : (
        <p className="note quiz-hint">
          Pick one answer. You’ll get an explanation before moving on.
        </p>
      )}
    </Panel>
  );
}
