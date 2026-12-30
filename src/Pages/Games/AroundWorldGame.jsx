import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  CloudSun,
  Globe2,
  Landmark,
  Map,
  MapPinned,
  Pickaxe,
  Plane,
  RotateCcw,
  Sparkles,
  Trophy,
  Users,
  Wheat,
  XCircle,
} from "lucide-react";

const TASKS = [
  { id: "landmark", label: "مکان‌های مشهور", icon: Landmark },
  { id: "population", label: "جمعیت", icon: Users },
  { id: "climate", label: "آب‌وهوا", icon: CloudSun },
  { id: "resources", label: "منابع و محصولات", icon: Wheat },
  { id: "location", label: "کشور و قاره", icon: MapPinned },
];

const COUNTRIES = ["افغانستان", "ایران", "ترکیه", "پاکستان"];
const CONTINENTS = ["آسیا", "اروپا", "آفریقا", "آمریکای شمالی"];

const CITIES = [
  {
    id: "kabul", city: "کابل", country: "افغانستان", flag: "🇦🇫", emoji: "🏛️", color: "#e66c4c",
    landmark: { name: "قصر دارالامان", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Darul%20Aman%20Palace.jpg", options: ["قصر دارالامان", "برج آزادی", "مسجد نصیرالملک"] },
    population: { answer: "4-6", options: [{ id: "0-1", label: "کمتر از ۱ میلیون" }, { id: "1-3", label: "۱ تا ۳ میلیون" }, { id: "4-6", label: "۴ تا ۶ میلیون" }] },
    climate: [
      { season: "بهار", icon: "🌱", answer: "ملایم و گاهی بارانی", options: ["ملایم و گاهی بارانی", "خیلی گرم و شرجی", "یخبندان و برفی"] },
      { season: "تابستان", icon: "☀️", answer: "گرم و خشک", options: ["سرد و برفی", "گرم و خشک", "بارانی و خنک"] },
      { season: "خزان", icon: "🍂", answer: "خنک و صاف", options: ["خنک و صاف", "گرم و شرجی", "باران‌های موسمی"] },
      { season: "زمستان", icon: "❄️", answer: "سرد و برفی", options: ["گرم و خشک", "سرد و برفی", "معتدل و شرجی"] },
    ],
    resources: [{ id: "wheat", label: "گندم", emoji: "🌾", correct: true }, { id: "fruit", label: "انگور و میوه‌های باغی", emoji: "🍇", correct: true }, { id: "stone", label: "سنگ و معادن", emoji: "🪨", correct: true }, { id: "cocoa", label: "کاکائو", emoji: "🍫", correct: false }, { id: "coconut", label: "نارگیل", emoji: "🥥", correct: false }, { id: "rubber", label: "کائوچوی استوایی", emoji: "🌴", correct: false }],
    fact: "کابل در یک دره میان کوه‌ها قرار دارد و پایتخت افغانستان است.",
  },
  {
    id: "herat", city: "هرات", country: "افغانستان", flag: "🇦🇫", emoji: "🕌", color: "#d69a4b",
    landmark: { name: "قلعه اختیارالدین", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Herat%20Citadel.jpg", options: ["قلعه اختیارالدین", "ایاصوفیه", "آنیت‌کابیر"] },
    population: { answer: "0-1", options: [{ id: "0-1", label: "کمتر از ۱ میلیون" }, { id: "2-4", label: "۲ تا ۴ میلیون" }, { id: "9-12", label: "بیشتر از ۱۰ میلیون" }] },
    climate: [
      { season: "بهار", icon: "🌱", answer: "معتدل و دلپذیر", options: ["معتدل و دلپذیر", "یخبندان", "خیلی شرجی"] },
      { season: "تابستان", icon: "☀️", answer: "گرم و خشک", options: ["گرم و خشک", "سرد و بارانی", "برفی و یخبندان"] },
      { season: "خزان", icon: "🍂", answer: "خنک و کم‌باران", options: ["شرجی و گرم", "خنک و کم‌باران", "بارانی و طوفانی"] },
      { season: "زمستان", icon: "❄️", answer: "سرد و گاهی برفی", options: ["سرد و گاهی برفی", "خیلی گرم", "گرم و شرجی"] },
    ],
    resources: [{ id: "saffron", label: "زعفران", emoji: "🌺", correct: true }, { id: "wheat", label: "گندم و غلات", emoji: "🌾", correct: true }, { id: "marble", label: "سنگ مرمر و معدن", emoji: "⛰️", correct: true }, { id: "pineapple", label: "آناناس", emoji: "🍍", correct: false }, { id: "rubber", label: "کائوچوی استوایی", emoji: "🌴", correct: false }, { id: "rice", label: "برنج مناطق گرمسیری", emoji: "🍚", correct: false }],
    fact: "هرات یکی از شهرهای تاریخی افغانستان و مرکز مهم هنر، شعر و معماری است.",
  },
  {
    id: "kandahar", city: "قندهار", country: "افغانستان", flag: "🇦🇫", emoji: "🍎", color: "#c55b45",
    landmark: { name: "زیارتگاه خرقه شریف", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Kandahar%20city.jpg", options: ["زیارتگاه خرقه شریف", "برج میلاد", "مسجد آبی"] },
    population: { answer: "0-1", options: [{ id: "0-1", label: "کمتر از ۱ میلیون" }, { id: "3-6", label: "۳ تا ۶ میلیون" }, { id: "9-12", label: "بیشتر از ۱۰ میلیون" }] },
    climate: [
      { season: "بهار", icon: "🌱", answer: "معتدل و آفتابی", options: ["معتدل و آفتابی", "برفی و بسیار سرد", "شرجی و موسمی"] },
      { season: "تابستان", icon: "☀️", answer: "بسیار گرم و خشک", options: ["سرد و برفی", "بارانی و خنک", "بسیار گرم و خشک"] },
      { season: "خزان", icon: "🍂", answer: "خنک و خشک", options: ["خنک و خشک", "خیلی شرجی", "برفی و یخبندان"] },
      { season: "زمستان", icon: "❄️", answer: "سرد و کم‌باران", options: ["سرد و کم‌باران", "گرم و مرطوب", "خیلی گرم و خشک"] },
    ],
    resources: [{ id: "pomegranate", label: "انار", emoji: "🍎", correct: true }, { id: "grapes", label: "انگور و کشمش", emoji: "🍇", correct: true }, { id: "wheat", label: "گندم", emoji: "🌾", correct: true }, { id: "cocoa", label: "کاکائو", emoji: "🍫", correct: false }, { id: "coffee", label: "قهوه", emoji: "☕", correct: false }, { id: "banana", label: "موز استوایی", emoji: "🍌", correct: false }],
    fact: "قندهار به باغ‌های میوه و انارهای مشهورش شناخته می‌شود.",
  },
  {
    id: "tehran", city: "تهران", country: "ایران", flag: "🇮🇷", emoji: "🗼", color: "#4b8f8c",
    landmark: { name: "برج آزادی", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Azadi%20Tower.jpg", options: ["برج آزادی", "قلعه اختیارالدین", "قصر دارالامان"] },
    population: { answer: "9-12", options: [{ id: "1-3", label: "۱ تا ۳ میلیون" }, { id: "4-8", label: "۴ تا ۸ میلیون" }, { id: "9-12", label: "۹ تا ۱۲ میلیون" }] },
    climate: [
      { season: "بهار", icon: "🌱", answer: "معتدل و گاهی بارانی", options: ["معتدل و گاهی بارانی", "خیلی سرد و برفی", "شرجی و موسمی"] },
      { season: "تابستان", icon: "☀️", answer: "گرم و خشک", options: ["گرم و خشک", "سرد و یخبندان", "بارانی و شرجی"] },
      { season: "خزان", icon: "🍂", answer: "خنک و رنگارنگ", options: ["خیلی گرم و شرجی", "خنک و رنگارنگ", "برفی و یخبندان"] },
      { season: "زمستان", icon: "❄️", answer: "سرد در شمال شهر", options: ["گرم و آفتابی", "سرد در شمال شهر", "شرجی و گرم"] },
    ],
    resources: [{ id: "oil", label: "نفت و گاز ایران", emoji: "🛢️", correct: true }, { id: "wheat", label: "غلات و محصولات کشاورزی", emoji: "🌾", correct: true }, { id: "fruit", label: "میوه‌های باغی", emoji: "🍑", correct: true }, { id: "cocoa", label: "کاکائو", emoji: "🍫", correct: false }, { id: "coconut", label: "نارگیل", emoji: "🥥", correct: false }, { id: "rubber", label: "کائوچوی استوایی", emoji: "🌴", correct: false }],
    fact: "تهران پایتخت ایران است و در دامنه‌های رشته‌کوه البرز قرار دارد.",
  },
  {
    id: "shiraz", city: "شیراز", country: "ایران", flag: "🇮🇷", emoji: "🌹", color: "#a95a8f",
    landmark: { name: "مسجد نصیرالملک", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Nasir%20al-Mulk%20Mosque.jpg", options: ["مسجد نصیرالملک", "برج آنکارا", "ایاصوفیه"] },
    population: { answer: "1-3", options: [{ id: "0-1", label: "کمتر از ۵۰۰ هزار" }, { id: "1-3", label: "۱ تا ۳ میلیون" }, { id: "8-12", label: "۸ تا ۱۲ میلیون" }] },
    climate: [
      { season: "بهار", icon: "🌱", answer: "دلپذیر و گل‌باران", options: ["دلپذیر و گل‌باران", "بسیار سرد و برفی", "شرجی و طوفانی"] },
      { season: "تابستان", icon: "☀️", answer: "گرم و کم‌باران", options: ["گرم و کم‌باران", "سرد و یخبندان", "بارانی و شرجی"] },
      { season: "خزان", icon: "🍂", answer: "ملایم و خنک", options: ["ملایم و خنک", "خیلی گرم و شرجی", "برفی و یخبندان"] },
      { season: "زمستان", icon: "❄️", answer: "خنک و گاهی بارانی", options: ["گرم و خشک", "خنک و گاهی بارانی", "خیلی شرجی"] },
    ],
    resources: [{ id: "grapes", label: "انگور و باغ‌های میوه", emoji: "🍇", correct: true }, { id: "wheat", label: "گندم", emoji: "🌾", correct: true }, { id: "stone", label: "سنگ و مواد معدنی", emoji: "🪨", correct: true }, { id: "cocoa", label: "کاکائو", emoji: "🍫", correct: false }, { id: "rubber", label: "کائوچوی استوایی", emoji: "🌴", correct: false }, { id: "pineapple", label: "آناناس", emoji: "🍍", correct: false }],
    fact: "شیراز به شعر، باغ‌ها، عطر بهارنارنج و بناهای تاریخی‌اش معروف است.",
  },
  {
    id: "ankara", city: "آنکارا", country: "ترکیه", flag: "🇹🇷", emoji: "🏰", color: "#4b78c2",
    landmark: { name: "آنیت‌کابیر", image: "https://commons.wikimedia.org/wiki/Special:FilePath/An%C4%B1tkabir.jpg", options: ["آنیت‌کابیر", "برج آزادی", "تخت جمشید"] },
    population: { answer: "5-7", options: [{ id: "0-1", label: "کمتر از ۱ میلیون" }, { id: "2-4", label: "۲ تا ۴ میلیون" }, { id: "5-7", label: "۵ تا ۷ میلیون" }] },
    climate: [
      { season: "بهار", icon: "🌱", answer: "ملایم و بارانی", options: ["ملایم و بارانی", "خیلی گرم و شرجی", "یخبندان و برفی"] },
      { season: "تابستان", icon: "☀️", answer: "گرم و خشک", options: ["گرم و خشک", "سرد و بسیار بارانی", "شرجی و موسمی"] },
      { season: "خزان", icon: "🍂", answer: "خنک و بادخیز", options: ["شرجی و گرم", "خنک و بادخیز", "خیلی برفی"] },
      { season: "زمستان", icon: "❄️", answer: "سرد و برفی", options: ["سرد و برفی", "گرم و خشک", "شرجی و بارانی"] },
    ],
    resources: [{ id: "wheat", label: "گندم و جو", emoji: "🌾", correct: true }, { id: "mohair", label: "پشم و موهر", emoji: "🐐", correct: true }, { id: "salt", label: "نمک و مواد معدنی", emoji: "🧂", correct: true }, { id: "cocoa", label: "کاکائو", emoji: "🍫", correct: false }, { id: "coconut", label: "نارگیل", emoji: "🥥", correct: false }, { id: "coffee", label: "قهوه استوایی", emoji: "☕", correct: false }],
    fact: "آنکارا پایتخت ترکیه است و در بخش مرکزی این کشور قرار دارد.",
  },
  {
    id: "istanbul", city: "استانبول", country: "ترکیه", flag: "🇹🇷", emoji: "🌉", color: "#7a65b5",
    landmark: { name: "ایاصوفیه", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hagia%20Sophia%20Istanbul%20Turkey.jpg", options: ["ایاصوفیه", "قصر دارالامان", "مسجد نصیرالملک"] },
    population: { answer: "11-16", options: [{ id: "1-3", label: "۱ تا ۳ میلیون" }, { id: "5-10", label: "۵ تا ۱۰ میلیون" }, { id: "11-16", label: "۱۱ تا ۱۶ میلیون" }] },
    climate: [
      { season: "بهار", icon: "🌱", answer: "ملایم و بارانی", options: ["ملایم و بارانی", "بسیار خشک و داغ", "یخبندان"] },
      { season: "تابستان", icon: "☀️", answer: "گرم و نسبتاً مرطوب", options: ["سرد و برفی", "گرم و نسبتاً مرطوب", "خیلی خشک و یخبندان"] },
      { season: "خزان", icon: "🍂", answer: "خنک و بارانی", options: ["خنک و بارانی", "خیلی گرم و خشک", "برفی و یخبندان"] },
      { season: "زمستان", icon: "❄️", answer: "خنک و بارانی", options: ["گرم و شرجی", "خنک و بارانی", "بسیار داغ و خشک"] },
    ],
    resources: [{ id: "fish", label: "ماهی و منابع دریایی", emoji: "🐟", correct: true }, { id: "vegetables", label: "سبزیجات و محصولات باغی", emoji: "🥬", correct: true }, { id: "forest", label: "چوب و منابع جنگلی منطقه", emoji: "🌲", correct: true }, { id: "cocoa", label: "کاکائو", emoji: "🍫", correct: false }, { id: "desert", label: "کشاورزی کاملاً کویری", emoji: "🏜️", correct: false }, { id: "banana", label: "موز استوایی", emoji: "🍌", correct: false }],
    fact: "استانبول در دو قاره قرار گرفته و تنگه بسفر آن را به دو بخش تقسیم می‌کند.",
  },
];

const shuffle = (items) => [...items].sort(() => Math.random() - 0.5);

const localLandmark = (cityId, filename) => ({
  name: filename.replace(/\.[^/.]+$/, "").replace(/-/g, " "),
  image: encodeURI(`/games/geophraphy game/${cityId}/${filename}`),
});

const LOCAL_LANDMARK_FILES = {
  kabul: [
    "طاق-ظفر-پغمان.jpg",
    "قصر-دارالامان.jpg",
    "کارته-سخی.jpg",
    "مسجد-شاه-دو-شمشیره.jpg",
  ],
  herat: [
    "آرامگاه-گوهرشاد-بیگم.webp",
    "ارگ-اختیارالدین.jpg",
    "پل-مالان.webp",
    "مسجد-جامع-هرات.jpg",
  ],
  kandahar: [
    "آرامگاه-میرویس-هوتکی.png",
    "چهل-زینه-قندهار.webp",
    "خرقه-مبارک.jpg",
  ],
};

const JOURNEY_CITIES = CITIES.map((city) => {
  const files = LOCAL_LANDMARK_FILES[city.id];
  if (!files) return city;

  const landmarks = files.map((filename) => localLandmark(city.id, filename));
  return { ...city, landmarks, landmark: landmarks[0] };
});

const pickRandomLandmark = (city) => {
  const landmarks = city.landmarks ?? [city.landmark];
  return landmarks[Math.floor(Math.random() * landmarks.length)];
};

function LandmarkImage({ city }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return <div className="flex h-full min-h-56 items-center justify-center bg-[radial-gradient(circle_at_25%_25%,rgba(255,255,255,.28),transparent_22%),linear-gradient(135deg,#204663,#0b1e32)]" role="img" aria-label={`تصویر نمادین ${city.landmark.name}`}><span className="text-8xl drop-shadow-2xl" aria-hidden="true">{city.emoji}</span></div>;
  }
  return <img src={city.landmark.image} alt={`تصویر ${city.landmark.name} در ${city.city}`} className="h-full min-h-56 w-full object-cover" onError={() => setFailed(true)} />;
}

function JourneyMap({ cityIndex }) {
  return <div className="relative overflow-hidden rounded-[24px] border border-white/10 bg-[#071a2c] p-4 sm:p-5">
    <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(110,181,210,.14)_1px,transparent_1px),linear-gradient(90deg,rgba(110,181,210,.14)_1px,transparent_1px)] [background-size:24px_24px]" />
<div className="relative mb-4 flex items-center justify-between gap-3"><div className="flex items-center gap-2"><Map className="h-4 w-4 text-[#ff9a67]" /><span className="text-sm font-bold text-slate-200">مسیر سفر دانش‌آموز</span></div><span className="text-xs font-semibold text-slate-400">مرحله {cityIndex + 1} از {JOURNEY_CITIES.length}</span></div>
    <div className="relative grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"><div className="pointer-events-none absolute right-[10%] top-8 hidden h-px w-[80%] bg-gradient-to-l from-[#ff762c] via-[#f9b65b] to-[#2e6078] lg:block" />{JOURNEY_CITIES.map((item, index) => { const active = index === cityIndex; const visited = index < cityIndex; return <div key={item.id} className="relative z-10 flex flex-col items-center gap-2 text-center"><div className={`flex h-12 w-12 items-center justify-center rounded-full border-2 text-xl transition ${active ? "scale-110 border-[#ff9a67] bg-[#ff762c] shadow-lg shadow-orange-500/30" : visited ? "border-[#b8f45f] bg-[#234b42]" : "border-white/15 bg-[#102b43]"}`}>{visited ? "✓" : item.emoji}</div><div><div className={`text-xs font-black ${active ? "text-white" : "text-slate-400"}`}>{item.city}</div><div className="mt-0.5 text-[10px] text-slate-500">{item.country}</div></div></div>; })}</div>
  </div>;
}

function Feedback({ feedback, onAction }) {
  if (!feedback) return null;
  return <div className={`mt-5 flex items-start gap-3 rounded-2xl border px-4 py-3 text-sm leading-7 ${feedback.correct ? "border-[#b8f45f]/30 bg-[#b8f45f]/10 text-[#d8ff9b]" : "border-[#ff6b78]/30 bg-[#ff6b78]/10 text-[#ffb6bd]"}`}>
    {feedback.correct ? <CheckCircle2 className="mt-1 h-5 w-5 shrink-0" /> : <XCircle className="mt-1 h-5 w-5 shrink-0" />}
    <div className="flex-1"><p className="font-bold">{feedback.message}</p>{feedback.answer && <p className="mt-1 text-xs opacity-80">پاسخ: {feedback.answer}</p>}</div>
    <button type="button" onClick={onAction} className="shrink-0 rounded-xl bg-white/10 px-3 py-2 text-xs font-black text-white transition hover:bg-white/20">{feedback.correct ? "ادامه" : "دوباره تلاش کن"}</button>
  </div>;
}

function AroundWorldGame({ open, onClose }) {
  const [status, setStatus] = useState("ready");
  const [cityIndex, setCityIndex] = useState(0);
  const [taskIndex, setTaskIndex] = useState(0);
  const [climateIndex, setClimateIndex] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [score, setScore] = useState(0);
  const [landmarkAnswer, setLandmarkAnswer] = useState("");
  const [populationAnswer, setPopulationAnswer] = useState("");
  const [resourceAnswers, setResourceAnswers] = useState([]);
  const [countryAnswer, setCountryAnswer] = useState("");
  const [continentAnswer, setContinentAnswer] = useState("");
  const [journeyCities, setJourneyCities] = useState(() =>
    JOURNEY_CITIES.map((item) => ({ ...item, landmark: pickRandomLandmark(item) })),
  );
  const [bestScore, setBestScore] = useState(() => Number(window.localStorage.getItem("etihad-around-world-best") || 0));

  const city = journeyCities[cityIndex];
  const task = TASKS[taskIndex];
  const climateQuestion = city.climate[climateIndex];
  const progress = ((cityIndex * TASKS.length + taskIndex) / (JOURNEY_CITIES.length * TASKS.length)) * 100;
  const shuffledLandmarks = useMemo(
    () => shuffle(city.landmarks?.map((item) => item.name) ?? city.landmark.options),
    [city],
  );

  const resetTaskInputs = () => {
    setFeedback(null); setClimateIndex(0); setLandmarkAnswer(""); setPopulationAnswer(""); setResourceAnswers([]); setCountryAnswer(""); setContinentAnswer("");
  };

  const startJourney = () => {
    setJourneyCities(JOURNEY_CITIES.map((item) => ({ ...item, landmark: pickRandomLandmark(item) })));
    setStatus("playing"); setCityIndex(0); setTaskIndex(0); setScore(0); resetTaskInputs();
  };

  const nextCity = () => {
    if (cityIndex === JOURNEY_CITIES.length - 1) {
      const nextBest = Math.max(bestScore, score); setBestScore(nextBest); window.localStorage.setItem("etihad-around-world-best", String(nextBest)); setStatus("complete"); return;
    }
    setCityIndex((current) => current + 1); setTaskIndex(0); resetTaskInputs(); setStatus("playing");
  };

  const submitAnswer = () => {
    if (feedback) return;
    let correct = false; let answer = ""; let message = "یک بار دیگر فکر کن و دوباره امتحان کن.";
    if (task.id === "landmark") { correct = landmarkAnswer === city.landmark.name; answer = city.landmark.name; message = "به تصویر با دقت نگاه کن؛ این مکان را می‌شناسیم!"; }
    if (task.id === "population") { correct = populationAnswer === city.population.answer; answer = city.population.options.find((item) => item.id === city.population.answer)?.label; message = "جمعیت شهرها را با اندازه و نقش آن‌ها مقایسه کن."; }
    if (task.id === "climate") { correct = populationAnswer === climateQuestion.answer; answer = climateQuestion.answer; message = `آب‌وهوای ${climateQuestion.season} را دوباره بررسی کن.`; }
    if (task.id === "resources") { const expected = city.resources.filter((item) => item.correct).map((item) => item.id).sort(); const chosen = [...resourceAnswers].sort(); correct = JSON.stringify(expected) === JSON.stringify(chosen); answer = city.resources.filter((item) => item.correct).map((item) => item.label).join("، "); message = "همه گزینه‌هایی را انتخاب کن که به منابع و محصولات منطقه مربوط‌اند."; }
    if (task.id === "location") { correct = countryAnswer === city.country && continentAnswer === "آسیا"; answer = `${city.country}، آسیا`; message = "به شهر فعلی در مسیر و نقشه دقت کن."; }
    if (correct) { setScore((current) => current + 10); setFeedback({ correct: true, message: "آفرین! این چالش را با موفقیت پشت سر گذاشتی." }); }
    else setFeedback({ correct: false, message, answer });
  };

  const advanceAfterFeedback = () => {
    if (!feedback?.correct) { setFeedback(null); return; }
    if (task.id === "climate" && climateIndex < city.climate.length - 1) { setClimateIndex((current) => current + 1); setPopulationAnswer(""); setFeedback(null); return; }
    if (taskIndex === TASKS.length - 1) { setStatus("cityComplete"); return; }
    setTaskIndex((current) => current + 1); resetTaskInputs();
  };

  const toggleResource = (id) => { if (!feedback) setResourceAnswers((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]); };

  useEffect(() => {
    if (!open) return undefined;
    const handleKeyDown = (event) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", handleKeyDown); document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", handleKeyDown); document.body.style.overflow = ""; };
  }, [onClose, open]);

  if (!open) return null;

  const renderTask = () => {
if (task.id === "landmark") return <div><div className="overflow-hidden rounded-[22px] border border-white/10 bg-[#071a2c]"><div className="relative aspect-[16/8] overflow-hidden"><LandmarkImage key={city.landmark.image} city={city} /><div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071a2c] to-transparent p-4 pt-14"><p className="text-sm font-bold text-white">این مکان مشهور در {city.city} است. نامش چیست؟</p></div></div></div><div className="mt-4 grid gap-3 sm:grid-cols-3">{shuffledLandmarks.map((option) => <button key={option} type="button" disabled={Boolean(feedback)} onClick={() => setLandmarkAnswer(option)} className={`min-h-14 rounded-2xl border px-4 text-sm font-black transition ${landmarkAnswer === option ? "border-[#ff9a67] bg-[#ff762c] text-white" : "border-white/10 bg-[#071a2c] text-slate-200 hover:border-[#ff9a67]/70"}`}>{option}</button>)}</div></div>;

    if (task.id === "population") return <div className="rounded-[22px] border border-white/10 bg-[#071a2c] p-5 sm:p-7"><div className="mx-auto flex h-36 max-w-md items-end justify-center gap-4 rounded-2xl bg-gradient-to-t from-[#123552] to-transparent px-8 pb-4">{[35, 58, 82, 48, 70].map((height, index) => <div key={height + index} className="w-8 rounded-t-lg bg-gradient-to-t from-[#ff762c] to-[#ffd34f] opacity-80" style={{ height: `${height}%` }} />)}</div><div className="mt-5 text-center"><Users className="mx-auto h-7 w-7 text-[#ff9a67]" /><p className="mt-3 text-lg font-black">جمعیت تقریبی {city.city} در کدام بازه است؟</p><p className="mt-1 text-sm text-slate-400">به اندازه شهر و جایگاه آن در کشور فکر کن.</p></div><div className="mt-5 grid gap-3 sm:grid-cols-3">{city.population.options.map((option) => <button key={option.id} type="button" disabled={Boolean(feedback)} onClick={() => setPopulationAnswer(option.id)} className={`min-h-16 rounded-2xl border px-3 text-sm font-black transition ${populationAnswer === option.id ? "border-[#ff9a67] bg-[#ff762c] text-white" : "border-white/10 bg-white/[0.06] text-slate-200 hover:border-[#ff9a67]/70"}`}>{option.label}</button>)}</div></div>;

    if (task.id === "climate") return <div><div className="grid grid-cols-4 gap-2">{city.climate.map((item, index) => <div key={item.season} className={`rounded-2xl border p-3 text-center transition ${index === climateIndex ? "border-[#ff9a67] bg-[#ff762c]/15" : index < climateIndex ? "border-[#b8f45f]/30 bg-[#b8f45f]/10" : "border-white/10 bg-[#071a2c]"}`}><span className="text-2xl">{item.icon}</span><p className="mt-1 text-xs font-bold text-slate-300">{item.season}</p></div>)}</div><div className="mt-5 rounded-[22px] border border-white/10 bg-[#071a2c] p-6 text-center"><div className="mx-auto flex h-20 w-20 animate-pulse items-center justify-center rounded-full bg-[#ff762c]/15 text-5xl shadow-inner">{climateQuestion.icon}</div><p className="mt-4 text-sm font-bold text-[#ffb69c]">فصل {climateQuestion.season} در {city.city}</p><h4 className="mt-2 text-2xl font-black">آب‌وهوای این فصل چگونه است؟</h4><div className="mt-5 grid gap-3 sm:grid-cols-3">{climateQuestion.options.map((option) => <button key={option} type="button" disabled={Boolean(feedback)} onClick={() => setPopulationAnswer(option)} className={`min-h-14 rounded-2xl border px-3 text-sm font-bold transition ${populationAnswer === option ? "border-[#ff9a67] bg-[#ff762c] text-white" : "border-white/10 bg-white/[0.06] text-slate-200 hover:border-[#ff9a67]/70"}`}>{option}</button>)}</div></div></div>;

    if (task.id === "resources") return <div className="rounded-[22px] border border-white/10 bg-[#071a2c] p-5 sm:p-6"><div className="text-center"><Pickaxe className="mx-auto h-8 w-8 text-[#ff9a67]" /><h4 className="mt-3 text-xl font-black">منابع و محصولات منطقه را پیدا کن</h4><p className="mt-2 text-sm leading-6 text-slate-400">همه گزینه‌هایی را انتخاب کن که در اطراف {city.city} یا منطقه آن پیدا می‌شوند.</p></div><div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">{city.resources.map((item) => { const selected = resourceAnswers.includes(item.id); return <button key={item.id} type="button" disabled={Boolean(feedback)} onClick={() => toggleResource(item.id)} className={`flex min-h-28 flex-col items-center justify-center gap-2 rounded-2xl border px-2 text-center transition ${selected ? "border-[#b8f45f] bg-[#b8f45f]/10" : "border-white/10 bg-white/[0.06] hover:border-[#ff9a67]/70"}`}><span className="text-4xl">{item.emoji}</span><span className="text-xs font-bold text-slate-200">{item.label}</span></button>; })}</div></div>;

    return <div className="rounded-[22px] border border-white/10 bg-[#071a2c] p-5 sm:p-6"><div className="relative overflow-hidden rounded-2xl border border-[#2a5875] bg-[#0d3852] p-5"><div className="absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_20%_30%,#82d9e8_0_2px,transparent_3px),radial-gradient(circle_at_80%_70%,#82d9e8_0_2px,transparent_3px)] [background-size:45px_45px]" /><div className="relative flex min-h-36 items-center justify-center"><div className="absolute left-[12%] top-4 h-20 w-28 rotate-12 rounded-[50%] bg-[#3d7e69]/70" /><div className="absolute right-[12%] top-10 h-24 w-36 -rotate-12 rounded-[50%] bg-[#4b8c72]/70" /><div className="relative rounded-full border-4 border-[#ffd34f] bg-[#ff762c] px-5 py-3 text-center shadow-lg"><MapPinned className="mx-auto h-5 w-5" /><span className="mt-1 block text-xs font-black">{city.city}</span></div></div></div><div className="mt-5 grid gap-4 sm:grid-cols-2"><div><p className="mb-2 text-sm font-bold text-slate-300">این شهر در کدام کشور است؟</p><div className="grid grid-cols-2 gap-2">{COUNTRIES.map((option) => <button key={option} type="button" disabled={Boolean(feedback)} onClick={() => setCountryAnswer(option)} className={`min-h-12 rounded-xl border px-2 text-xs font-black transition ${countryAnswer === option ? "border-[#ff9a67] bg-[#ff762c]" : "border-white/10 bg-white/[0.06] hover:border-[#ff9a67]/70"}`}>{option}</button>)}</div></div><div><p className="mb-2 text-sm font-bold text-slate-300">این شهر در کدام قاره است؟</p><div className="grid grid-cols-2 gap-2">{CONTINENTS.map((option) => <button key={option} type="button" disabled={Boolean(feedback)} onClick={() => setContinentAnswer(option)} className={`min-h-12 rounded-xl border px-2 text-xs font-black transition ${continentAnswer === option ? "border-[#ff9a67] bg-[#ff762c]" : "border-white/10 bg-white/[0.06] hover:border-[#ff9a67]/70"}`}>{option}</button>)}</div></div></div></div>;
  };

  return <div className="fixed inset-0 z-[1100] flex min-h-full items-start justify-center overflow-y-auto bg-[#06111dcc] p-3 backdrop-blur-sm sm:items-center sm:p-6" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }} dir="rtl">
    <div role="dialog" aria-modal="true" aria-labelledby="around-world-game-title" className="my-3 flex w-full max-w-6xl flex-col rounded-[28px] border border-white/10 bg-[#102b43] p-4 text-white shadow-2xl sm:my-6 sm:p-6">
      <div className="mb-5 flex items-start justify-between gap-4"><div><p className="mb-1 flex items-center gap-2 text-sm font-semibold tracking-[0.12em] text-[#ff9a67]"><Plane className="h-4 w-4" /> سفر آموزشی</p><h2 id="around-world-game-title" className="text-2xl font-black sm:text-3xl">دور دنیا</h2><p className="mt-1 max-w-2xl text-sm leading-7 text-slate-300">از کابل شروع کن، پنج چالش هر شهر را کامل کن و مسیرت را تا استانبول ادامه بده.</p></div><button type="button" onClick={onClose} aria-label="بستن بازی دور دنیا" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-slate-200 transition hover:bg-white/20"><svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg></button></div>

      {status === "ready" && <div className="grid gap-5 lg:grid-cols-[1.1fr_.9fr]"><div className="rounded-[24px] border border-white/10 bg-white/[0.07] p-6 sm:p-8"><div className="mb-6 flex items-center gap-4"><div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br from-[#ff762c] to-[#ff4e1f] shadow-lg shadow-orange-500/25"><Globe2 className="h-8 w-8" /></div><div><p className="text-sm font-bold text-[#ffb69c]">ماموریت امروز</p><h3 className="mt-1 text-2xl font-black">جغرافیه را مثل یک سفر یاد بگیر!</h3></div></div><p className="text-sm leading-8 text-slate-300">در هر شهر عکس‌ها را شناسایی کن، جمعیت را حدس بزن، آب‌وهوا را در چهار فصل بررسی کن، منابع منطقه را پیدا کن و در نقشه کشور و قاره را مشخص کن.</p><div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">{TASKS.map((item) => { const Icon = item.icon; return <div key={item.id} className="rounded-2xl border border-white/10 bg-[#071a2c] p-3 text-center"><Icon className="mx-auto h-5 w-5 text-[#ff9a67]" /><p className="mt-2 text-[11px] font-bold leading-5 text-slate-300">{item.label}</p></div>; })}</div><button type="button" onClick={startJourney} className="mt-7 flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#ff762c] to-[#ff4e1f] text-base font-black text-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-orange-500/25">شروع سفر از کابل<ChevronLeft className="h-5 w-5" /></button>{bestScore > 0 && <p className="mt-4 text-center text-xs font-bold text-[#ffd34f]">بهترین امتیاز سفر: {bestScore}</p>}</div><div className="relative overflow-hidden rounded-[24px] border border-white/10 bg-gradient-to-br from-[#173d58] via-[#102b43] to-[#071a2c] p-6"><div className="absolute -left-10 -top-10 h-48 w-48 rounded-full bg-[#ff762c]/20 blur-3xl" /><div className="absolute -bottom-16 -right-10 h-56 w-56 rounded-full bg-[#62c9d9]/15 blur-3xl" /><div className="relative flex h-full flex-col justify-between"><div><div className="flex items-center gap-2 text-[#ffb69c]"><Sparkles className="h-4 w-4" /> نقشه سفر</div><h3 className="mt-4 text-4xl font-black">کابل → استانبول</h3><p className="mt-3 max-w-sm text-sm leading-7 text-slate-300">افغانستان، ایران و ترکیه؛ هفت شهر و سی‌وپنج چالش کوچک برای یک کاوشگر کنجکاو.</p></div><div className="mt-10 flex items-end justify-between text-6xl" aria-hidden="true"><span>🏛️</span><span className="mb-5 text-3xl text-[#ff9a67]">✦</span><span>🌉</span></div></div></div></div>}

      {status === "playing" && <div className="space-y-4"><JourneyMap cityIndex={cityIndex} /><div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_280px]"><div className="rounded-[24px] border border-white/10 bg-white/[0.07] p-4 sm:p-6"><div className="mb-5 flex flex-wrap items-center justify-between gap-3"><div><div className="flex items-center gap-2 text-sm font-bold text-[#ff9a67]"><span className="text-xl">{city.flag}</span> مرحله {cityIndex + 1}: {city.city}</div><h3 className="mt-1 text-2xl font-black">{task.label}</h3></div><div className="text-left"><div className="text-xs text-slate-400">امتیاز</div><div className="text-2xl font-black text-[#b8f45f]">{score}</div></div></div><div className="mb-5 h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-l from-[#ff762c] to-[#ffd34f] transition-all duration-500" style={{ width: `${Math.max(5, progress)}%` }} /></div>{renderTask()}<Feedback feedback={feedback} onAction={advanceAfterFeedback} />{!feedback && <button type="button" onClick={submitAnswer} className="mt-5 flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#ff762c] to-[#ff4e1f] text-base font-black text-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-orange-500/25">ثبت پاسخ<ArrowLeft className="h-5 w-5" /></button>}</div><aside className="space-y-4"><div className="rounded-[24px] border border-white/10 bg-white/[0.07] p-5"><div className="flex items-center gap-2 text-sm font-bold text-[#ff9a67]"><Trophy className="h-4 w-4" /> کارت سفر</div><div className="mt-4 flex items-center gap-3"><div className="flex h-14 w-14 items-center justify-center rounded-2xl text-3xl" style={{ backgroundColor: `${city.color}33` }}>{city.flag}</div><div><h4 className="text-xl font-black">{city.city}</h4><p className="text-xs text-slate-400">{city.country}</p></div></div><div className="mt-5 h-px bg-white/10" /><p className="mt-4 text-sm leading-7 text-slate-300">{city.fact}</p></div><div className="rounded-[24px] border border-white/10 bg-white/[0.07] p-5"><p className="text-xs font-bold text-slate-400">چالش‌های این شهر</p><div className="mt-3 space-y-2">{TASKS.map((item, index) => { const Icon = item.icon; return <div key={item.id} className={`flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold ${index === taskIndex ? "bg-[#ff762c]/15 text-[#ffb69c]" : index < taskIndex ? "bg-[#b8f45f]/10 text-[#d8ff9b]" : "text-slate-500"}`}><Icon className="h-4 w-4" /><span className="flex-1">{item.label}</span>{index < taskIndex && "✓"}</div>; })}</div></div></aside></div></div>}

      {status === "cityComplete" && <div className="rounded-[24px] border border-white/10 bg-gradient-to-br from-[#173d58] to-[#071a2c] p-6 text-center sm:p-10"><div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#b8f45f]/15 text-5xl">🎫</div><p className="mt-5 text-sm font-bold text-[#ffb69c]">مهر سفر ثبت شد</p><h3 className="mt-2 text-3xl font-black">آفرین! {city.city} را کامل کردی.</h3><p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-300">پنج چالش این شهر را پشت سر گذاشتی. حالا وقت آن است که به شهر بعدی سفر کنیم.</p><div className="mx-auto mt-6 grid max-w-sm grid-cols-2 gap-3"><div className="rounded-2xl bg-white/[0.08] p-4"><div className="text-xs text-slate-400">امتیاز فعلی</div><div className="mt-1 text-3xl font-black text-[#b8f45f]">{score}</div></div><div className="rounded-2xl bg-white/[0.08] p-4"><div className="text-xs text-slate-400">شهر بعدی</div><div className="mt-1 text-xl font-black text-white">{CITIES[cityIndex + 1]?.city ?? "پایان"}</div></div></div><button type="button" onClick={nextCity} className="mx-auto mt-7 flex min-h-14 w-full max-w-sm items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#ff762c] to-[#ff4e1f] text-base font-black">{CITIES[cityIndex + 1] ? "ادامه سفر" : "دیدن نتیجه نهایی"}<ChevronLeft className="h-5 w-5" /></button></div>}

      {status === "complete" && <div className="rounded-[24px] border border-white/10 bg-gradient-to-br from-[#173d58] to-[#071a2c] p-6 text-center sm:p-10"><div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#ffd34f]/15 text-6xl">🏆</div><p className="mt-5 text-sm font-bold text-[#ffb69c]">پایان بخش اول سفر</p><h3 className="mt-2 text-3xl font-black">تو یک کاوشگر واقعی هستی!</h3><p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-300">از کابل تا استانبول را با موفقیت کامل کردی. بخش اروپا در سفر بعدی به نقشه اضافه می‌شود.</p><div className="mx-auto mt-6 flex max-w-sm items-center justify-center gap-4 rounded-2xl bg-white/[0.08] p-5"><Trophy className="h-8 w-8 text-[#ffd34f]" /><div className="text-right"><div className="text-xs text-slate-400">امتیاز نهایی</div><div className="text-4xl font-black text-[#b8f45f]">{score}</div></div></div><div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center"><button type="button" onClick={startJourney} className="flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#ff762c] to-[#ff4e1f] px-7 text-base font-black"><RotateCcw className="h-5 w-5" /> بازی دوباره</button><button type="button" onClick={onClose} className="min-h-14 rounded-2xl border border-white/10 bg-white/10 px-7 text-base font-black transition hover:bg-white/15">بازگشت به بازی‌ها</button></div></div>}
    </div>
  </div>;
}

export default AroundWorldGame;
