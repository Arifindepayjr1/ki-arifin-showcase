/** A painted episode poster with its Japanese title set vertically. */
export const Poster = ({ src, alt, episode, title }: { src: string; alt: string; episode: string; title: string }) => (
  <div className="group relative aspect-[10/13] overflow-hidden border-[12px] border-ivory shadow-[0_24px_40px_8px_#15183a77]">
    <img src={src} alt={alt} loading="lazy" width={968} height={1268} className="h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-105" />
    <span lang="ja" className="vertical absolute left-5 top-6 bg-seal px-2 py-3 font-title text-[22px] font-extrabold leading-none text-ivory">{episode}</span>
    <span lang="ja" className="vertical absolute right-5 top-6 font-title text-[clamp(34px,4vw,54px)] font-extrabold leading-tight text-ivory [text-shadow:2px_2px_0_#1d2345,-1px_0_#d98a96]">{title}</span>
  </div>
);
