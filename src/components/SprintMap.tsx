import { PHASES } from '../game/data';

export function SprintMap({ level }: { level: number }) {
  const progress = Math.min(level, 4) * 25;

  return (
    <nav
      className="sprint-map"
      aria-label={`Phase progress: ${Math.min(level + 1, 5)} of 5`}
    >
      <div className="map-rail" aria-hidden="true">
        <i style={{ width: `${progress}%` }} />
      </div>
      <ol className="map-nodes">
        {PHASES.map((phase, index) => {
          const state =
            index < level ? 'done' : index === level ? 'current' : 'locked';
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
