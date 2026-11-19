import { useState } from "react";
import "./App.css";
import Hero from "./Pages/Hero";
import Part from "./Pages/Part";
import Quality from "./Pages/Quality";
import Partners from "./Pages/Partners";
import WeOffer from "./Pages/WeOffer";
import Games from "./Pages/Games/Index";

function App() {
  const [showMenu, setShowMenu] = useState(false);
  return (
    <div className="relative">
      {/* <div
        className={`lg:hidden transition duration-1000 fixed inset-0 bg-black/30 backdrop-blur-sm z-[999] transition-opacity duration-300 ${
          showMenu
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      ></div> */}

      <div className="relative z-[30] lg:z-[10]">
        <Hero onMenuToggle={setShowMenu} />
      </div>
      <div className="-mt-10 lg:-mt-60 z-[20] relative">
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
