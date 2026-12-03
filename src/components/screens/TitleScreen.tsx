import { HERO_ART } from '../../game/assets';
import { PHASES } from '../../game/data';
import { Panel } from '../Panel';

const PRACTICE = [
  'Analyzing community requirements',
  'Designing Google and GitHub logins',
  'Building JSX pages with Kiln + MongoDB',
  'Enhancing and editing with AI',
  'Reporting and presenting your process',
];

export function TitleScreen({
  best,
  onStart,
}: {
  best: number;
  onStart: () => void;
}) {
  return (
    <div className="title-screen">
      <div className="title-hero">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            A COURSE PROJECT ARCADE · WEEKS 2–6
          </p>
          <h1 className="wordmark" aria-label="SHIP IT!">
            SHIP{' '}
            <span>IT!</span>
          </h1>
          <p className="subtitle">THE FULL-STACK SPRINT</p>
          <p className="author-line">
            by <b>Dr. Vicki Bealman</b>
          </p>
          <p className="lede">
            You lead a student dev team building <b>PeerPal</b>, a campus
            tutoring app, through five phases of the full-stack course project —
            from community requirements and Google/GitHub login to Kiln,
            MongoDB, AI enhancement, editing and the final report.
          </p>

          <div className="meta-row" aria-label="Game facts">
            <span>~8 MIN</span>
            <span>26 PROJECT DAYS</span>
            <span>5 PHASES</span>
          </div>

          <div className="start-row">
            <button type="button" className="btn btn-primary btn-xl" onClick={onStart}>
              <span aria-hidden="true">▶</span> START GAME
            </button>
            {best > 0 ? (
              <p className="best-score">
                PERSONAL BEST <b>{String(best).padStart(4, '0')}</b>
              </p>
            ) : null}
          </div>
        </div>

        <figure className="hero-art">
          <div className="art-frame">
            <img
              src={HERO_ART}
              alt="Pixel art of three student developers building the PeerPal app in a neon-lit dorm room"
            />
            <span className="art-corner art-corner-tl" aria-hidden="true" />
            <span className="art-corner art-corner-br" aria-hidden="true" />
          </div>
          <figcaption>
            <span>PEERPAL</span> // COURSE PROJECT — BUILD 1.0
          </figcaption>
        </figure>
      </div>

      <div className="phase-strip" aria-label="Course project phases">
        {PHASES.map((phase, index) => (
          <div
            className={`phase-chip ${index === PHASES.length - 1 ? 'is-final' : ''}`}
            key={phase.name}
            title={phase.fullName}
            aria-label={`${phase.week}: ${phase.fullName}`}
          >
            <span className="phase-week">{phase.week}</span>
            <span className="phase-name">{phase.name}</span>
          </div>
        ))}
      </div>

      <div className="title-panels">
        <Panel className="practice-panel">
          <h2 className="panel-title">🎯 YOU’LL PRACTICE</h2>
          <ul className="checklist">
            {PRACTICE.map((item) => (
              <li key={item}>
                <span className="check-box" aria-hidden="true">
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>
        </Panel>

        <Panel className="twist-panel">
          <h2 className="panel-title">⚖️ THE TWIST</h2>
          <p>
            Each phase, choose: do it <b>by hand</b> (slow, builds control) or{' '}
            <b>with AI</b> (fast, but its output hides a flaw you must catch).
            Missed flaws become technical debt that resurfaces in the final
            review.
          </p>
          <div className="twist-compare" aria-hidden="true">
            <span className="twist-chip twist-hand">✋ CONTROL</span>
            <span className="twist-vs">VS</span>
            <span className="twist-chip twist-ai">🤖 SPEED</span>
            <span className="twist-note">YOUR JUDGMENT DECIDES</span>
          </div>
        </Panel>
      </div>

      <p className="title-footnote">
        WEEKS 2–6 · 26 PROJECT DAYS · METERS: QUALITY, TEAM TRUST, DAYS
      </p>
    </div>
  );
}
