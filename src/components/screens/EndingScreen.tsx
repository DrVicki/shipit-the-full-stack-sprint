import {
  useEffect,
  useMemo,
  useState,
  type CSSProperties,
} from 'react';
import { DEMO_ART } from '../../game/assets';
import { SKILLS } from '../../game/data';
import { getEnding } from '../../game/scoring';
import type { GameState } from '../../game/types';
import { Panel } from '../Panel';

const CONFETTI_COLORS = ['#4cc9f0', '#f72585', '#ffd166', '#06d6a0', '#e9ecff'];

function useCountUp(target: number, duration = 900): number {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target);
      return;
    }

    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);

  return value;
}

export function EndingScreen({
  game,
  best,
  onBest,
  onReplay,
}: {
  game: GameState;
  best: number;
  onBest: (score: number) => void;
  onReplay: () => void;
}) {
  const result = getEnding(game);
  const shownScore = useCountUp(result.score);
  const [isNewBest] = useState(() => result.score > best);

  useEffect(() => {
    if (result.score > best) onBest(result.score);
  }, [result.score, best, onBest]);

  const confetti = useMemo(
    () =>
      Array.from({ length: 44 }, (_, index) => ({
        id: index,
        left: Math.random() * 100,
        delay: Math.random() * 2.4,
        duration: 3 + Math.random() * 2.6,
        size: 5 + Math.random() * 7,
        color: CONFETTI_COLORS[index % CONFETTI_COLORS.length],
        drift: (Math.random() - 0.5) * 180,
        rotate: Math.random() * 720,
      })),
    [],
  );

  const handCount = game.modes.filter((mode) => mode === 'hand').length;
  const aiCount = game.modes.filter((mode) => mode === 'ai').length;

  return (
    <div className="ending-screen">
      <div className="confetti" aria-hidden="true">
        {confetti.map((piece) => (
          <span
            key={piece.id}
            style={
              {
                left: `${piece.left}%`,
                width: piece.size,
                height: piece.size * 1.7,
                background: piece.color,
                animationDelay: `${piece.delay}s`,
                animationDuration: `${piece.duration}s`,
                '--drift': `${piece.drift}px`,
                '--rot': `${piece.rotate}deg`,
              } as CSSProperties
            }
          />
        ))}
      </div>

      <Panel className="ending-hero">
        <img
          className="ending-art"
          src={DEMO_ART}
          alt="Pixel art of a solo student developer presenting BookNook at the capstone review"
        />
        <div className="ending-hero-content">
          <p className="eyebrow">MODULE 8 // SENIOR PROJECT SHIPPED</p>
          <h2 className="ending-title">🎓 Senior project shipped!</h2>
          <div className="big-score" aria-label={`Final score ${result.score}`}>
            {String(shownScore).padStart(4, '0')}
          </div>
          <p className="rank-label">{result.rank}</p>
          {isNewBest ? (
            <span className="new-best">★ NEW PERSONAL BEST ★</span>
          ) : null}
          <span className="report-stamp">📄 CAPSTONE REPORT · DELIVERED</span>
        </div>
      </Panel>

      <div className="ending-grid">
        <Panel className="badges-panel">
          <h3 className="panel-title">BADGES EARNED</h3>
          {result.badges.length ? (
            <div className="badge-list">
              {result.badges.map((badge) => (
                <span className="badge-chip" key={badge}>
                  {badge}
                </span>
              ))}
            </div>
          ) : (
            <p className="note">No badges this time. Try again!</p>
          )}
        </Panel>

        <Panel className="worked-panel">
          <h3 className="panel-title">HOW YOU WORKED</h3>
          <div className="worked-stats">
            <div className="worked-stat">
              <span className="hud-label">BY HAND</span>
              <b>{handCount}</b>
              <small>modules</small>
            </div>
            <div className="worked-stat">
              <span className="hud-label">WITH AI</span>
              <b>{aiCount}</b>
              <small>modules</small>
            </div>
            <div className="worked-stat">
              <span className="hud-label">FLAWS CAUGHT</span>
              <b>
                {game.caught}/{game.reviews}
              </b>
              <small>AI reviews</small>
            </div>
            <div className="worked-stat">
              <span className="hud-label">DAYS LEFT</span>
              <b>{game.days}</b>
              <small>of 40</small>
            </div>
          </div>
          <p className="worked-verdict">
            {game.debt.length
              ? `You shipped with ${game.debt.length} unresolved flaw${game.debt.length === 1 ? '' : 's'}. Fast work without review is borrowed time.`
              : aiCount > 0
                ? 'You used AI without letting it own your judgment. That is the job — and you documented the capstone process.'
                : 'You built everything by hand. Deep skill, hard-won control, and a lot of respect for the craft.'}
          </p>
        </Panel>
      </div>

      <Panel className="skills-panel">
        <h3 className="panel-title">YOUR SKILLS</h3>
        <div className="skills-list">
          {SKILLS.map((skill) => {
            const value = game.skills[skill] ?? 0;
            return (
              <div className="skill-row" key={skill}>
                <span className="skill-name">{skill}</span>
                <div className="skill-bar">
                  <i style={{ width: `${value}%` }} />
                </div>
                <b className="skill-value">{value}</b>
              </div>
            );
          })}
        </div>
      </Panel>

      <Panel className="lessons-panel">
        <h3 className="panel-title">WHAT TO TAKE WITH YOU</h3>
        <ul className="lessons-list">
          <li>
            <b>Without AI</b> you build deep skill and control, at the cost of
            time.
          </li>
          <li>
            <b>With AI</b> you move faster, but only if you review its output
            like a skeptical senior engineer. Unreviewed AI work becomes
            technical debt.
          </li>
          <li>
            The strongest approach combines both: use AI for drafts, and keep
            the judgment (requirements, design, security, communication) human
            — then document the whole process in the final report.
          </li>
        </ul>
      </Panel>

      <div className="ending-actions">
        <button type="button" className="btn btn-magenta btn-xl" onClick={onReplay}>
          ↻ Play again
        </button>
        <p className="note">40 days. Eight modules. Your next run could be cleaner.</p>
      </div>

      <p className="ending-byline">
        A TECH460 senior project game by <b>Dr. Vicki Bealman</b>
      </p>
    </div>
  );
}
