import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Lightbulb,
  Sparkles,
  Trophy,
  Volume2,
  XCircle,
} from "lucide-react";

const WORD_BANK = [
  { word: "learn", meaning: "آموختن", category: "Everyday", level: 1, hint: "To gain knowledge or a new skill.", example: "I learn something new every day." },
  { word: "brave", meaning: "شجاع", category: "Personality", level: 1, hint: "A person who is not afraid.", example: "The brave child helped the little bird." },
  { word: "honest", meaning: "صادق", category: "Personality", level: 1, hint: "Someone who tells the truth.", example: "An honest answer is always valuable." },
  { word: "careful", meaning: "محتاط", category: "Personality", level: 1, hint: "Doing something with attention.", example: "Be careful when you cross the road." },
  { word: "garden", meaning: "باغچه", category: "Places", level: 1, hint: "A place where flowers and plants grow.", example: "There are colorful flowers in the garden." },
  { word: "borrow", meaning: "قرض گرفتن", category: "Actions", level: 1, hint: "To take something and return it later.", example: "May I borrow your pencil?" },
  { word: "prepare", meaning: "آماده کردن", category: "Actions", level: 1, hint: "To get something ready.", example: "We prepare our books before class." },
  { word: "improve", meaning: "بهتر کردن", category: "Actions", level: 1, hint: "To make something better.", example: "Practice can improve your spelling." },
  { word: "explore", meaning: "کشف کردن", category: "Actions", level: 2, hint: "To travel around and learn about a place.", example: "We explore the forest with our teacher." },
  { word: "protect", meaning: "محافظت کردن", category: "Actions", level: 2, hint: "To keep someone or something safe.", example: "Trees protect the soil from the rain." },
  { word: "explain", meaning: "توضیح دادن", category: "Actions", level: 2, hint: "To make an idea clear to someone.", example: "Please explain the answer again." },
  { word: "compare", meaning: "مقایسه کردن", category: "Actions", level: 2, hint: "To look at two things and find their differences.", example: "We compare the two pictures." },
  { word: "imagine", meaning: "تصور کردن", category: "Thinking", level: 2, hint: "To create a picture in your mind.", example: "Imagine living on another planet." },
  { word: "patient", meaning: "صبور", category: "Personality", level: 2, hint: "Able to wait calmly.", example: "A patient student keeps trying." },
  { word: "solution", meaning: "راه حل", category: "Thinking", level: 2, hint: "An answer to a problem.", example: "We found a simple solution." },
  { word: "culture", meaning: "فرهنگ", category: "Society", level: 2, hint: "The ideas, customs, and art of a group.", example: "Every country has a rich culture." },
  { word: "opportunity", meaning: "فرصت", category: "Growth", level: 3, hint: "A good chance to do something.", example: "Education gives us an opportunity to grow." },
  { word: "responsibility", meaning: "مسئولیت", category: "Society", level: 3, hint: "Something that is your duty to do.", example: "Taking care of the library is our responsibility." },
  { word: "achievement", meaning: "دستاورد", category: "Growth", level: 3, hint: "Something successful that you accomplish.", example: "Finishing the project was a great achievement." },
  { word: "communication", meaning: "ارتباطات", category: "Society", level: 3, hint: "The process of sharing ideas or information.", example: "Good communication helps a team work well." },
  { word: "confident", meaning: "با اعتماد به نفس", category: "Personality", level: 3, hint: "Feeling sure about your abilities.", example: "She feels confident before the presentation." },
  { word: "creative", meaning: "خلاق", category: "Personality", level: 3, hint: "Able to make new ideas or things.", example: "The creative student designed a useful machine." },
  { word: "tradition", meaning: "سنت", category: "Society", level: 3, hint: "A custom passed from older people to younger people.", example: "Sharing food is an important tradition." },
  { word: "knowledge", meaning: "دانش", category: "Growth", level: 3, hint: "Information and understanding gained by learning.", example: "Reading increases our knowledge." },
];

const LEVELS = [
  { value: 1, label: "آسان", english: "Starter", description: "کلمات روزمره و ساده" },
  { value: 2, label: "متوسط", english: "Builder", description: "کلمات کاربردی و مفهومی" },
  { value: 3, label: "پیشرفته", english: "Explorer", description: "کلمات مهم برای رشد زبان" },
];

