import React, { useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { GameState, GameSettings, GameMode, TournamentState, Team } from './types';
import { INITIAL_SETTINGS } from './constants';
import GameScene from './components/GameScene';
import MainMenu from './components/UI/MainMenu';
import HUD from './components/UI/HUD';
import SettingsMenu from './components/UI/SettingsMenu';
import { Settings, Maximize, Minimize, Globe, Loader2 } from 'lucide-react';
import { BackendService, OnlineMatchData } from './services/BackendService';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.MENU);
  const [gameMode, setGameMode] = useState<GameMode>(GameMode.QUICK_MATCH);
  const [settings, setSettings] = useState<GameSettings>(INITIAL_SETTINGS);
  const [showSettings, setShowSettings] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [tournament, setTournament] = useState<TournamentState>({ round: 1, active: false });
  
  // Online State
  const [isMatchmaking, setIsMatchmaking] = useState(false);
  const [onlineData, setOnlineData] = useState<OnlineMatchData | null>(null);

  // Stats managed at App level for UI, updated by GameScene
  const [score, setScore] = useState({ home: 0, away: 0 });
  const [gameTime, setGameTime] = useState(0);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => setIsFullscreen(true));
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false));
    }
  };

  useEffect(() => {
    const handleFsChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', handleFsChange);
    
    // Connect to "Backend" on mount
    BackendService.connect();
    
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const startGame = async (mode: GameMode) => {
    if (mode === GameMode.ONLINE) {
        setIsMatchmaking(true);
        try {
            const matchData = await BackendService.findMatch();
            setOnlineData(matchData);
            // Small delay to show "Match Found" before starting
            await new Promise(r => setTimeout(r, 1000));
            setGameMode(mode);
            setGameState(GameState.PLAYING);
            setScore({ home: 0, away: 0 });
            setGameTime(0);
            setSettings(s => ({ ...s, difficulty: 'HARD' })); // Online is harder
        } catch (e) {
            console.error("Matchmaking failed");
        } finally {
            setIsMatchmaking(false);
        }
    } else {
        setGameMode(mode);
        setGameState(GameState.PLAYING);
        setScore({ home: 0, away: 0 });
        setGameTime(0);

        if (mode === GameMode.TOURNAMENT) {
            setTournament({ round: 1, active: true });
            setSettings(s => ({ ...s, difficulty: 'EASY' }));
        } else {
            setTournament(t => ({ ...t, active: false }));
        }
    }
  };

  const handleGoal = (team: Team) => {
     setScore(prev => {
         const newScore = {
            ...prev,
            [team === 'HOME' ? 'home' : 'away']: prev[team === 'HOME' ? 'home' : 'away'] + 1
         };
         
         // Basic Tournament Logic: First to 2 wins round
         if (gameMode === GameMode.TOURNAMENT && team === Team.HOME && newScore.home >= 2) {
             handleTournamentWin();
         }

         return newScore;
     });
     setGameState(GameState.GOAL);
     setTimeout(() => {
         // If game isn't over (handled in handleTournamentWin/Loss), resume
         setGameState(prev => prev === GameState.GOAL ? GameState.PLAYING : prev);
     }, 3000);
  };

  const handleTournamentWin = () => {
      setGameState(GameState.PAUSED); // Hold state
      setTimeout(() => {
          if (tournament.round < 3) {
              // Next round
              setTournament(t => ({ ...t, round: (t.round + 1) as any }));
              setSettings(s => ({ ...s, difficulty: tournament.round === 1 ? 'MEDIUM' : 'HARD' }));
              setScore({ home: 0, away: 0 });
              setGameTime(0);
              setGameState(GameState.PLAYING);
              alert(`Round ${tournament.round} complete! Advancing to Round ${tournament.round + 1}`);
          } else {
              setGameState(GameState.TOURNAMENT_WIN);
          }
      }, 500);
  };

  const resetGame = () => {
    setGameState(GameState.MENU);
    setOnlineData(null);
  };

  return (
    <div className="relative w-full h-screen bg-gray-900 overflow-hidden font-sans select-none">
      {/* 3D Game Canvas */}
      <div className="absolute inset-0 z-0">
        <Canvas
          shadows={settings.shadows}
          dpr={[1, 2]}
          camera={{ position: [0, settings.cameraHeight, 40], fov: 45 }}
          gl={{ 
            toneMappingExposure: settings.hdr ? 1.2 : 0.8, 
            antialias: true 
          }}
        >
          <GameScene 
            gameState={gameState} 
            gameMode={gameMode}
            settings={settings}
            onGoal={handleGoal}
            onTimeUpdate={setGameTime}
          />
        </Canvas>
      </div>

      {/* Global UI Controls (Settings/Fullscreen) */}
      <div className="absolute top-4 right-4 z-50 flex gap-2">
        <button 
          onClick={() => setShowSettings(true)}
          className="p-2 bg-black/40 backdrop-blur-md rounded-full text-white hover:bg-white/20 transition-all border border-white/10"
        >
          <Settings size={24} />
        </button>
        <button 
          onClick={toggleFullscreen}
          className="p-2 bg-black/40 backdrop-blur-md rounded-full text-white hover:bg-white/20 transition-all border border-white/10"
        >
          {isFullscreen ? <Minimize size={24} /> : <Maximize size={24} />}
        </button>
      </div>

      {/* UI Layers */}
      {gameState === GameState.MENU && !isMatchmaking && (
        <MainMenu onStart={startGame} />
      )}

      {/* Matchmaking Overlay */}
      {isMatchmaking && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/80 z-50 backdrop-blur-sm">
             <div className="text-center space-y-4">
                 {!onlineData ? (
                     <>
                        <Loader2 className="w-16 h-16 text-blue-500 animate-spin mx-auto" />
                        <h2 className="text-2xl text-white font-bold">Searching for Opponent...</h2>
                        <p className="text-gray-400">Connecting to Region: US-EAST-1</p>
                     </>
                 ) : (
                     <>
                        <Globe className="w-16 h-16 text-green-500 mx-auto animate-pulse" />
                        <h2 className="text-2xl text-white font-bold">Match Found!</h2>
                        <p className="text-white text-xl">{onlineData.opponentName}</p>
                        <p className="text-gray-400 text-sm">Ping: {onlineData.ping}ms</p>
                     </>
                 )}
             </div>
          </div>
      )}

      {(gameState === GameState.PLAYING || gameState === GameState.GOAL) && (
        <HUD 
          homeScore={score.home} 
          awayScore={score.away} 
          time={gameTime} 
          isGoal={gameState === GameState.GOAL}
          onMenu={resetGame}
        />
      )}
      
      {gameState === GameState.TOURNAMENT_WIN && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/80 z-50">
              <div className="text-center">
                  <h1 className="text-6xl text-yellow-400 font-bold mb-4">CHAMPION!</h1>
                  <p className="text-white mb-8">You won the tournament!</p>
                  <button onClick={resetGame} className="px-6 py-3 bg-white text-black font-bold rounded">Main Menu</button>
              </div>
          </div>
      )}

      {showSettings && (
        <SettingsMenu 
          settings={settings} 
          onUpdate={setSettings} 
          onClose={() => setShowSettings(false)} 
        />
      )}
    </div>
  );
};

export default App;