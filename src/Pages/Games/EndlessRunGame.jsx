import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Coins,
  Pause,
  Play,
  RotateCcw,
  Trophy,
  Zap,
} from "lucide-react";

const CANVAS_WIDTH = 720;
const CANVAS_HEIGHT = 440;
const PLAYER_Y = 348;
const PLAYER_HEIGHT = 62;
const PLAYER_COLLISION_WIDTH = 42;
const LANES = [180, 360, 540];
const BEST_SCORE_KEY = "etihad-endless-run-best";

const randomLane = () => Math.floor(Math.random() * LANES.length);

const makeObject = (type, lane, y) => ({
  id: `${type}-${Date.now()}-${Math.random()}`,
  type,
  lane,
  y,
  width: type === "coin" ? 30 : 58,
  height: type === "coin" ? 30 : 54,
});

function drawRunner(context, centerX, time) {
  const bounce = Math.sin(time / 85) * 2;
  const legSwing = Math.sin(time / 105) * 10;
  const top = PLAYER_Y + bounce;

  context.save();
  context.translate(centerX, top);

  context.lineCap = "round";
  context.lineJoin = "round";
  context.shadowColor = "rgba(255, 67, 84, 0.55)";
  context.shadowBlur = 18;

  // The character is drawn from above: head, shoulders, arms, body, and feet
  // are visible as one compact top-down silhouette.
  context.strokeStyle = "#f5b97b";
  context.lineWidth = 7;
  context.beginPath();
  context.moveTo(-8, 39);
  context.lineTo(-11 - legSwing * 0.28, 59);
  context.moveTo(8, 39);
  context.lineTo(11 + legSwing * 0.28, 59);
  context.stroke();

  context.strokeStyle = "#ff8b4b";
  context.lineWidth = 6;
  context.beginPath();
  context.moveTo(-14, 20);
  context.lineTo(-26 + legSwing * 0.25, 29);
  context.moveTo(14, 20);
  context.lineTo(26 - legSwing * 0.25, 29);
  context.stroke();

  context.fillStyle = "#e23d4d";
  context.beginPath();
  context.roundRect(-16, 10, 32, 35, 12);
  context.fill();

  context.fillStyle = "#ff6b6b";
  context.beginPath();
  context.roundRect(-10, 14, 20, 22, 8);
  context.fill();

  context.fillStyle = "#ffd2a6";
  context.beginPath();
  context.arc(0, -3, 15, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = "#153a5a";
  context.beginPath();
  context.arc(0, -7, 16, Math.PI, Math.PI * 2);
  context.fill();
  context.fillRect(-16, -7, 32, 6);

  context.fillStyle = "#bdefff";
  context.beginPath();
  context.ellipse(0, -9, 8, 3, 0, 0, Math.PI * 2);
  context.fill();

  context.restore();
}

function drawCoin(context, object) {
  const centerX = LANES[object.lane];
  const centerY = object.y + object.height / 2;

  context.save();
  context.shadowColor = "rgba(255, 205, 67, 0.8)";
  context.shadowBlur = 18;
  const gradient = context.createRadialGradient(
    centerX - 5,
    centerY - 5,
    2,
    centerX,
    centerY,
    18,
  );
  gradient.addColorStop(0, "#fff5a6");
  gradient.addColorStop(0.45, "#ffd34f");
  gradient.addColorStop(1, "#f59e0b");
  context.fillStyle = gradient;
  context.beginPath();
  context.arc(centerX, centerY, 16, 0, Math.PI * 2);
  context.fill();
  context.shadowBlur = 0;
  context.strokeStyle = "#fff7c2";
  context.lineWidth = 2;
  context.stroke();
  context.fillStyle = "#a16207";
  context.font = "900 17px Arial";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText("★", centerX, centerY + 1);
  context.restore();
}

function drawObstacle(context, object) {
  const centerX = LANES[object.lane];
  const left = centerX - object.width / 2;

  context.save();
  context.shadowColor = "rgba(255, 82, 82, 0.55)";
  context.shadowBlur = 18;
  const gradient = context.createLinearGradient(0, object.y, 0, object.y + object.height);
  gradient.addColorStop(0, "#ff8b5c");
  gradient.addColorStop(1, "#e53e3e");
  context.fillStyle = gradient;
  context.beginPath();
  context.roundRect(left, object.y, object.width, object.height, 14);
  context.fill();
  context.shadowBlur = 0;

  context.strokeStyle = "rgba(255, 255, 255, 0.65)";
  context.lineWidth = 5;
  context.beginPath();
  context.moveTo(left + 13, object.y + object.height - 10);
  context.lineTo(left + object.width - 13, object.y + 10);
  context.moveTo(left + 13, object.y + 10);
  context.lineTo(left + object.width - 13, object.y + object.height - 10);
  context.stroke();
  context.restore();
}

const FLOWER_COLORS = ["#ff6b8a", "#ffd34f", "#c084fc", "#f97316"];

function drawFlower(context, x, y, color, time) {
  const sway = Math.sin(time / 700 + x) * 2;

  context.save();
  context.strokeStyle = "#2f7d3d";
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(x, y + 12);
  context.quadraticCurveTo(x + sway, y + 5, x + sway, y - 2);
  context.stroke();

  context.fillStyle = color;
  for (let index = 0; index < 5; index += 1) {
    const angle = (Math.PI * 2 * index) / 5;
    context.beginPath();
    context.ellipse(
      x + sway + Math.cos(angle) * 5,
      y - 3 + Math.sin(angle) * 5,
      3.8,
      5,
      angle,
      0,
      Math.PI * 2,
    );
    context.fill();
  }

  context.fillStyle = "#facc15";
  context.beginPath();
  context.arc(x + sway, y - 3, 3, 0, Math.PI * 2);
  context.fill();
  context.restore();
}

function drawScene(context, objects, playerX, roadOffset, time, distance) {
  const background = context.createLinearGradient(0, 0, 0, CANVAS_HEIGHT);
  background.addColorStop(0, "#86c9e8");
  background.addColorStop(0.38, "#d7f0c4");
  background.addColorStop(1, "#63ad58");
  context.fillStyle = background;
  context.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  context.fillStyle = "rgba(255, 255, 255, 0.6)";
  [
    [118, 58, 30],
    [600, 82, 25],
  ].forEach(([x, y, size]) => {
    context.beginPath();
    context.arc(x, y, size, 0, Math.PI * 2);
    context.arc(x + size * 0.9, y + 3, size * 0.72, 0, Math.PI * 2);
    context.arc(x - size * 0.85, y + 5, size * 0.62, 0, Math.PI * 2);
    context.fill();
  });

  context.fillStyle = "#75b968";
  context.beginPath();
  context.moveTo(0, 152);
  context.quadraticCurveTo(120, 92, 240, 148);
  context.quadraticCurveTo(360, 82, 485, 148);
  context.quadraticCurveTo(610, 96, CANVAS_WIDTH, 148);
  context.lineTo(CANVAS_WIDTH, CANVAS_HEIGHT);
  context.lineTo(0, CANVAS_HEIGHT);
  context.closePath();
  context.fill();

  // A warm dirt trail replaces the city road while keeping three playable lanes.
  const pathGradient = context.createLinearGradient(0, 0, 0, CANVAS_HEIGHT);
  pathGradient.addColorStop(0, "#d2ad72");
  pathGradient.addColorStop(1, "#ad7548");
  context.fillStyle = pathGradient;
  context.beginPath();
  context.moveTo(175, 0);
  context.lineTo(142, CANVAS_HEIGHT);
  context.lineTo(578, CANVAS_HEIGHT);
  context.lineTo(545, 0);
  context.closePath();
  context.fill();

  context.strokeStyle = "rgba(238, 203, 142, 0.8)";
  context.lineWidth = 5;
  context.beginPath();
  context.moveTo(175, 0);
  context.lineTo(142, CANVAS_HEIGHT);
  context.moveTo(545, 0);
  context.lineTo(578, CANVAS_HEIGHT);
  context.stroke();

  // Faint trail markers make the three lanes readable without looking like a street.
  context.fillStyle = "rgba(92, 64, 37, 0.25)";
  [270, 450].forEach((x) => {
    for (let y = -54 + roadOffset; y < CANVAS_HEIGHT; y += 78) {
      context.beginPath();
      context.ellipse(x, y + 18, 8, 4, 0.15, 0, Math.PI * 2);
      context.fill();
    }
  });

  // Grass texture and flowers decorate the meadow on both sides of the trail.
  for (let x = 16; x < CANVAS_WIDTH; x += 28) {
    const isOnLeft = x < 145;
    const isOnRight = x > 575;
    if (!isOnLeft && !isOnRight) continue;
    const baseY = 188 + ((x * 13) % 100);
    const sway = Math.sin(time / 500 + x) * 3;
    context.strokeStyle = "rgba(38, 112, 51, 0.65)";
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(x, baseY + 15);
    context.lineTo(x - 4 + sway, baseY);
    context.moveTo(x, baseY + 15);
    context.lineTo(x + 5 + sway, baseY + 2);
    context.stroke();
  }

  [72, 184, 296, 408].forEach((row, index) => {
    const flowerY = ((row + roadOffset * 0.22) % 470) - 24;
    drawFlower(
      context,
      40 + (index % 2) * 68,
      flowerY,
      FLOWER_COLORS[index % FLOWER_COLORS.length],
      time,
    );
    drawFlower(
      context,
      610 + (index % 2) * 68,
      flowerY + 34,
      FLOWER_COLORS[(index + 1) % FLOWER_COLORS.length],
      time,
    );
  });

  objects.forEach((object) => {
    if (object.type === "coin") drawCoin(context, object);
    else drawObstacle(context, object);
  });

  drawRunner(context, playerX, time);

  context.direction = "ltr";
  context.fillStyle = "rgba(255, 255, 255, 0.72)";
  context.font = "700 13px Arial";
  context.textAlign = "left";
  context.fillText(`DISTANCE ${Math.floor(distance)} m`, 96, 30);
}

function EndlessRunGame({ open, onClose }) {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const lastTimeRef = useRef(0);
  const playerLaneRef = useRef(1);
  const playerXRef = useRef(LANES[1]);
  const objectsRef = useRef([]);
  const spawnTimerRef = useRef(0.4);
  const roadOffsetRef = useRef(0);
  const distanceRef = useRef(0);
  const coinsRef = useRef(0);
  const scoreRef = useRef(0);
  const statusRef = useRef("running");
  const touchStartRef = useRef(null);
  const [status, setStatus] = useState("running");
  const [stats, setStats] = useState({ score: 0, coins: 0, distance: 0 });
  const [best, setBest] = useState(() => {
    const stored = window.localStorage.getItem(BEST_SCORE_KEY);
    return stored ? Number(stored) : 0;
  });
  const bestRef = useRef(best);

  const resetGame = useCallback(() => {
    playerLaneRef.current = 1;
    playerXRef.current = LANES[1];
    objectsRef.current = [];
    spawnTimerRef.current = 0.4;
    roadOffsetRef.current = 0;
    distanceRef.current = 0;
    coinsRef.current = 0;
    scoreRef.current = 0;
    statusRef.current = "running";
    setStatus("running");
    setStats({ score: 0, coins: 0, distance: 0 });
  }, []);

  const movePlayer = useCallback((direction) => {
    if (statusRef.current !== "running") return;
    playerLaneRef.current = Math.max(
      0,
      Math.min(LANES.length - 1, playerLaneRef.current + direction),
    );
  }, []);

  const togglePause = useCallback(() => {
    if (statusRef.current === "running") {
      statusRef.current = "paused";
      setStatus("paused");
    } else if (statusRef.current === "paused") {
      statusRef.current = "running";
      setStatus("running");
    }
  }, []);

  const handleKeyDown = useCallback(
    (event) => {
      if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") {
        event.preventDefault();
        movePlayer(-1);
      } else if (
        event.key === "ArrowRight" ||
        event.key.toLowerCase() === "d"
      ) {
        event.preventDefault();
        movePlayer(1);
      } else if (event.key === " " || event.key === "p" || event.key === "P") {
        event.preventDefault();
        togglePause();
      } else if (event.key.toLowerCase() === "r") {
        resetGame();
      } else if (event.key === "Escape") {
        onClose();
      }
    },
    [movePlayer, onClose, resetGame, togglePause],
  );

  useEffect(() => {
    if (!open) return undefined;

    bestRef.current = best;
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [best, handleKeyDown, open]);

  useEffect(() => {
    if (!open) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const context = canvas.getContext("2d");

    const finishGame = () => {
      const currentScore = scoreRef.current;
      statusRef.current = "gameover";
      setStatus("gameover");
      if (currentScore > bestRef.current) {
        bestRef.current = currentScore;
        setBest(currentScore);
        window.localStorage.setItem(BEST_SCORE_KEY, String(currentScore));
      }
    };

    const spawnWave = () => {
      const obstacleLane = randomLane();
      const nextObjects = [makeObject("obstacle", obstacleLane, -68)];

      if (Math.random() > 0.28) {
        const coinLane = randomLane();
        nextObjects.push(makeObject("coin", coinLane, -158));
      }

      if (Math.random() > 0.82) {
        const secondLane = randomLane();
        if (secondLane !== obstacleLane) {
          nextObjects.push(makeObject("coin", secondLane, -280));
        }
      }

      objectsRef.current = [...objectsRef.current, ...nextObjects];
    };

    const update = (delta) => {
      const speed = 245 + Math.min(150, distanceRef.current * 0.42);
      distanceRef.current += speed * delta * 0.018;
      roadOffsetRef.current = (roadOffsetRef.current + speed * delta * 0.42) % 78;
      spawnTimerRef.current -= delta;

      if (spawnTimerRef.current <= 0) {
        spawnWave();
        spawnTimerRef.current = Math.max(0.55, 0.95 - distanceRef.current * 0.0015);
      }

      const playerTop = PLAYER_Y + 8;
      const playerBottom = PLAYER_Y + PLAYER_HEIGHT - 8;
      const targetPlayerX = LANES[playerLaneRef.current];
      // Interpolate toward the selected lane so left/right movement feels smooth.
      playerXRef.current +=
        (targetPlayerX - playerXRef.current) * Math.min(1, delta * 14);
      const nextObjects = [];

      for (const object of objectsRef.current) {
        const nextObject = { ...object, y: object.y + speed * delta };
        const objectX = LANES[nextObject.lane];
        const overlapsHorizontally =
          Math.abs(objectX - playerXRef.current) <
          (nextObject.width + PLAYER_COLLISION_WIDTH) / 2;
        const overlapsPlayer =
          nextObject.y + nextObject.height >= playerTop &&
          nextObject.y <= playerBottom;

        if (overlapsHorizontally && overlapsPlayer && nextObject.type === "coin") {
          coinsRef.current += 1;
          scoreRef.current += 25;
          continue;
        }

        if (
          overlapsHorizontally &&
          overlapsPlayer &&
          nextObject.type === "obstacle"
        ) {
          finishGame();
          return;
        }

        if (nextObject.y < CANVAS_HEIGHT + 80) nextObjects.push(nextObject);
      }

      objectsRef.current = nextObjects;
      scoreRef.current = Math.floor(distanceRef.current) + coinsRef.current * 25;
      setStats({
        score: scoreRef.current,
        coins: coinsRef.current,
        distance: Math.floor(distanceRef.current),
      });
    };

    const render = (time) => {
      context.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
      drawScene(
        context,
        objectsRef.current,
        playerXRef.current,
        roadOffsetRef.current,
        time,
        distanceRef.current,
      );
    };

    const loop = (time) => {
      const delta = Math.min((time - lastTimeRef.current) / 1000, 0.05);
      lastTimeRef.current = time;

      if (statusRef.current === "running") update(delta);
      render(time);
      animationRef.current = window.requestAnimationFrame(loop);
    };

    animationRef.current = window.requestAnimationFrame(loop);

    return () => {
      if (animationRef.current) window.cancelAnimationFrame(animationRef.current);
    };
  }, [open]);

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
    if (Math.abs(deltaX) > Math.abs(deltaY)) movePlayer(deltaX > 0 ? 1 : -1);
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
        aria-labelledby="endless-run-title"
        className="my-3 flex w-full max-w-3xl flex-col rounded-[28px] border border-white/10 bg-[#102b43] p-4 text-white shadow-2xl sm:my-6 sm:p-6"
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <p className="mb-1 flex items-center gap-2 text-sm font-semibold tracking-[0.12em] text-[#ff9a67]">
              <Zap className="h-4 w-4" />
              بازی‌های اتحاد
            </p>
            <h2 id="endless-run-title" className="text-2xl font-black sm:text-3xl">
              دوش نامحدود
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              از موانع کنار بروید، سکه‌ها را جمع کنید و رکورد تازه بسازید.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن بازی دوش نامحدود"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-slate-200 transition hover:bg-white/20"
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
          <div className="rounded-2xl bg-white/[0.08] px-4 py-3 text-center">
            <div className="text-xs font-semibold text-slate-300">امتیاز</div>
            <div className="text-2xl font-black text-[#b8f45f]">{stats.score}</div>
          </div>
          <div className="rounded-2xl bg-white/[0.08] px-4 py-3 text-center">
            <div className="flex items-center justify-center gap-1 text-xs font-semibold text-slate-300">
              <Coins className="h-3.5 w-3.5 text-[#ffd34f]" />
              سکه
            </div>
            <div className="text-2xl font-black text-[#ffd34f]">{stats.coins}</div>
          </div>
          <div className="rounded-2xl bg-white/[0.08] px-4 py-3 text-center">
            <div className="text-xs font-semibold text-slate-300">مسافت</div>
            <div className="text-2xl font-black text-white">{stats.distance}m</div>
          </div>
          <div className="rounded-2xl bg-white/[0.08] px-4 py-3 text-center">
            <div className="flex items-center justify-center gap-1 text-xs font-semibold text-slate-300">
              <Trophy className="h-3.5 w-3.5 text-[#ff9a67]" />
              بهترین
            </div>
            <div className="text-2xl font-black text-[#ff9a67]">{best}</div>
          </div>
        </div>

        <div
          className="relative overflow-hidden rounded-[24px] border border-[#244963] bg-[#071a2c] shadow-inner"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <canvas
            ref={canvasRef}
            width={CANVAS_WIDTH}
            height={CANVAS_HEIGHT}
            aria-label="بازی دوش نامحدود"
            className="block aspect-[18/11] h-auto w-full select-none"
          />

          {status !== "running" && (
            <div className="absolute inset-0 flex items-center justify-center bg-[#06111dcc] p-5 text-center backdrop-blur-[2px]">
              <div className="max-w-xs rounded-3xl border border-white/10 bg-[#102b43]/95 p-6 shadow-2xl">
                {status === "gameover" ? (
                  <>
                    <p className="text-sm font-semibold text-[#ff9a67]">برخورد با مانع!</p>
                    <h3 className="mt-2 text-2xl font-black">بازی تمام شد</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-300">
                      امتیاز شما {stats.score} و تعداد سکه‌ها {stats.coins} بود.
                    </p>
                    <button
                      type="button"
                      onClick={resetGame}
                      className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#ff762c] to-[#ff4e1f] px-5 text-sm font-black text-white transition hover:-translate-y-0.5"
                    >
                      <RotateCcw className="h-4 w-4" />
                      دوباره بازی کنید
                    </button>
                  </>
                ) : (
                  <>
                    <h3 className="text-2xl font-black">بازی متوقف است</h3>
                    <p className="mt-2 text-sm text-slate-300">برای ادامه روی دکمه زیر بزنید.</p>
                    <button
                      type="button"
                      onClick={togglePause}
                      className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#ff762c] to-[#ff4e1f] px-5 text-sm font-black text-white transition hover:-translate-y-0.5"
                    >
                      <Play className="h-4 w-4" />
                      ادامه بازی
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center justify-center gap-3" dir="ltr">
            <button
              type="button"
              onClick={() => movePlayer(-1)}
              aria-label="رفتن به مسیر چپ"
              className="flex h-12 w-14 items-center justify-center rounded-2xl bg-white/10 text-white transition hover:bg-white/20 active:scale-95"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={togglePause}
              aria-label={status === "paused" ? "ادامه بازی" : "توقف بازی"}
              className="flex h-12 w-14 items-center justify-center rounded-2xl bg-[#ff762c] text-white transition hover:bg-[#ff5d21] active:scale-95"
            >
              {status === "paused" ? <Play className="h-5 w-5" /> : <Pause className="h-5 w-5" />}
            </button>
            <button
              type="button"
              onClick={() => movePlayer(1)}
              aria-label="رفتن به مسیر راست"
              className="flex h-12 w-14 items-center justify-center rounded-2xl bg-white/10 text-white transition hover:bg-white/20 active:scale-95"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
          <p className="text-center text-xs leading-6 text-slate-400 sm:text-right">
            کلیدهای چپ و راست، A/D، کشیدن انگشت یا دکمه‌های پایین را استفاده کنید.
          </p>
        </div>
      </div>
    </div>
  );
}

export default EndlessRunGame;
