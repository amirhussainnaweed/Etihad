import { useEffect, useState } from "react";
import { ArrowLeft, Menu, X } from "lucide-react";

export const Navbar = ({ activePage = "home" }) => {
  const [show, setShow] = useState(false);
  const isHome = activePage === "home";
  const joinHref = isHome ? "/about-us#admissions" : "#admissions";
  const navigationItems = [
    { label: "خانه", href: isHome ? "#home" : "/#home" },
    { label: "درباره ما", href: "/about-us" },
    { label: "شاگردان ما", href: "/students" },
    { label: "فعالیت ها", href: isHome ? "#activities" : "/#activities" },
  ];

  useEffect(() => {
    document.body.style.overflow = show ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [show]);

  const closeMenu = () => setShow(false);

  return (
    <>
      <div
        className={`fixed inset-0 z-[1001] bg-[#10233d]/45 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          show
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        onClick={closeMenu}
      />

      <header
        dir="rtl"
        lang="fa"
        className="sticky top-0 z-[1002] border-b border-[#17233d]/10 bg-[#fffaf7]/90 shadow-sm backdrop-blur-xl"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-3.5 sm:px-8 lg:px-10 xl:px-12 2xl:px-16">
          <a href="/" className="flex shrink-0 items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FF6551] text-lg font-black text-white shadow-lg shadow-[#FF6551]/20">
              ات
            </span>
            <span>
              <span className="block text-[10px] font-black tracking-[0.2em] text-[#FF6551]">
                ETIHAD SCHOOL
              </span>
              <span className="block text-base font-black text-[#17233d] sm:text-lg">
                لیسه عالی اتحاد
              </span>
            </span>
          </a>

          <nav
            className="hidden items-center gap-7 text-sm font-bold text-[#5e6676] lg:flex"
            aria-label="ناوبری اصلی"
          >
            {navigationItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`transition hover:text-[#FF6551] ${
                  (activePage === "home" && item.label === "خانه") ||
                  (activePage === "about" && item.label === "درباره ما") ||
                  (activePage === "students" && item.label === "شاگردان ما")
                    ? "text-[#FF6551]"
                    : ""
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              className="hidden rounded-full px-3 py-2 text-sm font-black text-[#FF6551] transition hover:bg-[#fff0eb] sm:block"
            >
              ورود
            </button>
            <a
              href={joinHref}
              className="hidden items-center rounded-full bg-[#17233d] px-5 py-3 text-xs font-black text-white transition hover:-translate-y-0.5 hover:bg-[#FF6551] sm:inline-flex"
            >
              پیوستن با ما
            </a>
            <button
              type="button"
              onClick={() => setShow((current) => !current)}
              aria-label={show ? "بستن منو" : "باز کردن منو"}
              aria-expanded={show}
              className={`relative z-[1001] flex h-11 w-11 items-center justify-center rounded-2xl border border-[#17233d]/10 bg-white/80 text-[#17233d] shadow-sm transition-all duration-200 hover:border-[#FF6551] hover:text-[#FF6551] lg:hidden ${show ? "pointer-events-none opacity-0" : "opacity-100"}`}
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      <aside
        dir="rtl"
        aria-label="منوی موبایل"
        aria-hidden={!show}
        className={`fixed inset-y-0 right-0 z-[1003] flex w-[min(88vw,380px)] flex-col bg-white p-6 text-[#26335D] shadow-[-18px_0_50px_rgba(16,35,61,0.22)] transition-transform duration-300 ease-out lg:hidden sm:p-8 ${show ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between border-b border-slate-100 pb-6">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-[#FF6551]">
              ETIHAD SCHOOL
            </p>
            <h2 className="mt-1 text-xl font-black">لیسه عالی اتحاد</h2>
          </div>
          <button
            type="button"
            onClick={closeMenu}
            aria-label="بستن منو"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-[#26335D] transition hover:bg-[#ffebe7] hover:text-[#FF6551]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="pt-8">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
            دسترسی سریع
          </p>
          <nav>
            <ul className="space-y-2">
              {navigationItems.map((item, index) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={closeMenu}
                    className="group flex items-center justify-between rounded-2xl px-4 py-4 text-base font-bold text-slate-600 transition hover:bg-[#fff1ed] hover:text-[#FF6551]"
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-xs font-black text-[#FF6551]/60">{`۰${index + 1}`}</span>
                      {item.label}
                    </span>
                    <ArrowLeft className="h-4 w-4 transition duration-300 group-hover:-translate-x-1" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-auto rounded-[26px] bg-[#26335D] p-5 text-white shadow-xl shadow-[#26335D]/20">
          <p className="text-sm leading-7 text-slate-200">
            برای ساختن آینده‌ای روشن، همین امروز با ما همراه شوید.
          </p>
          <a
            href={joinHref}
            onClick={closeMenu}
            className="mt-4 flex min-h-12 w-full items-center justify-center rounded-full bg-[#FF6551] px-5 text-sm font-black transition hover:bg-[#ff7967]"
          >
            پیوستن با ما
          </a>
        </div>
      </aside>
    </>
  );
};

const Hero = () => (
  <div id="home" dir="rtl" lang="fa" className="relative h-auto">
    <section className="relative">
      <div className="relative z-10">
        <section className="relative mx-auto flex max-w-7xl flex-col items-center gap-5 px-5 pb-12 pt-12 sm:px-8 lg:flex-row lg:items-start lg:justify-between lg:px-10 lg:pb-14 xl:px-12 2xl:px-16">
          <div className="mt-[20px] flex w-full max-w-[460px] flex-col gap-6 lg:mt-0 lg:max-w-[540px] lg:gap-7 xl:max-w-[660px]">
            <p className="text-[16px] font-bold leading-[144%] tracking-[0.1px] text-[#FF6551] md:text-[18px]">
              برای آینده بهتر
            </p>
            <h2 className="text-[42px] font-bold leading-[1.25] tracking-[0.2px] md:text-[50px] lg:text-[46px] xl:text-[52px]">
              برنامه های با کیفیت
            </h2>
            <p className="text-[18px] font-normal leading-7 tracking-[0.2px] md:text-[20px]">
              اینجا هر روز فرصت ها جدید <br /> برای یادگیری بهتر فراهم میشود
            </p>
            <div className="flex gap-2">
              <button className="w-[120px] rounded-[5px] bg-[#FF6551] px-4 py-2 text-[16px] font-bold text-white">
                ثبت نام
              </button>
              <button className="w-[120px] rounded-[5px] border border-[#FF6551] px-4 py-2 text-[16px] font-bold text-[#FF6551]">
                بیشتر بدانید
              </button>
            </div>
          </div>
          <div className="flex w-full justify-center lg:w-auto">
            <img
              src="/pic.png"
              alt=""
              className="h-auto w-full max-w-[430px] object-contain lg:h-[60svh] lg:max-h-[500px] lg:w-auto lg:max-w-[44vw]"
            />
          </div>
        </section>
      </div>
    </section>
    <div className="absolute left-0 top-0 z-0 hidden xl:block xl:w-[460px] 2xl:w-[620px]">
      <img src="/bg-blue.png" alt="" />
    </div>
    <div className="absolute right-0 top-0 z-0 hidden xl:block xl:w-[60px] 2xl:w-[130px]">
      <img src="/leftDesign.png" alt="" />
    </div>
  </div>
);

export default Hero;
