import { useState } from "react";
import { BookOpen, Gamepad2 } from "lucide-react";
import { FaPlay } from "react-icons/fa";
import MathGame from "./MathGame";
import SnakeGame from "./SnakeGame";
import EndlessRunGame from "./EndlessRunGame";
import WordGame from "./WordGame";
import MemoryGame from "./MemoryGame";
import AroundWorldGame from "./AroundWorldGame";

const games = [
  {
    id: 1,
    category: "ریاضی",
    img: "/games/1_math_game.png",
    name: "چالش ریاضی",
    des: "سوالات ریاضی را حل کرده و دانش تان را مرحله به مرحله رشد دهید",
  },
  {
    id: 2,
    category: "انگلیسی",
    img: "/games/2_words_game.png",
    name: "کاوش لغت",
    des: "لغات جدید بیاموزید، املای تان را رشد دهید و گنجینه لغات تانرا گسترش دهید",
  },
  {
    id: 3,
    category: "حافظه",
    img: "/games/3_match_pic_with_name.png",
    name: "بازی حافظه",
    des: "قدرت حافظه تان را با بازی کارت ها بیازمایید",
  },
  {
    id: 4,
    category: "جغرافیه",
    img: "/games/4_learn_geography.png",
    name: "دور دنیا",
    des: "راجع به کشورها، پایتخت ها و مکان های دیدنی دور دنیا بیاموزید",
  },
  {
    id: 5,
    category: "علوم",
    img: "/games/5_scientific_game.png",
    name: "کاوش علوم",
    des: "کاوش دنیای علوم با سوالات جالب",
  },
  {
    id: 6,
    category: "منطق",
    img: "/games/6_puzzle_game.png",
    name: "پازل منطق",
    des: "فکر کنید، و پازل های جالب را حل کنید",
  },
  {
    id: 7,
    category: "سرگرمی",
    img: "/games/7_snake_game.png",
    name: "بازی مار",
    des: "طعمه را بخورید، مار را رشد دهید اما از دیوار ها دور باشید",
  },
  {
    id: 8,
    category: "سرگرمی",
    img: "/games/8_run_for_ever.png",
    name: "دوش نامحدود",
    des: "بدویید، از موانع کنار بروید و سکه جمع کنید تا رکورد تازه بسازید",
  },
];

const Games = () => {
  const [activeSection, setActiveSection] = useState("educational");
  const [activeGame, setActiveGame] = useState(null);
  const filteredGames = games.filter((game) =>
    activeSection === "fun"
      ? game.category === "سرگرمی"
      : game.category !== "سرگرمی",
  );
  return (
    <div
      dir="rtl"
      className="gap-15 flex flex-col flex-wrap mx-auto px-5 sm:px-8 lg:px-10 xl:px-12 2xl:px-16 pb-20 pt-20 max-w-7xl"
    >
      <div className="flex flex-wrap justify-between items-center w-full">
        <div className="gap-6 flex flex-col flex-wrap">
          <p className="font-semibold text-orange-500"> - بازی و سرگرمی</p>
          <p className="font-bold text-2xl md:text-3xl lg:text-4xl">
            بازی کنید، بیاموزید{" "}
            <span className="text-orange-500">و رشد کنید</span>
          </p>
          <p className="font-semibold text-sm md:text-base lg:text-lg max-w-xl leading-relaxed wrap-break-word whitespace-normal">
            مجموعه‌ای از بازی‌ها که برای سرگرمی و آموزش طراحی شده‌اند را تجربه
            کنید
          </p>
        </div>
        <div className="w-[150px] mt-8">
          <img src="/games/console_controller.png" alt="" />
        </div>
      </div>
      {/* buttons */}

      <div className="flex w-full justify-center">
        <div className="relative flex w-full max-w-[420px] items-center rounded-full bg-gray-100 p-1 shadow-inner">
          {/* Sliding Orange Background */}
          <div
            className={`absolute inset-y-1 left-1 w-[calc(50%_-_0.25rem)] rounded-full bg-orange-500 shadow-sm transition-transform duration-300 ease-in-out ${
              activeSection === "educational"
                ? "translate-x-[calc(100%_-_0.13rem)]"
                : "translate-x-0"
            }`}
          />

          {/* Educational */}
          <button
            type="button"
            aria-pressed={activeSection === "educational"}
            className={`relative z-10 flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-3 py-3 text-xs font-medium transition-colors duration-300 sm:text-sm md:text-base ${
              activeSection === "educational" ? "text-white" : "text-gray-600"
            }`}
            onClick={() => setActiveSection("educational")}
          >
            <BookOpen className="h-4 w-4 sm:h-5 sm:w-5" />
            آموزشی
          </button>

          {/* Fun */}
          <button
            type="button"
            aria-pressed={activeSection === "fun"}
            className={`relative z-10 flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-3 py-3 text-xs font-medium transition-colors duration-300 sm:text-sm md:text-base ${
              activeSection === "fun" ? "text-white" : "text-gray-600"
            }`}
            onClick={() => setActiveSection("fun")}
          >
            <Gamepad2 className="h-4 w-4 sm:h-5 sm:w-5" />
            سرگرمی
          </button>
        </div>
      </div>

      {/* games grid ================================================================================================== */}
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 gap-6 px-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredGames.map((game) => (
          <div
            key={game.id}
            className="group flex flex-col rounded-[20px] bg-white p-[15px] shadow-[0_8px_30px_rgba(0,0,0,0.07)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_35px_rgba(0,0,0,0.11)]"
          >
            {/* Image & Category */}
            <div className="relative aspect-[1.45/1] w-full overflow-hidden rounded-[15px]">
              <img
                src={game.img}
                alt={game.name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Category Badge */}
              <span className="absolute left-3 top-3 rounded-full bg-white/95 px-4 py-2 text-[13px] font-bold text-[#ff5b27] shadow-sm">
                {game.category}
              </span>
            </div>

            {/* Game Information */}
            <div className="flex flex-1 flex-col pt-4">
              <h3 className="mb-2 text-[19px] font-extrabold text-[#142d45]">
                {game.name}
              </h3>

              <p className="mb-4 min-h-[50px] text-sm leading-[1.8] text-[#596579]">
                {game.des}
              </p>

              {/* Play Button */}
              <button
                type="button"
                onClick={() => {
                  if (game.id === 1 || game.id === 2 || game.id === 3 || game.id === 4 || game.id === 7 || game.id === 8) {
                    setActiveGame(game);
                  }
                }}
                className="mt-auto flex min-h-[45px] w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#ff762c] to-[#ff4e1f] text-[15px] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:from-[#ff6525] hover:to-[#ed3e12] hover:shadow-lg hover:shadow-orange-500/30 active:scale-[0.98]"
              >
                <FaPlay className="text-xs" />
                <span>شروع بازی</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {activeGame?.id === 7 && (
        <SnakeGame open onClose={() => setActiveGame(null)} />
      )}
      {activeGame?.id === 1 && (
        <MathGame open onClose={() => setActiveGame(null)} />
      )}
      {activeGame?.id === 2 && (
        <WordGame open onClose={() => setActiveGame(null)} />
      )}
      {activeGame?.id === 3 && (
        <MemoryGame open onClose={() => setActiveGame(null)} />
      )}
      {activeGame?.id === 4 && (
        <AroundWorldGame open onClose={() => setActiveGame(null)} />
      )}
      {activeGame?.id === 8 && (
        <EndlessRunGame open onClose={() => setActiveGame(null)} />
      )}
    </div>
  );
};

export default Games;
