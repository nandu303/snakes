import React, { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: 0 };

export function SnakeGame() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [food, setFood] = useState({ x: 15, y: 5 });
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isStarted, setIsStarted] = useState(false);

  const directionRef = useRef(direction);

  const generateFood = useCallback((currentSnake: {x: number, y: number}[]) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const onSnake = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!onSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setFood(generateFood(INITIAL_SNAKE));
    setScore(0);
    setGameOver(false);
    setIsStarted(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent default scrolling for game keys
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (gameOver) return;

      const currentDir = directionRef.current;
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (currentDir.y !== 1) {
            directionRef.current = { x: 0, y: -1 };
            setIsStarted(true);
          }
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (currentDir.y !== -1) {
            directionRef.current = { x: 0, y: 1 };
            setIsStarted(true);
          }
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (currentDir.x !== 1) {
            directionRef.current = { x: -1, y: 0 };
            setIsStarted(true);
          }
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (currentDir.x !== -1) {
            directionRef.current = { x: 1, y: 0 };
            setIsStarted(true);
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown, { passive: false });
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameOver]);

  useEffect(() => {
    if (!isStarted || gameOver) return;

    const moveSnake = () => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + directionRef.current.x,
          y: head.y + directionRef.current.y,
        };

        // Wall collision
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          return prevSnake;
        }

        // Self collision
        if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Food collision
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((s) => s + 10);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop(); 
        }

        return newSnake;
      });
    };

    const speed = Math.max(150 - Math.floor(score / 30) * 10, 50);
    const interval = setInterval(moveSnake, speed);
    return () => clearInterval(interval);
  }, [isStarted, gameOver, food, score, generateFood]);

  return (
    <div className="flex flex-col items-center">
      {/* Score and Header */}
      <div className="mb-6 flex gap-8 font-mono text-2xl font-bold tracking-widest text-[#39ff14] drop-shadow-[0_0_8px_rgba(57,255,20,0.8)]">
        <div>SCORE: {score.toString().padStart(4, '0')}</div>
      </div>
      
      {/* Game Board */}
      <div 
        className="relative w-[90vw] max-w-[400px] aspect-square bg-black/80 border-[3px] border-[#39ff14] shadow-[0_0_30px_rgba(57,255,20,0.3)] rounded-lg overflow-hidden backdrop-blur-sm"
      >
        {/* Draw Snake */}
        {snake.map((segment, index) => (
          <div
            key={index}
            className={`absolute border border-green-900 ${
              index === 0 
                ? 'bg-[#39ff14] shadow-[0_0_15px_#39ff14] z-10' 
                : 'bg-green-500 shadow-[0_0_5px_rgba(34,197,94,0.6)] z-0'
            }`}
            style={{
              left: `${(segment.x / GRID_SIZE) * 100}%`,
              top: `${(segment.y / GRID_SIZE) * 100}%`,
              width: `${100 / GRID_SIZE}%`,
              height: `${100 / GRID_SIZE}%`,
              borderRadius: index === 0 ? '4px' : '2px',
            }}
          />
        ))}

        {/* Draw Food */}
        <div
          className="absolute bg-[#ff00ff] rounded-full shadow-[0_0_15px_#ff00ff] animate-pulse"
          style={{
            left: `${(food.x / GRID_SIZE) * 100}%`,
            top: `${(food.y / GRID_SIZE) * 100}%`,
            width: `${100 / GRID_SIZE}%`,
            height: `${100 / GRID_SIZE}%`,
          }}
        />

        {/* Game Over Overlay */}
        {gameOver && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center p-4">
            <h2 className="text-4xl font-bold text-[#ff0055] font-mono mb-2 drop-shadow-[0_0_10px_#ff0055] animate-bounce">
              GAME OVER
            </h2>
            <p className="text-white font-mono mb-6 uppercase tracking-widest text-sm opacity-80">
              Final Score: {score}
            </p>
            <button 
              onClick={resetGame}
              className="px-6 py-2 bg-transparent border-2 border-[#39ff14] text-[#39ff14] font-mono text-xl hover:bg-[#39ff14] hover:text-black hover:shadow-[0_0_20px_#39ff14] transition-all rounded shadow-[0_0_10px_rgba(57,255,20,0.4)]"
            >
              RESTART
            </button>
          </div>
        )}
        
        {/* Start Overlay */}
        {!isStarted && !gameOver && (
           <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center font-mono text-center p-4">
             <span className="text-[#00ffff] text-xl drop-shadow-[0_0_8px_#00ffff] mb-4">
               READY PLAYER ONE
             </span>
             <span className="text-white/70 text-sm tracking-widest animate-pulse">
               PRESS ANY ARROW KEY
             </span>
           </div>
        )}
      </div>
      
      <div className="mt-4 text-xs font-mono text-white/50 tracking-widest uppercase text-center space-y-1">
        <p>Use Arrow Keys or WASD to move</p>
      </div>
    </div>
  );
}
