import { PHASES } from '../game/data';

export function SprintMap({ level }: { level: number }) {
  const current = Math.min(level, PHASES.length - 1);
  const progress = (current / (PHASES.length - 1)) * 100;

  return (
    <nav
      className="sprint-map"
      aria-label={`Module progress: ${Math.min(level + 1, PHASES.length)} of ${PHASES.length}`}
    >
      <div className="map-rail" aria-hidden="true">
        <i style={{ width: `${progress}%` }} />
      </div>
      <ol className="map-nodes">
        {PHASES.map((phase, index) => {
          const state =
            index < current ? 'done' : index === current ? 'current' : 'locked';
          return (
            <li
              key={phase.name}
              className={`map-node is-${state}`}
              aria-current={state === 'current' ? 'step' : undefined}
            >
              <span className="map-dot">
                <span className="map-icon" aria-hidden="true">
                  {state === 'done' ? '✓' : phase.icon}
                </span>
              </span>
              <span className="map-label">{phase.short}</span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
