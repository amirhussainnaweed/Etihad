import "./App.css";
import Hero, { Navbar } from "./Pages/Hero";
import Part from "./Pages/Part";
import Quality from "./Pages/Quality";
import Partners from "./Pages/Partners";
import WeOffer from "./Pages/WeOffer";
import Games from "./Pages/Games/Index";
import AboutUs from "./Pages/AboutUs";
import Students from "./Pages/Students";

function App() {
  const currentPath = window.location.pathname.replace(/\/$/, "");
  const isAboutPage = currentPath === "/about-us";
  const isStudentsPage = currentPath === "/students";

  if (isAboutPage) {
    return <AboutUs />;
  }

  if (isStudentsPage) {
    return <Students />;
  }

  return (
    <div dir="rtl" lang="fa" className="relative isolate">
      <Navbar activePage="home" />
      <div className="relative">
        <Hero />
      </div>
      <div className="-mt-10 lg:-mt-50 z-[20] relative">
        <Part />
      </div>
      <Quality />
      <Partners />
      <WeOffer />
      <Games />
      <div className="fixed bottom-4 left-4 z-[70] rounded-full border border-sky-200/50 bg-blue-500/70 px-4 py-2 text-xs font-bold text-blue-100 shadow-[0_0_1.5rem_rgba(37,99,235,0.35)] backdrop-blur-md sm:bottom-5 sm:left-5 sm:px-5 sm:py-2.5 sm:text-sm">
        Built with love By Amir Hussain
      </div>
    </div>
  );
}

export default App;
