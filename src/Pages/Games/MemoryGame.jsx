import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Brain,
  CheckCircle2,
  Clock3,
  RotateCcw,
  Sparkles,
  Trophy,
  Undo2,
  XCircle,
} from "lucide-react";

const CARD_PAIRS = [
  { pairId: "star", symbol: "★", name: "ستاره", color: "#ffd34f" },
  { pairId: "heart", symbol: "♥", name: "قلب", color: "#ff6b78" },
  { pairId: "leaf", symbol: "♣", name: "برگ", color: "#8ee36f" },
  { pairId: "moon", symbol: "☾", name: "ماه", color: "#b8a4ff" },
  { pairId: "sun", symbol: "☀", name: "خورشید", color: "#ff9a67" },
  { pairId: "diamond", symbol: "◆", name: "الماس", color: "#67d8ff" },
  { pairId: "flower", symbol: "✿", name: "گل", color: "#ff9fce" },
  { pairId: "music", symbol: "♫", name: "موسیقی", color: "#c5f36b" },
  { pairId: "cloud", symbol: "☁", name: "ابر", color: "#a9d8ff" },
  { pairId: "rocket", symbol: "🚀", name: "موشک", color: "#ffaf7a" },
];

const LEVELS = [
  { value: 1, label: "آسان", pairs: 6, description: "برای شروع و تمرین آرام" },
  { value: 2, label: "متوسط", pairs: 8, description: "چالش بیشتر برای حافظه" },
  { value: 3, label: "پیشرفته", pairs: 10, description: "آزمون کامل حافظه" },
];

const shuffle = (items) => {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[randomIndex]] = [copy[randomIndex], copy[index]];
  }
  return copy;
};

const createDeck = (pairCount) =>
  shuffle(
    CARD_PAIRS.slice(0, pairCount).flatMap((pair) => [pair, pair]),
  ).map((pair, index) => ({
    ...pair,
    cardId: `${pair.pairId}-${index}`,
  }));

const formatTime = (seconds) => {
  const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
  const remainingSeconds = String(seconds % 60).padStart(2, "0");
  return `${minutes}:${remainingSeconds}`;
};

