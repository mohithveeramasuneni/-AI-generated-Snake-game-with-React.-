import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useInterval } from '../hooks/useInterval';
import { Trophy, Play, RotateCcw, Pause } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }, { x: 10, y: 11 }];
const INITIAL_DIRECTION = { x: 0, y: -1 }; // Moving up
const INITIAL_SPEED = 120; // ms

interface Point {
  x: number;
  y: number;
}

const generateFood = (snake: Point[]): Point => {
  let newFood: Point;
  while (true) {
    newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
    const isOnSnake = snake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
    if (!isOnSnake) break;
  }
  return newFood;
};

export const SnakeGame: React.FC = () => {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 }); // Initial generic position
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [hasStarted, setHasStarted] = useState(false);

  // We use a ref to store the latest direction to prevent rapid double-key-press self-collision
  const currentDirectionRef = useRef(direction);

  useEffect(() => {
    setFood(generateFood(INITIAL_SNAKE));
    const savedHighScore = localStorage.getItem('snakeHighScore');
    if (savedHighScore) {
      setHighScore(parseInt(savedHighScore, 10));
    }
  }, []);

  const startGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    currentDirectionRef.current = INITIAL_DIRECTION;
    setFood(generateFood(INITIAL_SNAKE));
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    setHasStarted(true);
  };

  const pauseGame = () => {
    setIsPaused(!isPaused);
  };

  const handleGameOver = useCallback(() => {
    setGameOver(true);
    setIsPaused(true);
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('snakeHighScore', score.toString());
    }
  }, [score, highScore]);

  const gameLoop = useCallback(() => {
    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = {
        x: head.x + direction.x,
        y: head.y + direction.y,
      };

      // Wall collision
      if (
        newHead.x < 0 ||
        newHead.x >= GRID_SIZE ||
        newHead.y < 0 ||
        newHead.y >= GRID_SIZE
      ) {
        handleGameOver();
        return prevSnake;
      }

      // Self collision
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        handleGameOver();
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Food collision
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop(); // Remove tail if no food eaten
      }

      currentDirectionRef.current = direction; // Update ref after moving
      return newSnake;
    });
  }, [direction, food, handleGameOver]);

  useInterval(gameLoop, !isPaused && !gameOver ? INITIAL_SPEED : null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent scrolling for game controls
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === " " && hasStarted && !gameOver) {
        pauseGame();
        return;
      }

      if (isPaused || gameOver) return;

      const prevDir = currentDirectionRef.current;
      
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
          if (prevDir.y !== 1) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
          if (prevDir.y !== -1) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
          if (prevDir.x !== 1) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
          if (prevDir.x !== -1) setDirection({ x: 1, y: 0 });
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPaused, gameOver, hasStarted, pauseGame]);

  return (
    <div id="snake-game-wrapper" className="flex flex-col items-center justify-center w-full h-full relative">
      <div id="snake-score-header" className="flex w-full max-w-[480px] justify-between items-end mb-4 px-2 font-mono uppercase tracking-widest text-xs">
        <div id="current-score-container" className="flex flex-col">
          <span className="text-[#00F3FF]/50 mb-1">Current Session Score</span>
          <span 
            id="current-score-value"
            className="text-[4rem] text-white font-digital glitch-text leading-none mt-1 drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]"
            data-text={score.toString().padStart(5, '0')}
          >
            {score.toString().padStart(5, '0')}
          </span>
        </div>
        
        <div id="game-controls-container" className="flex gap-4 mb-2">
          <button 
            id="snake-control-btn"
            onClick={hasStarted && !gameOver ? pauseGame : startGame}
            className="w-12 h-12 border border-[#00F3FF] flex items-center justify-center hover:bg-[#00F3FF]/20 text-[#00F3FF] transition-all focus:outline-none bg-[#050505] shadow-[0_0_10px_rgba(0,243,255,0.2)] hover:shadow-[0_0_20px_rgba(0,243,255,0.6)] group"
          >
            {gameOver ? (
              <RotateCcw className="w-5 h-5 transition-transform duration-500 drop-shadow-[0_0_8px_#00F3FF]" />
            ) : isPaused && hasStarted ? (
              <Play className="w-5 h-5 ml-1 drop-shadow-[0_0_8px_#00F3FF]" />
            ) : !hasStarted ? (
              <Play className="w-5 h-5 ml-1 drop-shadow-[0_0_8px_#00F3FF]" />
            ) : (
              <Pause className="w-5 h-5 drop-shadow-[0_0_8px_#00F3FF]" />
            )}
          </button>
        </div>

        <div id="high-score-container" className="flex flex-col items-end">
          <span className="text-[#00F3FF]/50 mb-1">High Record</span>
          <span 
            id="high-score-value"
            className="text-[2.5rem] text-[#00F3FF] font-digital glitch-text leading-none mt-1 drop-shadow-[0_0_15px_rgba(0,243,255,0.4)]"
            data-text={highScore.toString().padStart(5, '0')}
          >
            {highScore.toString().padStart(5, '0')}
          </span>
        </div>
      </div>

      <div id="game-board-wrapper" className="relative group flex items-center justify-center flex-1 w-full max-h-[480px]">
        {/* Outer Glow frame */}
        <div className="absolute inset-x-0 inset-y-1/4 bg-[#00F3FF]/5 blur-3xl rounded-full opacity-20 pointer-events-none"></div>
        
        <div 
          id="game-board-container"
          className="relative bg-black/40 backdrop-blur-sm border-2 border-[#00F3FF] p-1 w-full"
          style={{ maxWidth: "480px", aspectRatio: '1/1' }}
        >
          <div 
            id="game-board-grid"
            className="absolute inset-0 grid" 
            style={{ 
              gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
              gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`,
              backgroundImage: 'linear-gradient(rgba(0,243,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,243,255,0.05) 1px, transparent 1px)',
              backgroundSize: `${100 / GRID_SIZE}% ${100 / GRID_SIZE}%`
            }}
          >
            {/* Draw Food */}
            <div 
              id="food-indicator"
              className="bg-white rounded-full shadow-[0_0_10px_#FFF] z-10 animate-pulse"
              style={{
                gridColumnStart: food.x + 1,
                gridRowStart: food.y + 1,
                transform: 'scale(0.5)'
              }}
            />
            
            {/* Draw Snake */}
            {snake.map((segment, i) => {
              const isHead = i === 0;
              return (
                <div 
                  key={`${segment.x}-${segment.y}-${i}`}
                  id={`snake-segment-${i}`}
                  className={`bg-[#00F3FF] transition-all duration-75 ${isHead ? 'shadow-[0_0_15px_#00F3FF] z-20' : 'z-10'}`}
                  style={{
                    gridColumnStart: segment.x + 1,
                    gridRowStart: segment.y + 1,
                    transform: isHead ? 'scale(1)' : 'scale(0.9)'
                  }}
                />
              )
            })}
          </div>

          {/* Overlays */}
          {(!hasStarted || gameOver) && (
            <div id="game-state-overlay" className="absolute inset-0 bg-[#050505]/80 flex flex-col items-center justify-center z-30 font-sans tracking-tight">
              {gameOver ? (
                <>
                  <h2 id="game-status-text" className="text-4xl font-black italic text-[#00F3FF] mb-2 uppercase">System Failure</h2>
                  <p id="game-status-subtext" className="text-white/60 font-mono tracking-widest text-xs uppercase mb-6 mt-2">Final Evaluation // {score.toString().padStart(5, '0')}</p>
                </>
              ) : (
                <h2 id="game-status-text" className="text-4xl font-black italic text-[#00F3FF] mb-6 uppercase">Initialize</h2>
              )}
              <button 
                id="game-action-btn"
                onClick={startGame}
                className="px-6 py-2 border-2 border-[#00F3FF] text-[#00F3FF] bg-transparent hover:bg-[#00F3FF] hover:text-[#050505] font-mono text-sm tracking-[0.2em] font-bold uppercase transition-colors"
                style={{ minHeight: '44px' }}
              >
                {gameOver ? 'Reboot_Seq' : 'Begin_Seq'}
              </button>
            </div>
          )}
          
          {hasStarted && isPaused && !gameOver && (
             <div id="paused-overlay" className="absolute inset-0 bg-[#050505]/60 flex items-center justify-center z-30">
                <span id="paused-text" className="text-2xl font-black italic text-white/50 uppercase">Paused_</span>
             </div>
          )}
        </div>
      </div>
      
      <div id="game-instructions" className="absolute -bottom-8 text-[10px] uppercase tracking-[0.5em] text-[#00F3FF]/40 font-mono whitespace-nowrap">
        Directional Keys to Navigate Neural Matrix
      </div>
    </div>
  );
};
