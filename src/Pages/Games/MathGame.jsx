import { useCallback, useEffect, useState } from "react";
import {
  ArrowLeft,
  Calculator,
  CheckCircle2,
  Sparkles,
  Trophy,
  XCircle,
} from "lucide-react";

const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";

const randomInt = (minimum, maximum) =>
  Math.floor(Math.random() * (maximum - minimum + 1)) + minimum;

const normalizeDigits = (value) =>
  String(value)
    .replace(/[۰-۹]/g, (digit) => String(PERSIAN_DIGITS.indexOf(digit)))
    .replace(/٫/g, ".")
    .replace(/٬/g, "")
    .replace(/،/g, ".");

const numberText = (value) => String(value);

function makeQuestion(instruction, expression, answer, hint) {
  return { instruction, expression, answer, hint };
}

function generateQuestion(grade) {
  if (grade === 1) {
    const first = randomInt(1, 10);
    const second = randomInt(1, 10);
    const addition = Math.random() > 0.45;
    const larger = Math.max(first, second);
    const smaller = Math.min(first, second);

    return addition
      ? makeQuestion("حاصل جمع را پیدا کنید.", `${first} + ${second} = ?`, first + second, "عددها را با هم جمع کنید.")
      : makeQuestion("حاصل تفریق را پیدا کنید.", `${larger} - ${smaller} = ?`, larger - smaller, "عدد کوچک‌تر را از عدد بزرگ‌تر کم کنید.");
  }

  if (grade === 2) {
    const type = randomInt(1, 3);
    if (type === 1) {
      const first = randomInt(10, 50);
      const second = randomInt(10, 50);
      return makeQuestion("حاصل جمع را پیدا کنید.", `${first} + ${second} = ?`, first + second, "دهگان و یکان را جداگانه در نظر بگیرید.");
    }
    if (type === 2) {
      const larger = randomInt(40, 100);
      const smaller = randomInt(10, larger - 10);
      return makeQuestion("حاصل تفریق را پیدا کنید.", `${larger} - ${smaller} = ?`, larger - smaller, "عدد دوم را از عدد اول کم کنید.");
    }
    const first = randomInt(2, 5);
    const second = randomInt(2, 5);
    return makeQuestion("حاصل ضرب را پیدا کنید.", `${first} * ${second} = ?`, first * second, "ضرب را می‌توان به صورت جمع تکراری هم حساب کرد.");
  }

  if (grade === 3) {
    const type = randomInt(1, 3);
    if (type === 1) {
      const first = randomInt(3, 12);
      const second = randomInt(3, 12);
      return makeQuestion("حاصل ضرب را پیدا کنید.", `${first} * ${second} = ?`, first * second, "جدول ضرب را به یاد بیاورید.");
    }
    if (type === 2) {
      const divisor = randomInt(2, 10);
      const answer = randomInt(2, 12);
      return makeQuestion("حاصل تقسیم را پیدا کنید.", `${divisor * answer} / ${divisor} = ?`, answer, "ببینید عدد اول چند بار در عدد دوم جا می‌شود.");
    }
    const first = randomInt(10, 30);
    const second = randomInt(2, 10);
    const third = randomInt(1, 9);
    return makeQuestion("عبارت را از چپ به راست حل کنید.", `${first} + ${second} - ${third} = ?`, first + second - third, "عملیات را از چپ به راست انجام دهید.");
  }

  if (grade === 4) {
    const type = randomInt(1, 3);
    if (type === 1) {
      const first = randomInt(12, 30);
      const second = randomInt(2, 12);
      return makeQuestion("حاصل ضرب را پیدا کنید.", `${first} * ${second} = ?`, first * second, "می‌توانید ضرب را به دهگان و یکان تقسیم کنید.");
    }
    if (type === 2) {
      const length = randomInt(5, 20);
      const width = randomInt(4, 15);
      return makeQuestion("مساحت مستطیل را حساب کنید.", `length = ${length}, width = ${width}, area = ?`, length * width, "مساحت مستطیل برابر با طول ضربدر عرض است.");
    }
    const first = randomInt(10, 30);
    const second = randomInt(10, 30);
    let third = randomInt(10, 30);
    while ((first + second + third) % 3 !== 0) third = randomInt(10, 30);
    return makeQuestion("میانگین اعداد را پیدا کنید.", `(${first} + ${second} + ${third}) / 3 = ?`, (first + second + third) / 3, "سه عدد را جمع و حاصل را بر سه تقسیم کنید.");
  }

  if (grade === 5) {
    const type = randomInt(1, 3);
    if (type === 1) {
      const percent = randomInt(1, 5) * 10;
      const total = randomInt(2, 10) * 10;
      return makeQuestion("درصد را حساب کنید.", `${percent}% of ${total} = ?`, (percent * total) / 100, "درصد را به کسر صدتایی تبدیل کنید.");
    }
    if (type === 2) {
      const first = randomInt(10, 80) / 10;
      const second = randomInt(10, 80) / 10;
      return makeQuestion("حاصل جمع اعشاری را پیدا کنید.", `${first} + ${second} = ?`, first + second, "ممیزها را زیر هم قرار دهید.");
    }
    const first = randomInt(10, 30);
    const second = randomInt(10, 30);
    const third = randomInt(10, 30);
    const fourth = randomInt(10, 30);
    return makeQuestion("میانگین چهار عدد را پیدا کنید.", `(${first} + ${second} + ${third} + ${fourth}) / 4 = ?`, (first + second + third + fourth) / 4, "مجموع چهار عدد را بر چهار تقسیم کنید.");
  }

  if (grade === 6) {
    const type = randomInt(1, 3);
    if (type === 1) {
      const coefficient = randomInt(2, 6);
      const answer = randomInt(2, 12);
      const constant = randomInt(2, 15);
      const result = coefficient * answer + constant;
      return makeQuestion("مقدار متغیر را پیدا کنید.", `${coefficient}x + ${constant} = ${result}; x = ?`, answer, "ابتدا عدد ثابت را کم، سپس بر ضریب تقسیم کنید.");
    }
    if (type === 2) {
      const base = randomInt(2, 9);
      const subtract = randomInt(1, 15);
      return makeQuestion("عبارت توان‌دار را حل کنید.", `${base}^2 - ${subtract} = ?`, base ** 2 - subtract, "توان دوم یعنی عدد را در خودش ضرب کنید.");
    }
    const percent = randomInt(2, 8) * 5;
    const total = randomInt(2, 10) * 20;
    return makeQuestion("درصد را حساب کنید.", `${percent}% of ${total} = ?`, (percent * total) / 100, "درصد را به عدد اعشاری تبدیل کنید و در کل ضرب کنید.");
  }

  if (grade === 7) {
    const type = randomInt(1, 3);
    if (type === 1) {
      const first = randomInt(-15, 10);
      const second = randomInt(5, 20);
      return makeQuestion("عبارت اعداد صحیح را حل کنید.", `(${first}) - (${second}) = ?`, first - second, "کم کردن عدد مثبت یعنی حرکت به سمت چپ محور اعداد.");
    }
    if (type === 2) {
      const coefficient = randomInt(2, 8);
      const answer = randomInt(2, 15);
      const constant = randomInt(2, 20);
      const result = coefficient * answer + constant;
      return makeQuestion("مقدار متغیر را پیدا کنید.", `${coefficient}x + ${constant} = ${result}; x = ?`, answer, "عدد ثابت را به طرف دیگر ببرید و سپس بر ضریب تقسیم کنید.");
    }
    const first = randomInt(2, 10);
    const second = randomInt(2, 8);
    const third = randomInt(1, 15);
    return makeQuestion("با رعایت ترتیب عملیات حل کنید.", `${first} + ${second} * ${third} = ?`, first + second * third, "اول ضرب و سپس جمع را انجام دهید.");
  }

  if (grade === 8) {
    const type = randomInt(1, 3);
    if (type === 1) {
      const coefficient = randomInt(2, 7);
      const offset = randomInt(1, 8);
      const answer = randomInt(2, 12);
      return makeQuestion("مقدار متغیر را پیدا کنید.", `${coefficient}(x + ${offset}) = ${coefficient * (answer + offset)}; x = ?`, answer, "هر دو طرف را بر ضریب تقسیم کنید، سپس پرانتز را حل کنید.");
    }
    if (type === 2) {
      const base = randomInt(2, 6);
      const exponent = randomInt(2, 3);
      const constant = randomInt(2, 12);
      return makeQuestion("عبارت توان‌دار را حل کنید.", `${base}^${exponent} + ${constant} = ?`, base ** exponent + constant, "توان را حساب کنید و سپس عدد باقی‌مانده را اضافه کنید.");
    }
    const original = randomInt(4, 12) * 10;
    const increase = randomInt(1, 4) * 10;
    return makeQuestion("مقدار جدید را بعد از افزایش پیدا کنید.", `${original} + ${increase}% = ?`, original * (1 + increase / 100), "مقدار افزایش را حساب کرده و به مقدار اصلی اضافه کنید.");
  }

  if (grade === 9) {
    const type = randomInt(1, 2);
    if (type === 1) {
      const triples = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17]];
      const [first, second, hypotenuse] = triples[randomInt(0, triples.length - 1)];
      return makeQuestion("وتر مثلث را پیدا کنید.", `a = ${first}, b = ${second}, c = ?`, hypotenuse, "از قضیه فیثاغورس استفاده کنید.");
    }
    const firstRoot = randomInt(2, 8);
    const secondRoot = randomInt(1, firstRoot - 1);
    return makeQuestion("کوچک‌ترین ریشه معادله را پیدا کنید.", `x^2 - ${firstRoot + secondRoot}x + ${firstRoot * secondRoot} = 0; x = ?`, secondRoot, "معادله را به دو عامل خطی تبدیل کنید.");
  }

  if (grade === 10) {
    const firstTerm = randomInt(2, 12);
    const difference = randomInt(2, 8);
    const position = randomInt(5, 12);
    return makeQuestion("جمله مورد نظر دنباله را پیدا کنید.", `a1 = ${firstTerm}, d = ${difference}, n = ${position}; an = ?`, firstTerm + (position - 1) * difference, "از فرمول جمله شماره مورد نظر استفاده کنید.");
  }

  if (grade === 11) {
    const coefficient = randomInt(2, 8);
    const exponent = randomInt(2, 4);
    return makeQuestion("مقدار مشتق را در نقطه مورد نظر پیدا کنید.", `f(x) = ${coefficient}x^${exponent}; f'(1) = ?`, coefficient * exponent, "توان را کم کرده و ضریب را در توان ضرب کنید.");
  }

  const coefficient = randomInt(2, 8);
  const exponent = randomInt(2, 4);
  const constant = randomInt(1, 12);
  return makeQuestion("مقدار مشتق را در نقطه مورد نظر پیدا کنید.", `f(x) = ${coefficient}x^${exponent} + ${constant}; f'(1) = ?`, coefficient * exponent, "مشتق عدد ثابت صفر است.");
}

