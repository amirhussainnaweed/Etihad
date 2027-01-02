import { useMemo, useState } from "react";
import { CheckCircle2, GraduationCap, Sparkles, Users } from "lucide-react";
import { Navbar } from "./Hero";

const students = [
  {
    id: "amir-hussain",
    name: "امیر حسین نوید",
    image: "amir-hussain.jpg",
    graduated: true,
    role: "مهندس نرم‌افزار",
    bullets: [
      "تحصیل در رشته علوم کامپیوتر دانشگاه کابل",
      "فعالیت حرفه‌ای به عنوان مهندس نرم‌افزار",
      "ساختن مسیر حرفه‌ای در دنیای فناوری",
    ],
  },
  {
    id: "zabihullah",
    name: "ذبیح‌الله حسینی",
    image: "zabihullah.jpg",
    graduated: true,
    role: "مدیر فعلی لیسه",
    bullets: [
      "تحصیل در رشته BBA در دانشگاه کاتب",
      "رهبری و مدیریت فعلی لیسه",
      "تبدیل تجربه آموزشی به خدمت برای جامعه مکتب",
    ],
  },
  {
    id: "sayeed-mahdi",
    name: "سید مهدی",
    image: "sayeed-mahdi.jpg",
    graduated: false,
    role: "رئیس شورای شاگردان",
    bullets: [
      "رهبری شورای شاگردان لیسه",
      "نمایندگی از دیدگاه‌ها و نیازهای شاگردان",
      "تمرین مسئولیت‌پذیری و کار گروهی",
    ],
  },
  {
    id: "farhad",
    name: "فرهاد",
    image: "farhad-converted.jpg",
    graduated: false,
    role: "شاگرد ممتاز",
    bullets: [
      "قرارگرفتن در جمع شاگردان برتر لیسه",
      "پشتکار و تمرکز در مسیر یادگیری",
      "الهام‌بخش هم‌صنفان برای پیشرفت بیشتر",
    ],
  },
];

