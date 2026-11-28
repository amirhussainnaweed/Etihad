import { useEffect, useState } from "react";
import { ArrowLeft, Menu, X } from "lucide-react";

const Hero = ({ onMenuToggle }) => {
  const [show, setShow] = useState(false);
  const handleMenuToggle = () => {
    const newShow = !show;
    setShow(newShow);
    onMenuToggle(newShow);
  };

  const closeMenu = () => {
    setShow(false);
    onMenuToggle(false);
  };

  useEffect(() => {
    document.body.style.overflow = show ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [show]);

  const navigationItems = [
    { label: "خانه", href: "#home" },
    { label: "درباره ما", href: "#about" },
    { label: "شاگردان ما", href: "#students" },
    { label: "فعالیت ها", href: "#activities" },
  ];

  return (
    <div dir="rtl" lang="fa" className="relative h-auto">
      <section className="relative">
        <div
          className={`fixed inset-0 z-[1001] bg-[#10233d]/45 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
            show
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }`}
          onClick={closeMenu}
        ></div>

        <div className="fixed inset-x-0 top-0 z-[1002] border-b border-slate-200/70 bg-white/80 shadow-sm backdrop-blur-xl">
          <div className="flex items-center justify-between mx-auto max-w-7xl px-5 py-4 sm:px-8 lg:px-10 xl:px-12 2xl:px-16 lg:py-5">
          <div className="justify-between items-center gap-20 hidden lg:flex">
            <ul className="font-bold text-[14px] leading-[24px] tracking-[0.2px] text-[#737373] flex gap-6">
              <li>
                <a href="">خانه</a>
              </li>
              <li>
                <a href="">درباره ما</a>
              </li>
              <li>
                <a href="">شاگردان ما</a>
              </li>
              <li>
                <a href="">فعالیت ها</a>
              </li>
            </ul>
            <h1 className="font-bold text-[24px] leading-[32px] tracking-[0.1px]">
              لیسه عالی اتحاد
            </h1>
          </div>
          <div className="flex justify-between gap-8">
            <button className="cursor-pointer font-bold leading-5 tracking-[0.2px] text-[16px] text-[#FF6551]">
              ورود
            </button>
            <button className="cursor-pointer rounded-md w-[137px] h-[52px] bg-[#FF6551] font-bold leading-5 tracking-[0.2px] text-[16px] text-white">
              پیوستن با ما
            </button>
          </div>

          <div className="block lg:hidden">
            <button
              type="button"
              onClick={handleMenuToggle}
              aria-label={show ? "بستن منو" : "باز کردن منو"}
              aria-expanded={show}
              tabIndex={show ? -1 : 0}
              className={`relative z-[1001] flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white/80 text-[#26335D] shadow-sm backdrop-blur-sm transition-all duration-200 hover:border-[#FF6551] hover:text-[#FF6551] ${
                show ? "pointer-events-none opacity-0" : "opacity-100"
              }`}
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
          </div>
        </div>

        {/* ===============================================Hero main section=============================================== */}

        <div className="relative z-10">
          <section className="relative flex gap-5 flex-col lg:flex-row lg:justify-between items-center lg:items-start mx-auto px-5 sm:px-8 lg:px-10 xl:px-12 2xl:px-16 pt-28 lg:pt-24 xl:pt-28 pb-12 lg:pb-14 max-w-7xl">
            <div className="flex flex-col gap-6 lg:gap-7 w-full max-w-[460px] lg:max-w-[540px] xl:max-w-[660px] mt-[20px] lg:mt-0">
              <p className="text-[#FF6551] font-bold text-[16px] md:text-[18px] leading-[144%] tracking-[0.1px]">
                برای آینده بهتر
              </p>
              <h2 className="font-bold text-[42px] md:text-[50px] lg:text-[46px] xl:text-[52px] leading-[1.25] tracking-[0.2px]">
                برنامه های با کیفیت
              </h2>
              <p className="font-normal text-[18px] md:text-[20px] leading-7 tracking-[0.2px]">
                اینجا هر روز فرصت ها جدید <br /> برای یادگیری بهتر فراهم میشود
              </p>
              <div className="flex gap-2">
                <button className="font-bold text-[16px] px-4 py-2 text-white bg-[#FF6551] rounded-[5px] w-[120px]">
                  ثبت نام
                </button>
                <button className="font-bold text-[16px] px-4 py-2 text-[#FF6551] border border-[#FF6551] rounded-[5px] w-[120px]">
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

        <aside
          aria-label="منوی موبایل"
          aria-hidden={!show}
          className={`fixed inset-y-0 right-0 z-[1003] flex w-[min(88vw,380px)] flex-col bg-white p-6 text-[#26335D] shadow-[-18px_0_50px_rgba(16,35,61,0.22)] transition-transform duration-300 ease-out lg:hidden sm:p-8 ${
            show ? "translate-x-0" : "translate-x-full"
          }`}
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
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={closeMenu}
                      className="group flex items-center justify-between rounded-2xl px-4 py-4 text-base font-bold text-slate-600 transition hover:bg-[#fff1ed] hover:text-[#FF6551]"
                    >
                      <span className="flex items-center gap-3">
                        <span className="text-xs font-black text-[#FF6551]/60">
                          {`۰${index + 1}`}
                        </span>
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
            <button
              type="button"
              onClick={closeMenu}
              className="mt-4 flex min-h-12 w-full items-center justify-center rounded-full bg-[#FF6551] px-5 text-sm font-black transition hover:bg-[#ff7967]"
            >
              پیوستن با ما
            </button>
          </div>
        </aside>
      </section>
      <div className="absolute top-0 left-0 hidden xl:block xl:w-[460px] 2xl:w-[620px] z-0">
        <img src="/bg-blue.png" alt="" />
      </div>
      <div className="absolute top-0 right-0 hidden xl:block xl:w-[60px] 2xl:w-[130px] z-0">
        <img src="/leftDesign.png" alt="" />
      </div>
    </div>
  );
};

export default Hero;
