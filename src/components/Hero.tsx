import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { profile } from "../data/profile";
import city from "../assets/art/city.webp";
import clouds from "../assets/art/clouds.webp";
import front from "../assets/art/front.webp";
import sky from "../assets/art/sky.webp";
import train from "../assets/art/train.webp";

const scenes = [["About", "#about"], ["Projects", "#projects"], ["Experience", "#experience"], ["Skills", "#skills"], ["Contact", "#contact"]];

export const Hero = () => {
  const still = useReducedMotion();
  const { scrollY } = useScroll();
  const far = useTransform(scrollY, [0, 900], [0, still ? 0 : 130]);
  const mid = useTransform(scrollY, [0, 900], [0, still ? 0 : 60]);
  const layer = "absolute inset-0 h-full w-full";

  return (
    <>
      <div className="absolute inset-x-0 top-0 z-20 bg-night text-ivory md:fixed">
        <nav aria-label="Scenes" className="wrap flex flex-wrap items-center justify-between gap-x-6 py-2 font-bold">
          <a href="#top" lang="ja" aria-label="Ki Arifin, back to top" className="font-title text-[19px] font-extrabold leading-[38px]">キー・アリフィン</a>
          <span className="flex flex-wrap gap-x-[clamp(13px,2vw,26px)] text-[15px] leading-[38px] md:text-[17px]">
            {scenes.map(([label, href]) => <a key={href} href={href} className="decoration-2 underline-offset-[7px] hover:underline">{label}</a>)}
          </span>
        </nav>
      </div>
      <header id="top" className="relative flex h-[100svh] min-h-[660px] items-center overflow-hidden bg-dusk text-ivory">
        {/* One 16:9 stage keeps every painted layer aligned. On phones it slides so the student stays in frame. */}
        <div aria-hidden="true" className="absolute bottom-0 left-1/2 aspect-video w-[max(100vw,177.78svh,1174px)] -translate-x-[79%] lg:-translate-x-1/2">
          <motion.img src={sky} alt="" className={layer} style={{ y: far }} />
          <motion.div className={layer} style={{ y: mid }}><img src={clouds} alt="" className="absolute bottom-0 left-0 h-full w-[125%] max-w-none animate-drift" /></motion.div>
          <img src={city} alt="" className="absolute bottom-0 left-0 w-full" />
          <img src={train} alt="" className="absolute bottom-[14.2%] left-[8%] w-2/5 animate-train" />
          <img src={front} alt="" className={layer} />
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(100deg,#1d2345c8,#1d234590_36%,#1d234500_68%)]" />
        <div className="wrap pb-16 pt-24">
          <motion.h1
            className="fringe text-[clamp(82px,min(14.5vw,27svh),236px)] !leading-[.95]"
            initial={still ? false : { clipPath: "inset(-10% 100% -10% -5%)" }}
            animate={{ clipPath: "inset(-10% -5% -10% -5%)" }}
            transition={{ duration: 1.6, ease: [0.6, 0, 0.2, 1] }}
          >
            KI<br />ARIFIN
          </motion.h1>
          <motion.div initial={still ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, delay: still ? 0 : 1.1 }}>
            <p className="mt-4 font-title text-[clamp(24px,3vw,42px)] font-extrabold leading-tight">SOFTWARE ENGINEER</p>
            <p className="mt-3 max-w-[410px] text-[19px] font-bold [text-shadow:0_1px_8px_#1d2345]">I build web and mobile apps in {profile.location.split(",")[0]}, from the database to the last pixel on the screen.</p>
            <a href="#projects" className="cta mt-6">
              <svg aria-hidden="true" width="16" height="18" className="mr-3"><path d="M0 0l16 9-16 9z" fill="currentColor" /></svg>
              Start the film
            </a>
          </motion.div>
        </div>
      </header>
    </>
  );
};
