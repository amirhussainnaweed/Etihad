import {
  ArrowLeft,
  BookOpenCheck,
  GraduationCap,
  Sparkles,
  UsersRound,
} from "lucide-react";

const offers = [
  {
    id: "01",
    eyebrow: "آموزش باانگیزه",
    title: "استعدادهایشان را کشف کنند",
    description:
      "فضایی شاد و الهام‌بخش که کنجکاوی، اعتمادبه‌نفس و علاقه به یادگیری را در هر شاگرد تقویت می‌کند.",
    image: "/pic.png",
    alt: "شاگردی با کتاب‌های درسی",
    accent: "from-[#ff6551] to-[#ff9b66]",
    icon: Sparkles,
  },
  {
    id: "02",
    eyebrow: "برنامه‌های هدفمند",
    title: "آمادهٔ آینده شوند",
    description:
      "ترکیبی متوازن از آموزش علمی، فعالیت‌های خلاقانه و مهارت‌های زندگی برای رشد همه‌جانبه.",
    image: "/leftd.png",
    alt: "شاگردی در حال یادگیری و فعالیت",
    accent: "from-[#6c4cf5] to-[#32a7e8]",
    icon: BookOpenCheck,
  },
  {
    id: "03",
    eyebrow: "جامعهٔ همراه",
    title: "با حمایت رشد کنند",
    description:
      "خانواده‌ای همراه که در هر مرحله کنار شاگردان می‌ایستد تا مسیر موفقیت برایشان روشن‌تر شود.",
    accent: "from-[#f4bb19] to-[#ff8b38]",
    icon: UsersRound,
  },
];

const WeOffer = () => {
  return (
    <section
      dir="rtl"
      className="relative isolate overflow-hidden bg-[#26335D] text-white"
    >
      <div className="pointer-events-none absolute -left-28 top-12 -z-10 h-72 w-72 rounded-full bg-[#4b6bc7]/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-96 w-96 rounded-full bg-[#ff6551]/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 xl:px-12 2xl:px-16 lg:py-28">
        <div className="mb-14 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-bold text-[#ffb29e] backdrop-blur-sm">
              <Sparkles className="h-4 w-4" />
              <span>فرزندان شما، آیندهٔ ما</span>
            </div>
            <h2 className="text-3xl font-black leading-[1.35] tracking-tight sm:text-4xl lg:text-5xl">
              با پیوستن به خانوادهٔ اتحاد،
              <span className="mt-2 block text-[#ff8a73]">
                فراتر از امروز می‌روند
              </span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-200 sm:text-lg">
              ما محیطی می‌سازیم که در آن هر شاگرد فرصت یادگیری، تجربه‌کردن و
              ساختن آینده‌ای روشن را داشته باشد.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-4 rounded-[24px] border border-white/10 bg-white/10 px-5 py-4 backdrop-blur-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ff6551] shadow-lg shadow-[#ff6551]/25">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <p className="text-2xl font-black text-white">۳ مسیر</p>
              <p className="text-sm text-slate-300">برای رشد همه‌جانبه</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {offers.map((offer) => {
            const Icon = offer.icon;

            return (
              <article
                key={offer.id}
                className="group relative flex min-h-[430px] flex-col overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.08] shadow-[0_20px_60px_rgba(0,0,0,0.14)] backdrop-blur-sm transition duration-300 hover:-translate-y-2 hover:border-white/25 hover:bg-white/[0.12] hover:shadow-[0_24px_70px_rgba(0,0,0,0.24)]"
              >
                <div
                  className={`relative h-52 shrink-0 overflow-hidden bg-gradient-to-br ${offer.accent}`}
                >
                  <div className="absolute -left-8 -top-10 h-36 w-36 rounded-full border-[18px] border-white/15" />
                  <div className="absolute -bottom-16 -right-10 h-44 w-44 rounded-full bg-white/15 blur-sm" />

                  {offer.image ? (
                    <img
                      src={offer.image}
                      alt={offer.alt}
                      className="relative z-10 mx-auto h-full w-full object-contain object-bottom transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="relative z-10 flex h-full items-center justify-center">
                      <div className="flex h-28 w-28 items-center justify-center rounded-[34px] border border-white/30 bg-white/20 shadow-2xl backdrop-blur-sm">
                        <Icon
                          className="h-14 w-14 text-white"
                          strokeWidth={1.5}
                        />
                      </div>
                    </div>
                  )}

                  <span className="absolute right-5 top-5 z-20 rounded-full bg-[#26335D]/80 px-3 py-1 text-xs font-black tracking-widest text-white backdrop-blur-sm">
                    {offer.id}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="mb-3 flex items-center gap-2 text-sm font-bold text-[#ff9d88]">
                    <Icon className="h-4 w-4" />
                    <span>{offer.eyebrow}</span>
                  </div>
                  <h3 className="text-2xl font-black leading-tight text-white">
                    {offer.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-slate-300">
                    {offer.description}
                  </p>
                  <div className="mt-auto flex items-center gap-2 pt-6 text-sm font-bold text-white/80 transition group-hover:text-white">
                    <span>بیشتر بدانید</span>
                    <ArrowLeft className="h-4 w-4 transition duration-300 group-hover:-translate-x-1" />
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-12 flex justify-center">
          <a
            href="/about-us"
            type="button"
            className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-white px-8 text-base font-black text-[#26335D] shadow-[0_12px_30px_rgba(0,0,0,0.16)] transition duration-300 hover:-translate-y-1 hover:bg-[#ffdfd7] hover:shadow-[0_16px_35px_rgba(0,0,0,0.22)]"
          >
            <span>با ما بیشتر آشنا شوید</span>
            <ArrowLeft className="h-5 w-5 transition duration-300 group-hover:-translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default WeOffer;
