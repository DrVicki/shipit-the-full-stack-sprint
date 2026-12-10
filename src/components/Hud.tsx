import { LOGO_ART } from '../game/assets';
import type { GameState } from '../game/types';

interface HudProps {
  game: GameState;
  soundOn: boolean;
  onOpenMap: () => void;
  onToggleSound: () => void;
}

function Meter({
  label,
  value,
  tone,
}: {
  label: string;
  value: number;
  tone: 'quality' | 'trust';
}) {
  const safe = Math.max(0, Math.min(100, value));

  return (
    <div className={`meter-group meter-${tone}`}>
      <div className="meter-top">
        <span className="hud-label">{label}</span>
        <b className="meter-value">{safe}</b>
      </div>
      <div
        className="meter"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={safe}
      >
        <i style={{ width: `${safe}%` }} />
      </div>
    </div>
  );
}

export function Hud({ game, soundOn, onOpenMap, onToggleSound }: HudProps) {
  return (
    <header className="hud">
      <div className="hud-inner">
        <div
          className="hud-brand"
          aria-label="Ship It! The Full-Stack Sprint, TECH460 senior project edition by Dr. Vicki Bealman"
        >
          <img className="hud-logo" src={LOGO_ART} alt="" />
          <span className="hud-brand-text">
            <b>SHIP IT!</b>
            <small>FULL-STACK SPRINT</small>
          </span>
        </div>

        <div className={`hud-days ${game.days <= 9 ? 'is-low' : ''}`}>
          <span className="hud-label">PROJECT DAYS</span>
          <b>{String(game.days).padStart(2, '0')}</b>
        </div>

        <Meter label="QUALITY" value={game.quality} tone="quality" />
        <Meter label="MENTOR TRUST" value={game.trust} tone="trust" />

        <div className="hud-actions">
          <button
            type="button"
            className="hud-button map-toggle"
            onClick={onOpenMap}
            aria-label="Open the TECH460 course map"
            title="Open the full TECH460 course map"
          >
            <span aria-hidden="true">🗺️</span>
            <span className="map-text">MAP</span>
          </button>
          <button
            type="button"
            className="hud-button sound-toggle"
            onClick={onToggleSound}
            aria-pressed={soundOn}
            aria-label="Sound effects"
            title={soundOn ? 'Mute sound effects' : 'Enable sound effects'}
          >
            <span aria-hidden="true">{soundOn ? '🔊' : '🔇'}</span>
            <span className="sound-text">{soundOn ? 'SOUND' : 'MUTED'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