function MemoryGame({ open, onClose }) {
  const [level, setLevel] = useState(null);
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedPairs, setMatchedPairs] = useState([]);
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [status, setStatus] = useState("ready");
  const [bestMoves, setBestMoves] = useState(() => {
    const stored = window.localStorage.getItem("etihad-memory-best-moves");
    return stored ? Number(stored) : 0;
  });
  const mismatchTimerRef = useRef(null);

  const currentLevel = useMemo(
    () => LEVELS.find((item) => item.value === level),
    [level],
  );

  const resetRound = useCallback((selectedLevel) => {
    const chosenLevel = LEVELS.find((item) => item.value === selectedLevel);
    if (!chosenLevel) return;

    window.clearTimeout(mismatchTimerRef.current);
    setLevel(selectedLevel);
    setCards(createDeck(chosenLevel.pairs));
    setFlippedCards([]);
    setMatchedPairs([]);
    setMoves(0);
    setMatches(0);
    setSeconds(0);
    setStatus("playing");
  }, []);

  const changeLevel = () => {
    window.clearTimeout(mismatchTimerRef.current);
    setLevel(null);
    setCards([]);
    setFlippedCards([]);
    setMatchedPairs([]);
    setMoves(0);
    setMatches(0);
    setSeconds(0);
    setStatus("ready");
  };

  const handleCardClick = (card) => {
    if (
      status !== "playing" ||
      flippedCards.length >= 2 ||
      flippedCards.includes(card.cardId) ||
      matchedPairs.includes(card.pairId)
    ) {
      return;
    }

    const nextFlippedCards = [...flippedCards, card.cardId];
    setFlippedCards(nextFlippedCards);

    if (nextFlippedCards.length !== 2) return;

    const firstCard = cards.find((item) => item.cardId === nextFlippedCards[0]);
    const secondCard = cards.find((item) => item.cardId === nextFlippedCards[1]);
    const nextMoves = moves + 1;
    setMoves(nextMoves);

    if (firstCard?.pairId === secondCard?.pairId) {
      const nextMatches = matches + 1;
      setMatchedPairs((current) => [...current, card.pairId]);
      setFlippedCards([]);
      setMatches(nextMatches);

      if (nextMatches === currentLevel.pairs) {
        setStatus("won");
        if (bestMoves === 0 || nextMoves < bestMoves) {
          setBestMoves(nextMoves);
          window.localStorage.setItem("etihad-memory-best-moves", String(nextMoves));
        }
      }
    } else {
      mismatchTimerRef.current = window.setTimeout(() => {
        setFlippedCards([]);
      }, 850);
    }
  };

  useEffect(() => {
    if (!open || status !== "playing") return undefined;

    const timer = window.setInterval(() => {
      setSeconds((current) => current + 1);
    }, 1000);

    return () => window.clearInterval(timer);
  }, [open, status]);

  useEffect(() => {
    if (!open) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
      window.clearTimeout(mismatchTimerRef.current);
    };
  }, [onClose, open]);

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
        aria-labelledby="memory-game-title"
        className="my-3 flex w-full max-w-4xl flex-col rounded-[28px] border border-white/10 bg-[#102b43] p-4 text-white shadow-2xl sm:my-6 sm:p-6"
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="mb-1 flex items-center gap-2 text-sm font-semibold tracking-[0.12em] text-[#ff9a67]">
              <Brain className="h-4 w-4" />
              چالش ذهنی
            </p>
            <h2 id="memory-game-title" className="text-2xl font-black sm:text-3xl">
              بازی حافظه
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              کارت‌های مشابه را پیدا کنید و قدرت حافظه‌تان را بسنجید.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن بازی حافظه"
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

        {status === "ready" ? (
          <div className="rounded-[24px] border border-white/10 bg-white/[0.07] p-5 sm:p-7">
            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#ff762c] to-[#ff4e1f] shadow-lg shadow-orange-500/20">
                <Sparkles className="h-7 w-7" />
              </div>
              <div>
                <h3 className="text-xl font-black">سطح بازی را انتخاب کنید</h3>
                <p className="mt-1 text-sm leading-6 text-slate-300">
                  هر سطح تعداد متفاوتی جفت کارت دارد.
                </p>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {LEVELS.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => resetRound(item.value)}
                  className="group flex min-h-36 flex-col items-start justify-between rounded-2xl border border-white/10 bg-[#071a2c] p-4 text-right transition hover:-translate-y-1 hover:border-[#ff762c] hover:bg-[#ff762c] active:scale-95"
                >
                  <span className="text-xs font-bold text-[#ff9a67] group-hover:text-white">
                    {item.pairs} جفت کارت
                  </span>
                  <span>
                    <span className="block text-xl font-black">{item.label}</span>
                    <span className="mt-1 block text-xs leading-5 text-slate-400 group-hover:text-orange-50">
                      {item.description}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
              <div className="rounded-2xl bg-white/[0.08] px-3 py-3 text-center">
                <div className="text-xs font-semibold text-slate-300">حرکت‌ها</div>
                <div className="text-2xl font-black text-[#b8f45f]">{moves}</div>
              </div>
              <div className="rounded-2xl bg-white/[0.08] px-3 py-3 text-center">
                <div className="text-xs font-semibold text-slate-300">جفت‌ها</div>
                <div className="text-2xl font-black text-[#ff9a67]">{matches}/{currentLevel?.pairs}</div>
              </div>
              <div className="rounded-2xl bg-white/[0.08] px-3 py-3 text-center">
                <div className="flex items-center justify-center gap-1 text-xs font-semibold text-slate-300">
                  <Clock3 className="h-3.5 w-3.5" /> زمان
                </div>
                <div className="text-2xl font-black text-white">{formatTime(seconds)}</div>
              </div>
              <div className="rounded-2xl bg-white/[0.08] px-3 py-3 text-center">
                <div className="text-xs font-semibold text-slate-300">بهترین حرکت</div>
                <div className="text-2xl font-black text-[#ffd34f]">{bestMoves || "-"}</div>
              </div>
              <div className="col-span-2 rounded-2xl bg-white/[0.08] px-3 py-3 text-center sm:col-span-1">
                <div className="text-xs font-semibold text-slate-300">سطح</div>
                <div className="text-xl font-black text-white">{currentLevel?.label}</div>
              </div>
            </div>

            <div className="relative rounded-[24px] border border-white/10 bg-white/[0.07] p-3 sm:p-5">
              <div className="mb-4 flex items-center justify-between gap-3 px-1 text-sm text-slate-300">
                <span className="flex items-center gap-2">
                  <Trophy className="h-4 w-4 text-[#ff9a67]" />
                  همه جفت‌ها را پیدا کنید
                </span>
                <button
                  type="button"
                  onClick={changeLevel}
                  className="text-xs font-bold text-[#ff9a67] transition hover:text-white"
                >
                  تغییر سطح
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3 md:grid-cols-5">
                {cards.map((card) => {
                  const isFlipped = flippedCards.includes(card.cardId);
                  const isMatched = matchedPairs.includes(card.pairId);
                  const isFaceUp = isFlipped || isMatched;

                  return (
                    <button
                      key={card.cardId}
                      type="button"
                      onClick={() => handleCardClick(card)}
                      disabled={isMatched || status === "won"}
                      aria-label={isFaceUp ? `کارت ${card.name}` : "کارت بسته"}
                      className="group relative aspect-square [perspective:900px] disabled:cursor-default"
                    >
                      <span
                        className="relative block h-full w-full rounded-2xl transition-transform duration-500"
                        style={{
                          transformStyle: "preserve-3d",
                          transform: isFaceUp ? "rotateY(180deg)" : "rotateY(0deg)",
                        }}
                      >
                        <span
                          className="absolute inset-0 flex items-center justify-center rounded-2xl border border-white/10 bg-[#071a2c] text-2xl text-slate-400 shadow-lg transition group-hover:border-[#ff762c] group-hover:text-[#ff9a67] sm:text-3xl"
                          style={{ backfaceVisibility: "hidden" }}
                        >
                          ?
                        </span>
                        <span
                          className={`absolute inset-0 flex flex-col items-center justify-center rounded-2xl border bg-[#163e58] shadow-lg ${isMatched ? "border-[#b8f45f]/70" : "border-[#4f7890]"}`}
                          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                        >
                          <span className="text-3xl sm:text-4xl" style={{ color: card.color }}>
                            {card.symbol}
                          </span>
                          {isMatched && <CheckCircle2 className="mt-1 h-4 w-4 text-[#b8f45f]" />}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {status === "won" && (
                <div className="absolute inset-0 flex items-center justify-center rounded-[24px] bg-[#06111dcc] p-5 backdrop-blur-[2px]">
                  <div className="max-w-sm rounded-3xl border border-white/10 bg-[#102b43]/95 p-6 text-center shadow-2xl">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#b8f45f]/15 text-[#b8f45f]"><Trophy className="h-7 w-7" /></div>
                    <h3 className="mt-4 text-2xl font-black">آفرین! همه جفت‌ها پیدا شد.</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-300">در {moves} حرکت و {formatTime(seconds)} زمان، بازی را کامل کردید.</p>
                    <div className="mt-5 flex gap-3"><button type="button" onClick={() => resetRound(level)} className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#ff762c] to-[#ff4e1f] px-4 text-sm font-black"><RotateCcw className="h-4 w-4" /> دوباره</button><button type="button" onClick={changeLevel} className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-2xl bg-white/10 px-4 text-sm font-black hover:bg-white/20"><Undo2 className="h-4 w-4" /> سطح جدید</button></div>
                  </div>
                </div>
              )}
            </div>

            {status === "playing" && (
              <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs leading-6 text-slate-400">
                <XCircle className="h-4 w-4 text-[#ff9a67]" />
                اگر کارت‌ها مشابه نبودند، جای آن‌ها را به خاطر بسپارید.
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default MemoryGame;
