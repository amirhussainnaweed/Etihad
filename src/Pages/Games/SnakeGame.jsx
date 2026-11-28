import { useCallback, useEffect, useRef, useState } from "react";

const COLUMNS = 20;
const ROWS = 16;
const STEP_MS = 135;
const GROWTH_PER_FOOD = 1;
const FOOD_MARGIN = 1;
const INITIAL_SNAKE = [
  { x: 9, y: 8 },
  { x: 8, y: 8 },
  { x: 7, y: 8 },
];
const INITIAL_FOOD = { x: 14, y: 8 };

const DIRECTIONS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

const copySnake = () => INITIAL_SNAKE.map((segment) => ({ ...segment }));

const keepInBoard = (value, maximum, minimum = 0) =>
  Math.max(minimum, Math.min(maximum - 1, Math.floor(Number(value) || 0)));

const keepFoodInBoard = (position) => ({
  x: keepInBoard(position?.x, COLUMNS, FOOD_MARGIN),
  y: keepInBoard(position?.y, ROWS, FOOD_MARGIN),
});

function createFood(snake) {
  const available = [];

  for (let y = FOOD_MARGIN; y < ROWS - FOOD_MARGIN; y += 1) {
    for (let x = FOOD_MARGIN; x < COLUMNS - FOOD_MARGIN; x += 1) {
      if (!snake.some((segment) => segment.x === x && segment.y === y)) {
        available.push({ x, y });
      }
    }
  }

  if (available.length === 0) {
    for (let y = 0; y < ROWS; y += 1) {
      for (let x = 0; x < COLUMNS; x += 1) {
        if (!snake.some((segment) => segment.x === x && segment.y === y)) {
          available.push({ x, y });
        }
      }
    }
  }

  return keepFoodInBoard(
    available[Math.floor(Math.random() * available.length)] ?? { x: 2, y: 2 },
  );
}