function MathGame({ open, onClose }) {
  const [grade, setGrade] = useState(null);
  const [question, setQuestion] = useState(null);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [questionNumber, setQuestionNumber] = useState(0);
  const [savedBest] = useState(() => {
    const stored = window.localStorage.getItem("etihad-math-best");
    return stored ? Number(stored) : 0;
  });

  const best = Math.max(savedBest, score);

  const chooseGrade = (selectedGrade) => {
    setGrade(selectedGrade);
    setQuestion(generateQuestion(selectedGrade));
    setQuestionNumber(1);
    setAnswer("");
    setFeedback(null);
    setScore(0);
    setStreak(0);
  };

  const changeGrade = () => {
    setGrade(null);
    setQuestion(null);
    setQuestionNumber(0);
    setAnswer("");
    setFeedback(null);
    setScore(0);
    setStreak(0);
  };

  const nextQuestion = () => {
    setQuestion(generateQuestion(grade));
    setQuestionNumber((current) => current + 1);
    setAnswer("");
    setFeedback(null);
  };

  const submitAnswer = useCallback(() => {
    if (!question || feedback || answer.trim() === "") return;

    const numericAnswer = Number(normalizeDigits(answer.trim()));
    const isCorrect =
      Number.isFinite(numericAnswer) &&
      Math.abs(numericAnswer - question.answer) < 0.0001;

    if (isCorrect) {
      const nextScore = score + 10;
      setScore(nextScore);
      setStreak((current) => current + 1);
      setFeedback({
        correct: true,
        message: "آفرین! پاسخ شما درست است.",
      });
    } else {
      setStreak(0);
      setFeedback({
        correct: false,
        message: "پاسخ درست:",
        answer: question.answer,
      });
    }
  }, [answer, feedback, question, score]);

  const handleAnswerKeyDown = (event) => {
    if (event.key === "Enter") {
      if (feedback) {
        nextQuestion();
      } else {
        submitAnswer();
      }
    }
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
    };
  }, [onClose, open]);

  useEffect(() => {
    if (score > savedBest) {
      window.localStorage.setItem("etihad-math-best", String(score));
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
        aria-labelledby="math-game-title"
        className="my-3 flex w-full max-w-2xl flex-col rounded-[28px] border border-white/10 bg-[#102b43] p-4 text-white shadow-2xl sm:my-6 sm:p-6"
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="mb-1 flex items-center gap-2 text-sm font-semibold tracking-[0.12em] text-[#ff9a67]">
              <Calculator className="h-4 w-4" />
              چالش آموزشی
            </p>
            <h2 id="math-game-title" className="text-2xl font-black sm:text-3xl">
              چالش ریاضی
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              سطح خود را انتخاب کنید و قدم‌به‌قدم پیشرفت کنید.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن چالش ریاضی"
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

        {grade === null ? (
          <div className="rounded-[24px] border border-white/10 bg-white/[0.07] p-5 sm:p-7">
            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#ff762c] to-[#ff4e1f] shadow-lg shadow-orange-500/20">
                <Sparkles className="h-7 w-7" />
              </div>
              <div>
                <h3 className="text-xl font-black">صنف خود را انتخاب کنید</h3>
                <p className="mt-1 text-sm leading-6 text-slate-300">
                  سوال‌ها بر اساس سطح انتخابی شما ساخته می‌شوند.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
              {Array.from({ length: 12 }, (_, index) => index + 1).map(
                (level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => chooseGrade(level)}
                    className="flex min-h-16 flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#071a2c] text-sm font-bold text-slate-200 transition hover:-translate-y-1 hover:border-[#ff762c] hover:bg-[#ff762c] hover:text-white active:scale-95"
                  >
                    <span className="text-xl font-black">{numberText(level)}</span>
                    <span className="mt-1 text-[10px] text-slate-400">صنف</span>
                  </button>
                ),
              )}
            </div>
          </div>
        ) : (
          <>
            <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-2xl bg-white/[0.08] px-4 py-3 text-center">
                <div className="text-xs font-semibold text-slate-300">امتیاز</div>
                <div className="text-2xl font-black text-[#b8f45f]">{numberText(score)}</div>
              </div>
              <div className="rounded-2xl bg-white/[0.08] px-4 py-3 text-center">
                <div className="text-xs font-semibold text-slate-300">بهترین</div>
                <div className="text-2xl font-black text-[#ff9a67]">{numberText(best)}</div>
              </div>
              <div className="rounded-2xl bg-white/[0.08] px-4 py-3 text-center">
                <div className="text-xs font-semibold text-slate-300">صنف</div>
                <div className="text-2xl font-black text-white">{numberText(grade)}</div>
              </div>
              <div className="rounded-2xl bg-white/[0.08] px-4 py-3 text-center">
                <div className="text-xs font-semibold text-slate-300">پشت‌سرهم</div>
                <div className="text-2xl font-black text-[#b8f45f]">{numberText(streak)}</div>
              </div>
            </div>

            <div className="rounded-[24px] border border-white/10 bg-white/[0.07] p-5 sm:p-7">
              <div className="mb-5 flex items-center justify-between gap-3 text-sm text-slate-300">
                <span className="flex items-center gap-2">
                  <Trophy className="h-4 w-4 text-[#ff9a67]" />
                  <span>سوال</span>
                  <bdi dir="ltr">{numberText(questionNumber)}</bdi>
                </span>
                <button
                  type="button"
                  onClick={changeGrade}
                  className="text-xs font-bold text-[#ff9a67] transition hover:text-white"
                >
                  تغییر صنف
                </button>
              </div>

              <div className="min-h-32 rounded-2xl border border-[#244963] bg-[#071a2c] px-4 py-8 text-center">
                <p className="text-base font-bold leading-8 text-slate-300 sm:text-lg">
                  {question.instruction}
                </p>
                <p dir="ltr" className="mt-4 font-mono text-xl font-black leading-9 tracking-wide text-white sm:text-2xl">
                  {question.expression}
                </p>
                <p className="mt-3 text-xs text-slate-400">راهنما: {question.hint}</p>
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <input
                  type="text"
                  inputMode="decimal"
                  dir="ltr"
                  value={answer}
                  onChange={(event) => setAnswer(event.target.value)}
                  onKeyDown={handleAnswerKeyDown}
                  placeholder="پاسخ شما"
                  aria-label="پاسخ شما"
                  disabled={Boolean(feedback)}
                  autoFocus
                  className="min-h-14 flex-1 rounded-2xl border border-white/10 bg-white px-5 text-center text-xl font-black text-[#102b43] outline-none transition placeholder:text-slate-400 focus:border-[#ff762c] focus:ring-4 focus:ring-orange-500/20 disabled:bg-slate-200"
                />
                {!feedback ? (
                  <button
                    type="button"
                    onClick={submitAnswer}
                    disabled={answer.trim() === ""}
                    className="min-h-14 rounded-2xl bg-gradient-to-r from-[#ff762c] to-[#ff4e1f] px-7 text-base font-black text-white transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    بررسی پاسخ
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
                    <span className="flex items-center gap-2">
                      <span>{feedback.message}</span>
                      <bdi dir="ltr">{numberText(feedback.answer)}</bdi>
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

export default MathGame;
