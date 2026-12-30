import "./App.css";
import Hero, { Navbar } from "./Pages/Hero";
import Part from "./Pages/Part";
import Quality from "./Pages/Quality";
import Partners from "./Pages/Partners";
import WeOffer from "./Pages/WeOffer";
import Games from "./Pages/Games/Index";
import AboutUs from "./Pages/AboutUs";

function App() {
  const isAboutPage = window.location.pathname.replace(/\/$/, "") === "/about-us";

  if (isAboutPage) {
    return <AboutUs />;
  }

  return (
    <div className="relative isolate">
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
    </div>
  );
}

export default App;
