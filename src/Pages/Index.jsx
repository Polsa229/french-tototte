import NavbarSection from "../Components/Navbar";
import HeroSection from "../Components/HeroSection";
import FooterSection from "../Components/Footer";
import BackToTop from "../Components/BackToTop";

function Index() {
  return (
    <div className="relative bg-background max-w-[1920px] mx-auto text-light flex flex-col min-h-screen overflow-hidden">
      <NavbarSection />

      <div id="accueil" className="">
        <HeroSection />
      </div>

      <div id="bento" className="">
        <HeroSection />
      </div>

      <div id="footer" className="">
        <FooterSection />
      </div>

      <BackToTop className="" />
    </div>
  );
}

export default Index;
