import HeroVideo from "../assets/HeroVideo.mp4";
import France from "../assets/France.png";
import { useNavigate } from "react-router-dom";
import { scrollToSection } from "../functions/scrollingFunctions";
import { motion, useAnimation } from "framer-motion";

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="">
      <div className="relative flex-1 md:min-h-screen flex flex-col items-center justify-center overflow-hidden">
        <div
          className="absolute z-10 h-full w-full top-0 left-0"
          style={{
            //   background: "#fff",
            //   opacity: 0.1,
            background:
              "linear-gradient(180deg, #00000029 5%, #FFFFFF9D 100.65%)",
          }}
        />
        <video
          src={HeroVideo}
          autoPlay
          loop
          muted
          // playsInline
          className="hero-video min-w-[995.55px] md:min-w-[1920px] min-h-[560px] md:min-h-[1080px] absolute top-0 z-0"
          style={{
            objectFit: "cover",
          }}
        />

        <div className="hero-content flex justify-center w-full z-10 absolute bottom-0">
          <div className="flex flex-col items-center gap-4 w-[661px] ">
            <h1 className="sticky top-0 text-primary md:text-[27.22px] md:font-[400] md:leading-[41.19px] text-center font-tartuffo">
              the french tototte
            </h1>

            <img
              src={France}
              alt="France Flag"
              className="object-fit rounded-xl z-10 relative w-[full] h-[full] transition-opacity duration-1000 ease-in-out cursor-pointer"
            />
            <p className="font-tartuffo text-primary font-normal text-[80px] leading-[80px] text-center text-light/70 mt-2 ">
              pour ceux qui osent être différents
            </p>
          </div>
        </div>
      </div>
      <div className="w-full flex flex-col justify-center items-center gap-4 ">

      {/* <SectionEndButton navigate={navigate} /> */}
              
              <button
          onClick={() => SectionEndButton(navigate, "/", "bento")}
          className="mix-blend-darken px-6 py-4 gap-2
                 text-center text-[15px] leading-[41.19px] font-[500] font-[Gustavo] border-0
                 hover:border-b hover:border-b-primary 
                 transition-transform duration-[900ms] ease-in-out"
        >
          découvrir
        </button>
        
        <div
          className=""
          style={{
            background:
              "linear-gradient(180deg, #513E40 0%, rgba(183, 140, 145, 0) 100%)",
            width: 1,
            height: 400,
            angle: "0 deg",
            opacity: 1,
            top: "269px",
            left: "958.5px",
          }}
        />
      </div>
    </section>
  );
};

export default HeroSection;
