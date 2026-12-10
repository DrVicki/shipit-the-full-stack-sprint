import { useEffect, useRef, useState } from 'react';
import { Hud } from './components/Hud';
import { SprintMap } from './components/SprintMap';
import { AiReviewGame } from './components/screens/AiReviewGame';
import { ArchitectureGame } from './components/screens/ArchitectureGame';
import { CourseMapScreen } from './components/screens/CourseMapScreen';
import { DemoDayScreen } from './components/screens/DemoDayScreen';
import { EndingScreen } from './components/screens/EndingScreen';
import { LevelIntroScreen } from './components/screens/LevelIntroScreen';
import { ModuleQuizGame } from './components/screens/ModuleQuizGame';
import { SprintCompleteScreen } from './components/screens/SprintCompleteScreen';
import { TitleScreen } from './components/screens/TitleScreen';
import { sfx } from './game/audio';
import { LEVELS } from './game/data';
import {
  clamp,
  createInitialGame,
  finishDemo,
  finishSprint,
} from './game/scoring';
import {
  getBestScore,
  getSoundEnabled,
  setBestScore,
  setSoundEnabled,
} from './game/storage';
import type {
  GameState,
  Mode,
  SprintOutcome,
  SprintResult,
} from './game/types';

type Screen =
  | 'title'
  | 'map'
  | 'intro'
  | 'play'
  | 'complete'
  | 'demo'
  | 'ending';

export default function App() {
  const [game, setGame] = useState<GameState>(createInitialGame);
  const [screen, setScreen] = useState<Screen>('title');
  const [mapReturn, setMapReturn] = useState<Screen>('title');
  const [mode, setMode] = useState<Mode>('hand');
  const [result, setResult] = useState<SprintResult | null>(null);
  const [outcome, setOutcome] = useState<SprintOutcome | null>(null);
  const [best, setBest] = useState<number>(getBestScore);
  const [soundOn, setSoundOn] = useState<boolean>(getSoundEnabled);
  const completing = useRef(false);

  useEffect(() => {
    sfx.setEnabled(soundOn);
    setSoundEnabled(soundOn);
  }, [soundOn]);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  }, [screen, game.level]);

  const startGame = () => {
    completing.current = false;
    setGame(createInitialGame());
    setMode('hand');
    setResult(null);
    setOutcome(null);
    setScreen('intro');
    sfx.start();
  };

  const openMap = () => {
    if (screen === 'map') return;
    setMapReturn(screen);
    setScreen('map');
    sfx.select();
  };

  const closeMap = () => {
    setScreen(mapReturn);
    sfx.select();
  };

  const chooseMode = (chosen: Mode) => {
    completing.current = false;
    setMode(chosen);
    setScreen('play');
    sfx.select();
  };

  const completeSprint = (sprintResult: SprintResult) => {
    if (completing.current) return;
    completing.current = true;
    const finished = finishSprint(game, mode, sprintResult);
    setGame(finished.game);
    setOutcome(finished.outcome);
    setResult(sprintResult);
    setScreen('complete');
    sfx.complete();
  };

  const nextSprint = () => {
    completing.current = false;
    setResult(null);
    setOutcome(null);

    if (game.level < LEVELS.length - 1) {
      setGame({ ...game, level: game.level + 1 });
      setScreen('intro');
    } else {
      setGame({ ...game, level: 7 });
      setScreen('demo');
    }
  };

  const updateTrust = (trust: number) => {
    setGame((current) => ({ ...current, trust: clamp(trust, 0, 100) }));
  };

  const finishDemoDay = (totalScore: number, finalTrust: number) => {
    setGame(finishDemo(game, totalScore, finalTrust));
    setScreen('ending');
    sfx.fanfare();
  };

  const recordBest = (score: number) => {
    setBestScore(score);
    setBest(score);
  };

  const replay = () => {
    completing.current = false;
    setGame(createInitialGame());
    setResult(null);
    setOutcome(null);
    setScreen('title');
  };

  const renderHandGame = () => {
    switch (LEVELS[game.level].handGame) {
      case 'architecture':
        return <ArchitectureGame onDone={completeSprint} />;
      case 'quiz':
        return (
          <ModuleQuizGame
            quiz={LEVELS[game.level].quiz ?? []}
            levelIndex={game.level}
            onDone={completeSprint}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="app">
      <div className="crt-overlay" aria-hidden="true" />

      <Hud
        game={game}
        soundOn={soundOn}
        onOpenMap={openMap}
        onToggleSound={() => setSoundOn((value) => !value)}
      />

      <main className="wrap">
        {screen === 'map' ? null : <SprintMap level={game.level} />}

        <div className="screen" key={`${screen}-${game.level}`}>
          {screen === 'title' ? (
            <TitleScreen best={best} onStart={startGame} onOpenMap={openMap} />
          ) : null}

          {screen === 'map' ? (
            <CourseMapScreen currentLevel={game.level} onBack={closeMap} />
          ) : null}

          {screen === 'intro' ? (
            <LevelIntroScreen
              levelIndex={game.level}
              days={game.days}
              onChoose={chooseMode}
              onOpenMap={openMap}
            />
          ) : null}

          {screen === 'play' && game.level < LEVELS.length ? (
            mode === 'ai' ? (
              <AiReviewGame
                review={LEVELS[game.level].review}
                levelIndex={game.level}
                onDone={completeSprint}
              />
            ) : (
              renderHandGame()
            )
          ) : null}

          {screen === 'complete' && result && outcome ? (
            <SprintCompleteScreen
              levelIndex={game.level}
              mode={mode}
              outcome={outcome}
              result={result}
              game={game}
              onNext={nextSprint}
            />
          ) : null}

          {screen === 'demo' ? (
            <DemoDayScreen
              game={game}
              onTrustChange={updateTrust}
              onDone={finishDemoDay}
            />
          ) : null}

          {screen === 'ending' ? (
            <EndingScreen
              game={game}
              best={best}
              onBest={recordBest}
              onReplay={replay}
            />
          ) : null}
        </div>
      </main>

      <footer className="site-footer">
        <span>STRUCTURE</span>
        <i aria-hidden="true" />
        <span>JAVASCRIPT</span>
        <i aria-hidden="true" />
        <span>REACT</span>
        <i aria-hidden="true" />
        <span>NODE</span>
        <i aria-hidden="true" />
        <span>MONGO</span>
        <i aria-hidden="true" />
        <span>AUTH</span>
        <i aria-hidden="true" />
        <span>CAREERS</span>
        <i aria-hidden="true" />
        <span>CAPSTONE</span>
        <span className="footer-byline">BY DR. VICKI BEALMAN</span>
      </footer>
    </div>
  );
}
