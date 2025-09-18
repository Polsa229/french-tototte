// @flow strict

import React from "react";
import { scrollToSection } from "../functions/scrollingFunctions";

function AcheterButton({ navigate }) {
  return (
    <button
      onClick={() => scrollToSection(navigate, "/", "buy")}
      className=" mix-blend-multiply
               bg-primary text-center text-[15px] leading-[15px] font-[500] font-Gustavo
               px-6 py-4 rounded-md flex items-center justify-center gap-2
               transition-transform duration-[2000ms] ease-in-out hover:scale-105 text-[#FAF6F3]"
    >
      Acheter
    </button>
  );
}

export default AcheterButton;