const Students = () => {
  const [view, setView] = useState("graduated");
  const visibleStudents = useMemo(
    () =>
      students.filter((student) =>
        view === "graduated" ? student.graduated : !student.graduated,
      ),
    [view],
  );
  const graduatedCount = students.filter((student) => student.graduated).length;
  const currentCount = students.length - graduatedCount;

  return (
    <div
      dir="rtl"
      lang="fa"
      className="relative min-h-screen overflow-x-clip bg-[#fffaf7] text-[#17233d]"
    >
      <Navbar activePage="students" />

      <main>
        <section className="relative overflow-hidden pb-14 pt-14 sm:pb-20 sm:pt-20">
          <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-[#ffd7c4]/70 blur-3xl" />
          <div className="absolute -right-24 top-20 h-80 w-80 rounded-full bg-[#d8eeee]/80 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 xl:px-12 2xl:px-16">
            <div className="grid items-end gap-10 lg:grid-cols-[1fr_.75fr]">
              <div>
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#ff6551]/20 bg-white/75 px-4 py-2 text-xs font-black text-[#ff6551] shadow-sm">
                  <Sparkles className="h-4 w-4" /> چهره‌های اتحاد
                </div>
                <h1 className="max-w-3xl text-4xl font-black leading-[1.25] tracking-tight sm:text-5xl lg:text-6xl">
                  شاگردان ما،{" "}
                  <span className="text-[#ff6551]">داستان‌های واقعی</span> رشد
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-8 text-[#5e6676] sm:text-lg">
                  هر شاگرد یک مسیر منحصربه‌فرد دارد؛ بعضی‌ها به دانشگاه و بازار
                  کار رسیده‌اند و بعضی‌ها هنوز در حال ساختن فصل بعدی داستان خود
                  هستند.
                </p>
              </div>
              <div className="rounded-[28px] border border-[#17233d]/10 bg-white/75 p-5 shadow-xl shadow-[#17233d]/5 backdrop-blur-sm">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-black text-[#ff6551]">
                      جامعه شاگردان
                    </p>
                    <p className="mt-2 text-3xl font-black">
                      {students.length} مسیر الهام‌بخش
                    </p>
                  </div>
                  <Users className="h-9 w-9 text-[#ff6551]" />
                </div>
                <div className="mt-5 flex gap-2 text-xs font-bold text-[#5e6676]">
                  <span className="rounded-full bg-[#fff0eb] px-3 py-2">
                    {graduatedCount} فارغ‌التحصیل
                  </span>
                  <span className="rounded-full bg-[#eefafa] px-3 py-2">
                    {currentCount} شاگرد فعلی
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-12 flex flex-col gap-4 rounded-[28px] border border-[#17233d]/10 bg-[#17233d] p-4 text-white shadow-2xl shadow-[#17233d]/10 sm:flex-row sm:items-center sm:justify-between sm:p-5">
              <div>
                <p className="text-xs font-black text-[#ffb09f]">انتخاب کنید</p>
                <h2 className="mt-1 text-xl font-black">
                  کدام بخش از جامعه شاگردان را می‌بینید؟
                </h2>
              </div>
              <div
                className="grid grid-cols-2 rounded-2xl bg-white/10 p-1.5 sm:min-w-[350px]"
                role="tablist"
                aria-label="دسته‌بندی شاگردان"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={view === "graduated"}
                  onClick={() => setView("graduated")}
                  className={`rounded-xl px-4 py-3 text-sm font-black transition ${view === "graduated" ? "bg-[#ff6551] text-white shadow-lg" : "text-white/65 hover:text-white"}`}
                >
                  فارغ‌التحصیلان
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={view === "current"}
                  onClick={() => setView("current")}
                  className={`rounded-xl px-4 py-3 text-sm font-black transition ${view === "current" ? "bg-[#b8e876] text-[#17233d] shadow-lg" : "text-white/65 hover:text-white"}`}
                >
                  شاگردان فعلی
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="pb-20 lg:pb-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 xl:px-12 2xl:px-16">
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <p className="text-sm font-black text-[#ff6551]">
                  {view === "graduated"
                    ? "مسیرهای ادامه‌یافته"
                    : "نسل در حال رشد"}
                </p>
                <h2 className="mt-2 text-3xl font-black sm:text-4xl">
                  {view === "graduated"
                    ? "از اتحاد تا آینده"
                    : "امروز یاد می‌گیرند، فردا می‌سازند"}
                </h2>
              </div>
              <span className="hidden rounded-full bg-white px-4 py-2 text-xs font-black text-[#5e6676] shadow-sm sm:inline-flex">
                {visibleStudents.length} نفر
              </span>
            </div>

            <div className="grid gap-6">
              {visibleStudents.map((student, index) => (
                <article
                  key={student.id}
                  className="group relative overflow-hidden rounded-[32px] border border-[#17233d]/10 bg-white p-6 shadow-[0_16px_45px_rgba(23,35,61,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(23,35,61,0.14)] sm:p-8"
                >
                  <div
                    className={`absolute inset-x-0 top-0 h-2 ${student.graduated ? "bg-[#ff6551]" : "bg-[#b8e876]"}`}
                  />
                  <div
                    className={`flex flex-col justify-center gap-8 sm:min-h-[320px] sm:gap-0 ${index % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"}`}
                  >
                    <div
                      className={`relative flex w-full shrink-0 items-center justify-center sm:w-1/2 ${index % 2 === 0 ? "sm:-translate-x-1/4" : "sm:translate-x-1/4"}`}
                    >
                      <div
                        className={`flex h-44 w-44 items-center justify-center rounded-full p-1.5 sm:h-52 sm:w-52 ${student.graduated ? "bg-[#ffdfd7]" : "bg-[#e5f5d5]"}`}
                      >
                        <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-[#f3ebe6] text-3xl font-black text-[#ff6551]">
                          <img
                            src={`/our students/${student.image}`}
                            alt={`تصویر ${student.name}`}
                            className={`h-full w-full object-cover transition duration-300 ${student.id === "farhad" ? "scale-[1.45] -translate-x-2 -translate-y-2" : student.id === "sayeed-mahdi" ? "scale-125" : "scale-110"}`}
                            onError={(event) => {
                              event.currentTarget.style.display = "none";
                            }}
                          />
                          <span aria-hidden="true">
                            {student.name.slice(0, 1)}
                          </span>
                        </div>
                      </div>
                      <span
                        className={`absolute -bottom-2 right-1/2 translate-x-1/2 whitespace-nowrap rounded-full px-3 py-1.5 text-[10px] font-black shadow-sm ${student.graduated ? "bg-[#ff6551] text-white" : "bg-[#b8e876] text-[#17233d]"}`}
                      >
                        {student.graduated ? "فارغ‌التحصیل" : "شاگرد فعلی"}
                      </span>
                    </div>
                    <div
                      className={`flex w-full flex-col items-center justify-center text-center sm:w-1/2 ${index % 2 === 0 ? "sm:translate-x-1/4" : "sm:-translate-x-1/4"}`}
                    >
                      <p className="text-xs font-black text-[#ff6551]">
                        {student.graduated ? "داستان موفقیت" : "در مسیر رشد"}
                      </p>
                      <h3 className="mt-2 text-2xl font-black">
                        {student.name}
                      </h3>
                      <p className="mt-2 text-sm font-bold text-[#5e6676]">
                        {student.role}
                      </p>
                      <div className="my-5 h-px bg-[#17233d]/10" />
                      <ul className="w-full max-w-md space-y-3 text-center text-sm leading-6 text-[#5e6676]">
                        {student.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start justify-center gap-2"
                          >
                            <CheckCircle2
                              className={`mt-1 h-4 w-4 shrink-0 ${student.graduated ? "text-[#ff6551]" : "text-[#76a94d]"}`}
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-[28px] bg-[#f4e7d9] p-6 text-center sm:flex-row sm:text-right sm:p-8">
              <div>
                <p className="text-sm font-black text-[#ff6551]">
                  هر مسیر ارزشمند است
                </p>
                <p className="mt-2 text-lg font-black leading-8">
                  ما به تلاش امروز شاگردان و موفقیت فردای آنان افتخار می‌کنیم.
                </p>
              </div>
              <GraduationCap className="h-12 w-12 shrink-0 text-[#ff6551]" />
            </div>
          </div>
        </section>
      </main>
      <div className="fixed bottom-4 left-4 z-[70] rounded-full border border-sky-200/50 bg-blue-500/70 px-4 py-2 text-xs font-bold text-blue-100 shadow-[0_0_1.5rem_rgba(37,99,235,0.35)] backdrop-blur-md sm:bottom-5 sm:left-5 sm:px-5 sm:py-2.5 sm:text-sm">
        Built with love By Amir Hussain
      </div>
    </div>
  );
};

export default Students;