function SnakeGame({ open, onClose }) {
  const canvasRef = useRef(null);
  const touchStartRef = useRef(null);
  const snakeRef = useRef(copySnake());
  const directionRef = useRef(DIRECTIONS.right);
  const queuedDirectionRef = useRef(DIRECTIONS.right);
  const foodRef = useRef(INITIAL_FOOD);
  const growthRef = useRef(0);
  const [snake, setSnake] = useState(copySnake);
  const [food, setFood] = useState(INITIAL_FOOD);
  const [score, setScore] = useState(0);
  const [savedBest] = useState(() => {
    const savedBest = window.localStorage.getItem("etihad-snake-best");
    return savedBest ? Number(savedBest) : 0;
  });
  const [paused, setPaused] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [running, setRunning] = useState(true);

  const resetGame = useCallback(() => {
    const nextSnake = copySnake();
    const nextFood = createFood(nextSnake);

    directionRef.current = DIRECTIONS.right;
    queuedDirectionRef.current = DIRECTIONS.right;
    snakeRef.current = nextSnake;
    foodRef.current = keepFoodInBoard(nextFood);
    growthRef.current = 0;
    setSnake(nextSnake);
    setFood(foodRef.current);
    setScore(0);
    setPaused(false);
    setGameOver(false);
    setRunning(true);
  }, []);

  const changeDirection = useCallback((nextDirection) => {
    const currentDirection = directionRef.current;

    if (
      nextDirection.x === -currentDirection.x &&
      nextDirection.y === -currentDirection.y
    ) {
      return;
    }

    queuedDirectionRef.current = nextDirection;
  }, []);

  const handleKeyDown = useCallback(
    (event) => {
      const keyDirections = {
        ArrowUp: DIRECTIONS.up,
        w: DIRECTIONS.up,
        W: DIRECTIONS.up,
        ArrowDown: DIRECTIONS.down,
        s: DIRECTIONS.down,
        S: DIRECTIONS.down,
        ArrowLeft: DIRECTIONS.left,
        a: DIRECTIONS.left,
        A: DIRECTIONS.left,
        ArrowRight: DIRECTIONS.right,
        d: DIRECTIONS.right,
        D: DIRECTIONS.right,
      };

      if (keyDirections[event.key]) {
        event.preventDefault();
        changeDirection(keyDirections[event.key]);
      } else if (event.key === " ") {
        event.preventDefault();
        setPaused((current) => !current);
      } else if (event.key.toLowerCase() === "r") {
        resetGame();
      } else if (event.key === "Escape") {
        onClose();
      }
    },
    [changeDirection, onClose, resetGame],
  );

  useEffect(() => {
    if (!open) return undefined;

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [handleKeyDown, open, resetGame]);

  useEffect(() => {
    if (!open || !running || paused || gameOver) return undefined;

    const timer = window.setInterval(() => {
      const currentSnake = snakeRef.current;
      const nextDirection = queuedDirectionRef.current;
      directionRef.current = nextDirection;

      const nextHead = {
        x: currentSnake[0].x + nextDirection.x,
        y: currentSnake[0].y + nextDirection.y,
      };
      const hitsWall =
        nextHead.x < 0 ||
        nextHead.x >= COLUMNS ||
        nextHead.y < 0 ||
        nextHead.y >= ROWS;
      const ateFood = nextHead.x === foodRef.current.x && nextHead.y === foodRef.current.y;
      const bodyToCheck = ateFood ? currentSnake : currentSnake.slice(0, -1);
      const hitsSelf = bodyToCheck.some(
        (segment) => segment.x === nextHead.x && segment.y === nextHead.y,
      );

      if (hitsWall || hitsSelf) {
        setGameOver(true);
        setRunning(false);
        return;
      }

      const nextSnake = [nextHead, ...currentSnake];

      if (ateFood) {
        const nextFood = keepFoodInBoard(createFood(nextSnake));
        foodRef.current = nextFood;
        growthRef.current += GROWTH_PER_FOOD - 1;
        setFood(nextFood);
        setScore((currentScore) => currentScore + 1);
      } else if (growthRef.current > 0) {
        growthRef.current -= 1;
      } else {
        nextSnake.pop();
      }

      snakeRef.current = nextSnake;
      setSnake(nextSnake);
    }, STEP_MS);

    return () => window.clearInterval(timer);
  }, [gameOver, open, paused, running]);

  const best = Math.max(savedBest, score);

  useEffect(() => {
    if (score > savedBest) {
      window.localStorage.setItem("etihad-snake-best", String(score));
    }
  }, [savedBest, score]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    const cellWidth = canvas.width / COLUMNS;
    const cellHeight = canvas.height / ROWS;
    const visibleFood = keepFoodInBoard(food);

    context.fillStyle = "#071a2c";
    context.fillRect(0, 0, canvas.width, canvas.height);

    context.strokeStyle = "rgba(113, 164, 199, 0.11)";
    context.lineWidth = 1;
    for (let x = 1; x < COLUMNS; x += 1) {
      context.beginPath();
      context.moveTo(x * cellWidth, 0);
      context.lineTo(x * cellWidth, canvas.height);
      context.stroke();
    }
    for (let y = 1; y < ROWS; y += 1) {
      context.beginPath();
      context.moveTo(0, y * cellHeight);
      context.lineTo(canvas.width, y * cellHeight);
      context.stroke();
    }

    // Highlight the dangerous outer columns so the board edges are easy to see.
    context.save();
    context.fillStyle = "rgba(255, 61, 75, 0.055)";
    context.fillRect(0, 0, cellWidth, canvas.height);
    context.fillRect(canvas.width - cellWidth, 0, cellWidth, canvas.height);
    context.strokeStyle = "#ff3d4b";
    context.shadowColor = "rgba(255, 42, 61, 0.95)";
    context.shadowBlur = 14;
    context.lineWidth = 3;
    context.lineCap = "round";
    context.beginPath();
    context.moveTo(3, 0);
    context.lineTo(3, canvas.height);
    context.moveTo(canvas.width - 3, 0);
    context.lineTo(canvas.width - 3, canvas.height);
    context.stroke();
    context.restore();

    context.fillStyle = "#ff762c";
    context.shadowColor = "rgba(255, 118, 44, 0.55)";
    context.shadowBlur = 16;
    context.beginPath();
    context.arc(
      visibleFood.x * cellWidth + cellWidth / 2,
      visibleFood.y * cellHeight + cellHeight / 2,
      Math.min(cellWidth, cellHeight) * 0.32,
      0,
      Math.PI * 2,
    );
    context.fill();
    context.shadowBlur = 0;

    snake.forEach((segment, index) => {
      const inset = Math.min(cellWidth, cellHeight) * 0.1;
      const radius = Math.min(cellWidth, cellHeight) * 0.24;
      const left = segment.x * cellWidth + inset;
      const top = segment.y * cellHeight + inset;
      const width = cellWidth - inset * 2;
      const height = cellHeight - inset * 2;

      context.fillStyle = index === 0 ? "#b8f45f" : "#77d43d";
      context.beginPath();
      context.roundRect(left, top, width, height, radius);
      context.fill();
    });
  }, [food, snake]);

  const handleTouchStart = (event) => {
    const [touch] = event.touches;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event) => {
    if (!touchStartRef.current) return;

    const [touch] = event.changedTouches;
    const deltaX = touch.clientX - touchStartRef.current.x;
    const deltaY = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.max(Math.abs(deltaX), Math.abs(deltaY)) < 18) return;

    if (Math.abs(deltaX) > Math.abs(deltaY)) {
      changeDirection(deltaX > 0 ? DIRECTIONS.right : DIRECTIONS.left);
    } else {
      changeDirection(deltaY > 0 ? DIRECTIONS.down : DIRECTIONS.up);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[1100] flex min-h-full items-start justify-center overflow-y-auto bg-[#06111dcc] p-3 backdrop-blur-sm sm:items-center sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      dir="rtl"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="snake-game-title"
        className="my-3 flex w-full max-w-2xl flex-col rounded-[28px] border border-white/10 bg-[#102b43] p-4 text-white shadow-2xl sm:my-6 sm:p-6"
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <p className="mb-1 text-sm font-semibold uppercase tracking-[0.2em] text-[#ff9a67]">
              بازی‌های اتحاد
            </p>
            <h2 id="snake-game-title" className="text-2xl font-black sm:text-3xl">
              بازی مار
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              از کلیدهای جهت، WASD، کشیدن انگشت یا کنترل‌های لمسی استفاده کنید.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن بازی مار"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-2xl text-slate-200 transition hover:bg-white/20"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl bg-white/8 px-4 py-3 text-center">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-300">امتیاز</div>
            <div className="text-2xl font-black text-[#b8f45f]">{score}</div>
          </div>
          <div className="rounded-2xl bg-white/8 px-4 py-3 text-center">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-300">بهترین</div>
            <div className="text-2xl font-black text-[#ff9a67]">{best}</div>
          </div>
          <div className="col-span-2 flex items-center justify-center rounded-2xl bg-white/8 px-4 py-3 text-center text-sm text-slate-300 sm:col-span-2">
            {gameOver ? "بازی تمام شد — برای بازی دوباره بزنید" : paused ? "بازی متوقف است" : "ادامه بده!"}
          </div>
        </div>

        <div
          className="relative w-full rounded-2xl border-4 border-[#244963] bg-[#071a2c] shadow-inner"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <canvas
            ref={canvasRef}
            width="600"
            height="480"
            className="mx-auto block h-auto w-full max-w-full rounded-[12px] object-contain touch-none"
            style={{ maxHeight: "max(240px, min(480px, calc(100svh - 22rem)))" }}
          />
          {(paused || gameOver) && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#06111db8] px-4 text-center">
              <p className="text-2xl font-black sm:text-3xl">{gameOver ? "بازی تمام شد" : "مکث"}</p>
              <p className="mt-2 text-sm text-slate-200">
                {gameOver ? `امتیاز شما: ${score}` : "هر وقت آماده بودید ادامه دهید."}
              </p>
            </div>
          )}
        </div>

        <div
          dir="ltr"
          className="mt-4 grid grid-cols-3 gap-2 self-center sm:hidden"
        >
          <span />
          <button
            type="button"
            onClick={() => changeDirection(DIRECTIONS.up)}
            aria-label="حرکت به بالا"
            className="h-14 w-16 rounded-2xl bg-white/12 text-2xl font-bold active:bg-[#ff762c]"
          >
            ↑
          </button>
          <span />
          <button
            type="button"
            onClick={() => changeDirection(DIRECTIONS.left)}
            aria-label="حرکت به چپ"
            className="h-14 w-16 rounded-2xl bg-white/12 text-2xl font-bold active:bg-[#ff762c]"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => changeDirection(DIRECTIONS.down)}
            aria-label="حرکت به پایین"
            className="h-14 w-16 rounded-2xl bg-white/12 text-2xl font-bold active:bg-[#ff762c]"
          >
            ↓
          </button>
          <button
            type="button"
            onClick={() => changeDirection(DIRECTIONS.right)}
            aria-label="حرکت به راست"
            className="h-14 w-16 rounded-2xl bg-white/12 text-2xl font-bold active:bg-[#ff762c]"
          >
            →
          </button>
        </div>

        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => setPaused((current) => !current)}
            disabled={gameOver}
            className="min-h-11 rounded-full bg-white/12 px-5 py-2.5 text-sm font-bold transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {paused ? "ادامه" : "مکث"}
          </button>
          <button
            type="button"
            onClick={resetGame}
            className="min-h-11 rounded-full bg-gradient-to-r from-[#ff762c] to-[#ff4e1f] px-5 py-2.5 text-sm font-bold shadow-lg shadow-orange-500/20 transition hover:-translate-y-0.5"
          >
            شروع دوباره
          </button>
        </div>
      </div>
    </div>
  );
}

export default SnakeGame;
