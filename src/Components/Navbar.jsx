import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Icon from "../assets/Icon.svg";
import AcheterButton from "./AcheterButton";

const NavbarSection = () => {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
      const handleScroll = () => {
        console.log(window.scrollY);
      setScrolled(window.scrollY > 100);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 z-50 w-full backdrop-blur-sm  transition-all duration-300 ease-in-out ${
        scrolled ? "" : ""
      }`}
    >
      <div
        className={`flex container ${
          scrolled ? "justify-end gap-[8px] " : "justify-between"
        } items-center px-6 py-4`}
      >
        <div className="text-lg font-bold flex-1 ">
          {!scrolled ? (
            <img src={Icon} alt="" className="h-[32px] w-[32px] " />
          ) : (
            <h1 className="text-primary md:text-[27.22px] md:font-[400] md:leading-[41.19px] text-center font-tartuffo">
              the french tototte
            </h1>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <div className="">
          <AcheterButton navigate={navigate} />
        </div>
      </div>
    </nav>
  );
};

export default NavbarSection;
