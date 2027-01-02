import { useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  BookOpenCheck,
  CheckCircle2,
  Download,
  GraduationCap,
  HeartHandshake,
  Quote,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { Navbar } from "./Hero";

const imagePath = (name) => `/about us/${name}`;

const stats = [
  { value: "۵۰۰+", label: "شاگردان فعال", icon: Users },
  { value: "۱۳۸۷", label: "سال تأسیس", icon: Target },
  { value: "۹۹٪", label: "نرخ فراغت موفق", icon: GraduationCap },
  { value: "۴۰+", label: "استاد حرفه‌ای", icon: BookOpenCheck },
];

const AboutUs = () => {
  const [guideNotice, setGuideNotice] = useState(false);

  return (
    <div
      dir="rtl"
      lang="fa"
      className="relative min-h-screen overflow-x-clip bg-[#fffaf7] text-[#17233d]"
    >
      <Navbar activePage="about" />

      <main>
        <section className="relative mx-auto max-w-7xl px-5 pb-20 pt-14 sm:px-8 sm:pt-20 lg:px-10 lg:pb-28 lg:pt-24 xl:px-12 2xl:px-16">
          <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#ffd7c4]/70 blur-3xl" />
          <div className="absolute -right-36 top-0 h-96 w-96 rounded-full bg-[#d9eef0]/70 blur-3xl" />
          <div className="relative grid items-center gap-12 lg:grid-cols-[.83fr_1.17fr] lg:gap-16">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#ff6551]/20 bg-white/70 px-4 py-2 text-xs font-black text-[#ff6551] shadow-sm">
                <Sparkles className="h-4 w-4" /> با ما بیشتر آشنا شوید
              </div>
              <h1 className="max-w-2xl text-4xl font-black leading-[1.25] tracking-tight sm:text-5xl lg:text-6xl">
                جایی برای رشد، <span className="text-[#ff6551]">کشف</span> و
                ساختن آینده
              </h1>
              <p className="mt-6 max-w-xl text-base leading-8 text-[#5e6676] sm:text-lg">
                لیسه عالی اتحاد یک جامعه آموزشی پویا است؛ جایی که هر شاگرد فرصت
                دارد توانایی‌هایش را بشناسد، با اعتمادبه‌نفس یاد بگیرد و برای
                فردای بهتر آماده شود.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#philosophy"
                  className="inline-flex items-center gap-2 rounded-full bg-[#ff6551] px-6 py-3.5 text-sm font-black text-white shadow-lg shadow-[#ff6551]/20 transition hover:-translate-y-0.5"
                >
                  مأموریت ما <ArrowLeft className="h-4 w-4" />
                </a>
                <a
                  href="#numbers"
                  className="inline-flex items-center gap-2 rounded-full border border-[#17233d]/15 bg-white/70 px-6 py-3.5 text-sm font-black text-[#17233d] transition hover:border-[#ff6551] hover:text-[#ff6551]"
                >
                  اتحاد در یک نگاه
                </a>
              </div>
              <div className="mt-10 flex items-center gap-4 border-t border-[#17233d]/10 pt-6">
                <div className="flex -space-x-3 space-x-reverse">
                  <img
                    src={imagePath("photo_04.jpg")}
                    alt="شاگردان لیسه عالی اتحاد"
                    className="h-11 w-11 rounded-full border-2 border-[#fffaf7] object-cover"
                  />
                  <img
                    src={imagePath("photo_07.jpg")}
                    alt="فعالیت شاگردان"
                    className="h-11 w-11 rounded-full border-2 border-[#fffaf7] object-cover"
                  />
                  <img
                    src={imagePath("photo_09.jpg")}
                    alt="جامعه آموزشی اتحاد"
                    className="h-11 w-11 rounded-full border-2 border-[#fffaf7] object-cover"
                  />
                </div>
                <p className="text-sm font-bold leading-6 text-[#5e6676]">
                  یک جامعه، هزاران داستان رشد و موفقیت
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -bottom-5 -right-5 h-32 w-32 rounded-[30px] bg-[#ffcf68]" />
              <div className="absolute -left-5 -top-5 h-28 w-28 rounded-full border-[18px] border-[#b6e2e0]" />
              <div className="relative overflow-hidden rounded-[34px] border-[10px] border-white bg-white shadow-2xl shadow-[#17233d]/15">
                <img
                  src={imagePath("photo_01.jpg")}
                  alt="شاگردان لیسه عالی اتحاد در فضای باز"
                  className="aspect-[1.25] w-full object-cover"
                />
                <div className="absolute inset-x-5 bottom-5 flex items-center justify-between gap-4 rounded-2xl bg-[#17233d]/85 p-4 text-white backdrop-blur-md">
                  <div>
                    <p className="text-xs text-white/65">
                      از نخستین روز تا امروز
                    </p>
                    <p className="mt-1 text-sm font-black">
                      یادگیری با هم، رشد با هم
                    </p>
                  </div>
                  <HeartHandshake className="h-7 w-7 shrink-0 text-[#ffcf68]" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="philosophy"
          className="bg-[#17233d] py-20 text-white lg:py-28"
        >
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-20 lg:px-10 xl:px-12 2xl:px-16">
            <div className="relative order-2 lg:order-1">
              <div className="absolute -bottom-6 -left-6 h-28 w-28 rounded-3xl bg-[#ff6551]" />
              <div className="relative overflow-hidden rounded-[34px] border border-white/10 bg-white/10 p-3 shadow-2xl">
                <img
                  src={imagePath("photo_02.jpg")}
                  alt="فعالیت ورزشی و یادگیری گروهی شاگردان"
                  className="aspect-[1.18] w-full rounded-[25px] object-cover"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <p className="mb-4 flex items-center gap-2 text-sm font-black text-[#ffb09f]">
                <BookOpen className="h-4 w-4" /> فلسفه آموزشی ما
              </p>
              <h2 className="text-3xl font-black leading-tight sm:text-4xl">
                آموزش فقط حفظ‌کردن نیست؛{" "}
                <span className="text-[#ffcf68]">تبدیل‌شدن</span> است.
              </h2>
              <p className="mt-6 text-base leading-8 text-white/70">
                ما باور داریم آموزش زمانی ماندگار می‌شود که با تجربه، پرسش،
                همکاری و احساس مسئولیت همراه باشد. در اتحاد، شاگرد فقط شنونده
                نیست؛ او در صنف، در میدان و در جامعه نقش می‌گیرد.
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {[
                  "شناخت استعدادهای فردی",
                  "پرورش تفکر خلاق و انتقادی",
                  "تقویت اخلاق و مسئولیت‌پذیری",
                  "ساختن اعتمادبه‌نفس پایدار",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm font-bold text-white/85"
                  >
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#b8e876]" />{" "}
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="numbers"
          className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28 xl:px-12 2xl:px-16"
        >
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-black text-[#ff6551]">
                اتحاد در یک نگاه
              </p>
              <h2 className="mt-2 text-3xl font-black sm:text-4xl">
                اعدادی که داستان ما را روایت می‌کنند
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[#5e6676]">
              هر عدد نتیجه اعتماد خانواده‌ها، تلاش شاگردان و تعهد تیم آموزشی
              ماست.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map(({ value, label, icon: Icon }, index) => (
              <div
                key={label}
                className={`rounded-[26px] border p-6 ${index % 2 === 0 ? "border-[#ff6551]/15 bg-[#fff0eb]" : "border-[#b6e2e0] bg-[#eefafa]"}`}
              >
                <Icon className="h-6 w-6 text-[#ff6551]" />
                <p className="mt-7 text-4xl font-black text-[#17233d]">
                  {value}
                </p>
                <p className="mt-2 text-sm font-bold text-[#5e6676]">{label}</p>
              </div>
            ))}
          </div>
          <div className="mt-7 grid items-stretch overflow-hidden rounded-[32px] bg-[#f4e7d9] lg:grid-cols-[.72fr_1.28fr]">
            <div className="flex flex-col justify-center p-7 sm:p-10">
              <p className="text-sm font-black text-[#ff6551]">
                رشد قابل مشاهده
              </p>
              <h3 className="mt-3 text-2xl font-black leading-relaxed">
                هر موفقیت کوچک، بخشی از مسیر بزرگ شاگردان ماست.
              </h3>
              <p className="mt-4 text-sm leading-7 text-[#5e6676]">
                از نخستین پرسش در صنف تا لحظه‌ای که یک شاگرد با افتخار روی صحنه
                می‌رود، ما همراه و پشتیبان او هستیم.
              </p>
            </div>
            <img
              src={imagePath("photo_06.jpg")}
              alt="مراسم موفقیت شاگردان"
              className="h-full min-h-64 w-full object-cover"
            />
          </div>
        </section>

        <section id="activities" className="bg-[#f1f7f7] py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 xl:px-12 2xl:px-16">
            <div className="max-w-2xl">
              <p className="text-sm font-black text-[#ff6551]">
                آنچه ما را متفاوت می‌سازد
              </p>
              <h2 className="mt-2 text-3xl font-black leading-tight sm:text-4xl">
                یادگیری در اتحاد، از دیوارهای صنف فراتر می‌رود.
              </h2>
            </div>
            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              <article className="overflow-hidden rounded-[28px] bg-white shadow-sm">
                <img
                  src={imagePath("photo_07.jpg")}
                  alt="تجلیل از موفقیت شاگردان"
                  className="aspect-[1.35] w-full object-cover"
                />
                <div className="p-6">
                  <p className="text-xs font-black text-[#ff6551]">
                    ۰۱ / روش تدریس
                  </p>
                  <h3 className="mt-3 text-xl font-black">
                    کلاس‌هایی برای فکرکردن
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#5e6676]">
                    با آموزش تعاملی، پروژه‌های واقعی و گفت‌وگوی سازنده، شاگردان
                    را از دریافت‌کننده اطلاعات به سازنده ایده تبدیل می‌کنیم.
                  </p>
                </div>
              </article>
              <article className="overflow-hidden rounded-[28px] bg-white shadow-sm">
                <img
                  src={imagePath("photo_04.jpg")}
                  alt="فعالیت علمی و اجتماعی شاگردان"
                  className="aspect-[1.35] w-full object-cover"
                />
                <div className="p-6">
                  <p className="text-xs font-black text-[#ff6551]">
                    ۰۲ / فعالیت‌های فوق‌برنامه
                  </p>
                  <h3 className="mt-3 text-xl font-black">
                    استعدادها فرصت می‌خواهند
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#5e6676]">
                    ورزش، هنر، برنامه‌های علمی و فعالیت‌های فرهنگی به شاگردان
                    کمک می‌کنند تا علایق خود را کشف و با جسارت دنبال کنند.
                  </p>
                </div>
              </article>
              <article className="overflow-hidden rounded-[28px] bg-white shadow-sm">
                <img
                  src={imagePath("photo_08.jpg")}
                  alt="برنامه فرهنگی شاگردان"
                  className="aspect-[1.35] w-full object-cover"
                />
                <div className="p-6">
                  <p className="text-xs font-black text-[#ff6551]">
                    ۰۳ / ارزش‌های اجتماعی
                  </p>
                  <h3 className="mt-3 text-xl font-black">
                    جامعه‌ای با احترام و همدلی
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#5e6676]">
                    ما تفاوت‌ها را می‌پذیریم، فرهنگ همکاری را می‌سازیم و به هر
                    شاگرد یاد می‌دهیم که موفقیتش را با جامعه شریک شود.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28 xl:px-12 2xl:px-16">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_.9fr] lg:gap-16">
            <div>
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ff6551]/10 text-[#ff6551]">
                <HeartHandshake className="h-7 w-7" />
              </div>
              <p className="text-sm font-black text-[#ff6551]">اعتماد جامعه</p>
              <h2 className="mt-3 text-3xl font-black leading-tight sm:text-4xl">
                اعتماد را با عمل می‌سازیم، هر روز.
              </h2>
              <p className="mt-6 text-base leading-8 text-[#5e6676]">
                رابطه ما با خانواده‌ها و جامعه بر پایه شفافیت، احترام و همراهی
                شکل گرفته است. ما پیشرفت شاگردان را با خانواده‌ها شریک می‌سازیم
                و به صدای آنان برای بهترشدن مکتب گوش می‌دهیم.
              </p>
              <div className="mt-7 rounded-3xl border border-[#17233d]/10 bg-[#fff7ef] p-6">
                <Quote className="h-7 w-7 text-[#ff6551]" />
                <p className="mt-4 text-lg font-black leading-8 text-[#17233d]">
                  «اتحاد برای ما فقط یک مکتب نیست؛ خانه‌ای است که در آن هر شاگرد
                  دیده می‌شود.»
                </p>
                <p className="mt-4 text-xs font-bold text-[#5e6676]">
                  — پیام خانواده‌های لیسه عالی اتحاد
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src={imagePath("photo_09.jpg")}
                alt="گفت‌وگوی خانواده و تیم مکتب"
                className="mt-12 aspect-[.82] w-full rounded-[28px] object-cover shadow-xl"
              />
              <img
                src={imagePath("photo_06.jpg")}
                alt="تجلیل از جامعه آموزشی"
                className="aspect-[.82] w-full rounded-[28px] object-cover shadow-xl"
              />
            </div>
          </div>
        </section>

        <section id="admissions" className="px-5 pb-20 sm:px-8 lg:pb-28">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[36px] bg-[#ff6551] px-7 py-10 text-white sm:px-12 sm:py-14 lg:px-16">
            <div className="absolute -left-20 -top-24 h-64 w-64 rounded-full border-[35px] border-white/10" />
            <div className="absolute -bottom-32 right-1/3 h-72 w-72 rounded-full bg-[#ffcf68]/20 blur-3xl" />
            <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_.62fr]">
              <div>
                <p className="text-sm font-black text-white/75">گام بعدی شما</p>
                <h2 className="mt-3 max-w-2xl text-3xl font-black leading-tight sm:text-4xl">
                  آینده‌ای که می‌خواهید، از یک گفت‌وگو شروع می‌شود.
                </h2>
                <p className="mt-5 max-w-xl text-sm leading-7 text-white/80">
                  راهنمای پذیرش ما را دریافت کنید و با برنامه‌های آموزشی،
                  ارزش‌ها و مسیر ثبت‌نام لیسه عالی اتحاد بیشتر آشنا شوید.
                </p>
                <button
                  type="button"
                  onClick={() => setGuideNotice(true)}
                  className="mt-7 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-black text-[#ff6551] shadow-xl transition hover:-translate-y-0.5"
                >
                  <Download className="h-5 w-5" /> دانلود راهنمای پذیرش
                </button>
                {guideNotice && (
                  <p className="mt-4 text-xs font-bold text-white/80">
                    راهنمای پذیرش به‌زودی برای دانلود آماده می‌شود.
                  </p>
                )}
              </div>
              <div className="relative hidden lg:block">
                <div className="absolute -inset-4 rotate-6 rounded-[28px] bg-white/15" />
                <img
                  src={imagePath("photo_07.jpg")}
                  alt="شاگردان موفق لیسه عالی اتحاد"
                  className="relative aspect-[1.15] w-full rounded-[25px] object-cover shadow-2xl"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#17233d]/10 px-5 py-7 text-center text-xs font-bold text-[#5e6676] sm:px-8">
        لیسه عالی اتحاد؛ با هم یاد می‌گیریم، با هم آینده می‌سازیم.
      </footer>
      <div className="fixed bottom-4 left-4 z-[70] rounded-full border border-sky-200/50 bg-blue-500/70 px-4 py-2 text-xs font-bold text-blue-100 shadow-[0_0_1.5rem_rgba(37,99,235,0.35)] backdrop-blur-md sm:bottom-5 sm:left-5 sm:px-5 sm:py-2.5 sm:text-sm">
        Built with love By Amir Hussain
      </div>
    </div>
  );
};

export default AboutUs;