const normalizeAnswer = (value) =>
  String(value)
    .trim()
    .toLowerCase()
    .replace(/[.!?,']/g, "")
    .replace(/\s+/g, " ");

const chooseWord = (level, previousWord = "") => {
  const words = WORD_BANK.filter(
    (item) => item.level === level && item.word !== previousWord,
  );
  return words[Math.floor(Math.random() * words.length)] ?? WORD_BANK[0];
};

function WordGame({ open, onClose }) {
  const [level, setLevel] = useState(null);
  const [question, setQuestion] = useState(null);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [questionNumber, setQuestionNumber] = useState(0);
  const [hintVisible, setHintVisible] = useState(false);
  const [savedBest] = useState(() => {
    const stored = window.localStorage.getItem("etihad-vocabulary-best");
    return stored ? Number(stored) : 0;
  });

  const best = Math.max(savedBest, score);
  const currentLevel = useMemo(
    () => LEVELS.find((item) => item.value === level),
    [level],
  );

  const chooseLevel = (selectedLevel) => {
    setLevel(selectedLevel);
    setQuestion(chooseWord(selectedLevel));
    setQuestionNumber(1);
    setAnswer("");
    setFeedback(null);
    setScore(0);
    setStreak(0);
    setHintVisible(false);
  };

  const changeLevel = () => {
    setLevel(null);
    setQuestion(null);
    setQuestionNumber(0);
    setAnswer("");
    setFeedback(null);
    setScore(0);
    setStreak(0);
    setHintVisible(false);
  };

  const nextQuestion = () => {
    setQuestion(chooseWord(level, question?.word));
    setQuestionNumber((current) => current + 1);
    setAnswer("");
    setFeedback(null);
    setHintVisible(false);
  };

  const submitAnswer = useCallback(() => {
    if (!question || feedback || answer.trim() === "") return;

    const isCorrect = normalizeAnswer(answer) === normalizeAnswer(question.word);
    if (isCorrect) {
      setScore((current) => current + 10);
      setStreak((current) => current + 1);
      setFeedback({ correct: true, message: "آفرین! املای کلمه درست است." });
    } else {
      setStreak(0);
      setFeedback({
        correct: false,
        message: "پاسخ درست:",
        answer: question.word,
      });
    }
  }, [answer, feedback, question]);

  const handleAnswerKeyDown = (event) => {
    if (event.key === "Enter") {
      if (feedback) nextQuestion();
      else submitAnswer();
    }
  };

  const speakWord = () => {
    if (!question || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(question.word);
    utterance.lang = "en-US";
    utterance.rate = 0.82;
    window.speechSynthesis.speak(utterance);
  };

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
      window.speechSynthesis?.cancel();
    };
  }, [onClose, open]);

  useEffect(() => {
    if (score > savedBest) {
      window.localStorage.setItem("etihad-vocabulary-best", String(score));
    }
  }, [savedBest, score]);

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
        aria-labelledby="word-game-title"
        className="my-3 flex w-full max-w-2xl flex-col rounded-[28px] border border-white/10 bg-[#102b43] p-4 text-white shadow-2xl sm:my-6 sm:p-6"
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="mb-1 flex items-center gap-2 text-sm font-semibold tracking-[0.12em] text-[#ff9a67]">
              <BookOpen className="h-4 w-4" />
              چالش آموزشی
            </p>
            <h2 id="word-game-title" className="text-2xl font-black sm:text-3xl">
              کاوش لغت
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              معنی را بخوانید، کلمه انگلیسی را بنویسید و گنجینه لغات تان را بسازید.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن بازی کاوش لغت"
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

        {level === null ? (
          <div className="rounded-[24px] border border-white/10 bg-white/[0.07] p-5 sm:p-7">
            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#ff762c] to-[#ff4e1f] shadow-lg shadow-orange-500/20">
                <Sparkles className="h-7 w-7" />
              </div>
              <div>
                <h3 className="text-xl font-black">سطح خود را انتخاب کنید</h3>
                <p className="mt-1 text-sm leading-6 text-slate-300">
                  هر سطح کلمات تازه‌ای برای یادگیری و تمرین دارد.
                </p>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {LEVELS.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => chooseLevel(item.value)}
                  className="group flex min-h-36 flex-col items-start justify-between rounded-2xl border border-white/10 bg-[#071a2c] p-4 text-right transition hover:-translate-y-1 hover:border-[#ff762c] hover:bg-[#ff762c] active:scale-95"
                >
                  <span className="text-xs font-bold text-[#ff9a67] group-hover:text-white">
                    {item.english}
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
            <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-2xl bg-white/[0.08] px-4 py-3 text-center">
                <div className="text-xs font-semibold text-slate-300">امتیاز</div>
                <div className="text-2xl font-black text-[#b8f45f]">{score}</div>
              </div>
              <div className="rounded-2xl bg-white/[0.08] px-4 py-3 text-center">
                <div className="text-xs font-semibold text-slate-300">بهترین</div>
                <div className="text-2xl font-black text-[#ff9a67]">{best}</div>
              </div>
              <div className="rounded-2xl bg-white/[0.08] px-4 py-3 text-center">
                <div className="text-xs font-semibold text-slate-300">سطح</div>
                <div className="text-xl font-black text-white">{currentLevel?.label}</div>
              </div>
              <div className="rounded-2xl bg-white/[0.08] px-4 py-3 text-center">
                <div className="text-xs font-semibold text-slate-300">پشت‌سرهم</div>
                <div className="text-2xl font-black text-[#b8f45f]">{streak}</div>
              </div>
            </div>

            <div className="rounded-[24px] border border-white/10 bg-white/[0.07] p-5 sm:p-7">
              <div className="mb-5 flex items-center justify-between gap-3 text-sm text-slate-300">
                <span className="flex items-center gap-2">
                  <Trophy className="h-4 w-4 text-[#ff9a67]" />
                  سوال <bdi dir="ltr">{questionNumber}</bdi>
                </span>
                <button
                  type="button"
                  onClick={changeLevel}
                  className="text-xs font-bold text-[#ff9a67] transition hover:text-white"
                >
                  تغییر سطح
                </button>
              </div>

              <div className="rounded-2xl border border-[#244963] bg-[#071a2c] px-4 py-7 text-center">
                <div className="mb-3 flex items-center justify-center gap-2">
                  <span className="rounded-full bg-[#ff762c]/15 px-3 py-1 text-[11px] font-bold text-[#ffb69c]">
                    {question.category}
                  </span>
                  <button
                    type="button"
                    onClick={speakWord}
                    aria-label="شنیدن تلفظ کلمه"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-slate-300 transition hover:bg-white/20 hover:text-white"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="text-xs font-semibold text-slate-400">معنی کلمه</p>
                <p className="mt-2 text-3xl font-black text-white sm:text-4xl">
                  {question.meaning}
                </p>
              </div>

              {!hintVisible ? (
                <button
                  type="button"
                  onClick={() => setHintVisible(true)}
                  className="mx-auto mt-4 flex items-center gap-2 text-xs font-bold text-[#ffb69c] transition hover:text-white"
                >
                  <Lightbulb className="h-4 w-4" />
                  نمایش راهنما
                </button>
              ) : (
                <div className="mt-4 flex items-start gap-2 rounded-2xl border border-[#ffb69c]/20 bg-[#ffb69c]/10 px-4 py-3 text-sm leading-6 text-[#ffd4c5]">
                  <Lightbulb className="mt-1 h-4 w-4 shrink-0" />
                  <span dir="ltr" className="text-left">{question.hint}</span>
                </div>
              )}

              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <input
                  type="text"
                  dir="ltr"
                  value={answer}
                  onChange={(event) => setAnswer(event.target.value)}
                  onKeyDown={handleAnswerKeyDown}
                  placeholder="Type the English word"
                  aria-label="کلمه انگلیسی"
                  disabled={Boolean(feedback)}
                  autoFocus
                  className="min-h-14 flex-1 rounded-2xl border border-white/10 bg-white px-5 text-center text-lg font-black text-[#102b43] outline-none transition placeholder:text-sm placeholder:font-normal placeholder:text-slate-400 focus:border-[#ff762c] focus:ring-4 focus:ring-orange-500/20 disabled:bg-slate-200"
                />
                {!feedback ? (
                  <button
                    type="button"
                    onClick={submitAnswer}
                    disabled={answer.trim() === ""}
                    className="min-h-14 rounded-2xl bg-gradient-to-r from-[#ff762c] to-[#ff4e1f] px-7 text-base font-black text-white transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    بررسی کلمه
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={nextQuestion}
                    className="flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#ff762c] to-[#ff4e1f] px-7 text-base font-black text-white transition hover:-translate-y-0.5"
                  >
                    سوال بعدی
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                )}
              </div>

              {feedback && (
                <div
                  className={`mt-4 flex items-start gap-3 rounded-2xl border px-4 py-3 text-sm leading-6 ${
                    feedback.correct
                      ? "border-[#b8f45f]/30 bg-[#b8f45f]/10 text-[#d8ff9b]"
                      : "border-[#ff6b78]/30 bg-[#ff6b78]/10 text-[#ffb6bd]"
                  }`}
                >
                  {feedback.correct ? (
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0" />
                  ) : (
                    <XCircle className="mt-1 h-5 w-5 shrink-0" />
                  )}
                  {feedback.correct ? (
                    <span>{feedback.message}</span>
                  ) : (
                    <span className="flex flex-wrap items-center gap-2">
                      <span>{feedback.message}</span>
                      <bdi dir="ltr" className="font-black">{feedback.answer}</bdi>
                    </span>
                  )}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default WordGame;
