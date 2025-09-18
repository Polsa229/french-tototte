import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";
import { useInView } from "react-intersection-observer";

export default function SectionEndButton({ navigate , buttonText="découvrir"}) {
  const controls = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: true });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [inView, controls]);

  const handleClick = () => {
    const target = document.getElementById("Bento03");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.button
      ref={ref}
      onClick={handleClick}
      initial="hidden"
      animate={controls}
      variants={{
        hidden: {},
        visible: {},
      }}
      className="relative mix-blend-darken px-6 py-4 gap-2
        text-center text-[15px] leading-[41.19px] font-[500] font-[Gustavo] border-0
        transition-transform duration-[900ms] ease-in-out"
    >
      
{buttonText}
      {/* Underline animée */}
      <motion.span
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.9, ease: "easeInOut" }}
        className="absolute bottom-0 left-1/2 w-full h-[2px] bg-primary origin-center"
      />
    </motion.button>
  );
}
