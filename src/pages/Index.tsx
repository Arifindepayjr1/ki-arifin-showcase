import { useState } from "react";
import { Hero } from "../components/Hero";
import { Reveal, Scene } from "../components/Motion";
import { Poster } from "../components/Poster";
import { Stack, Tech } from "../components/Tech";
import { education, merl, profile, skills, softSkills, work } from "../data/profile";
import avatar from "../assets/avatar.jpg";
import block from "../assets/art/block.webp";
import cine from "../assets/art/cine.webp";
import food from "../assets/art/food.webp";
import lab from "../assets/art/lab.webp";
import night from "../assets/art/night.webp";
import room from "../assets/art/room.webp";
import sea from "../assets/art/sea.webp";
import sky from "../assets/art/sky.webp";

const [tms, codify, nham, blue] = ["tms", "codify", "nham", "blue"].map((id) => work.find((w) => w.id === id)!);
const when = (period: string) => period.replace("–", "to");
const Links = ({ of }: { of: (typeof work)[number] }) => (
  <p className="mt-5 flex flex-wrap gap-x-7">{of.links.map((l) => <a key={l.href} href={l.href} className="link">{l.label}</a>)}</p>
);

const Index = () => {
  const [grain, setGrain] = useState(true);
  return (
    <div className="relative overflow-x-clip">
      <Hero />
      <main>
        <section id="about" className="bg-cream">
          <div className="relative h-[clamp(380px,52vw,760px)]"><Scene src={room} alt="A computer room at sunset, with code on an old CRT monitor" position="78% 50%" /></div>
          <div className="wrap spread !items-start pb-20">
            <Reveal className="relative z-[1] -mt-[190px] md:col-span-5">
              <img src={avatar} alt="Ki Arifin" width={960} height={1280} className="aspect-[4/5] w-full border-[12px] border-b-[54px] border-ivory object-cover shadow-[0_20px_34px_#15183a77]" />
              <p className="absolute bottom-[10px] left-6 font-hand text-[25px] leading-tight">Ki Arifin, Phnom Penh</p>
            </Reveal>
            <Reveal className="md:col-span-6 md:col-start-7 md:pt-14">
              <h2 className="text-[clamp(44px,6vw,84px)]">Behind the screen</h2>
              <p className="my-6 text-xl leading-relaxed">I'm a full stack developer with hands-on experience building web and mobile applications with React, Flutter and Node.js. On the backend I work with NestJS, TypeScript, REST APIs and PostgreSQL, usually inside Docker.</p>
              <p className="text-xl leading-relaxed">I care about clean code that the next person can read. I speak Khmer and English, and I'm open to work.</p>
              <a className="link mt-5" href={profile.cv}>Read my CV</a>
            </Reveal>
          </div>
        </section>
        <div className="film" aria-hidden="true" />

        <section id="projects" className="bg-haze py-20">
          <div className="wrap spread">
            <Reveal className="md:col-span-5"><Poster src={sea} alt="Painted poster: a student looks out to sea under a huge summer cloud" episode="第一話" title="青い水平線" /></Reveal>
            <Reveal className="md:col-span-7">
              <h2 className="relative text-[clamp(58px,9.4vw,134px)] !leading-[.9] text-[#fff8e6] [text-shadow:3px_3px_0_#1d2345] md:-ml-[.2em]">Blue<br />Horizon</h2>
              <div className="md:pl-10">
                <p className="note mb-2 mt-6">Episode 1, {when(blue.period)}</p>
                <p className="max-w-[520px] text-[19px]">A place to write and share stories, with posts, comments, likes and saved reading. I led the student team and worked across the full stack.</p>
                <Stack items={blue.stack} />
                <Links of={blue} />
                <img className="shot mt-7 max-w-[520px]" loading="lazy" width={1280} height={800} src="/work/blue-horizon.webp" alt="Blue Horizon's latest stories" />
              </div>
            </Reveal>
          </div>
        </section>

        <section className="bg-midnight py-24 text-ivory">
          <div className="wrap spread">
            <Reveal className="md:col-span-6">
              <p className="note text-gold">Episode 2, {when(codify.period)}</p>
              <h2 className="fringe mb-5 mt-1 text-[clamp(70px,11vw,156px)] !leading-none">Codify</h2>
              <p className="max-w-[520px] text-[22px] leading-normal">Night falls, and 300 student programs start at once. Each one waits its turn in a queue, then gets a small room of its own: an isolated Docker container.</p>
              <p className="mt-8 flex flex-wrap items-center gap-x-6">
                <b className="font-title text-[clamp(90px,11vw,150px)] font-extrabold leading-none text-gold">300+</b>
                <span className="max-w-[210px] font-hand text-[25px] leading-tight">code executions at the same time</span>
              </p>
              <Stack items={codify.stack} />
              <Links of={codify} />
              <img className="shot mt-7 max-w-[560px]" loading="lazy" width={2040} height={1515} src="/work/codify.webp" alt="The Codify code runner: a C program with 4 of 4 tests passed" />
              <p className="mt-4 max-w-[520px] text-[17px] leading-normal">I worked on the code runner in this team project, and built this page so you can try it. The first run can take a minute or two while the servers wake up.</p>
            </Reveal>
            <Reveal className="md:col-span-5 md:col-start-8"><Poster src={block} alt="Painted poster: an apartment block at night with 300 windows, many of them lit" episode="第二話" title="三百の窓" /></Reveal>
          </div>
        </section>

        <section className="bg-dusk py-20">
          <div className="wrap">
            <Reveal><h2 className="text-[clamp(66px,13vw,186px)] !leading-[.95] text-[#fff4dc] [text-shadow:4px_4px_0_#8a3f4a]">Nham Nham</h2></Reveal>
            <div className="spread mt-9 !items-start">
              <Reveal className="md:col-span-5 md:col-start-2"><Poster src={food} alt="Painted poster: a food stall and delivery scooter under lanterns at dusk" episode="第三話" title="夕暮れの屋台" /></Reveal>
              <Reveal className="md:col-span-5 md:col-start-8 md:pt-12">
                <p className="note mb-2">Episode 3, {when(nham.period)}</p>
                <p className="text-xl leading-relaxed">Dinner, delivered. A halal food delivery app in Flutter: browse restaurants, customise a dish, order it, and look back at past meals. I led development and kept the team on schedule.</p>
                <Stack items={nham.stack} />
                <Links of={nham} />
                <div className="mt-8 grid grid-cols-3 items-start gap-3">
                  <img className="shot" loading="lazy" src="/work/nham-home.webp" alt="Nham Nham home screen" />
                  <img className="shot mt-7" loading="lazy" src="/work/nham-menu.webp" alt="A restaurant menu" />
                  <img className="shot mt-14" loading="lazy" src="/work/nham-orders.webp" alt="Past orders" />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="bg-[#b9aecb] py-20">
          <div className="wrap spread">
            <Reveal className="md:col-span-7">
              <h2 className="text-[clamp(56px,8.6vw,124px)] !leading-[.95] text-[#fff8e6] [text-shadow:3px_3px_0_#4b3a6b]">Merl 1<br />Jivit</h2>
              <p className="note mb-2 mt-6">Episode 4, January 2026</p>
              <p className="max-w-[560px] text-xl leading-relaxed">The lights go down. A movie browser for your phone: see what is popular, what is coming soon, or search for any title. More films load as you scroll. I built it on my own, with live data from TMDB.</p>
              <Stack items={merl.stack} />
              <Links of={merl} />
              <div className="mt-8 grid max-w-[600px] grid-cols-3 items-start gap-3">
                <img className="shot" loading="lazy" width={860} height={1720} src="/work/merl-popular.webp" alt="Popular films in Merl 1 Jivit" />
                <img className="shot mt-7" loading="lazy" width={860} height={1720} src="/work/merl-search.webp" alt="Search results for spider" />
                <img className="shot mt-14" loading="lazy" width={860} height={1720} src="/work/merl-upcoming.webp" alt="Upcoming films" />
              </div>
            </Reveal>
            <Reveal className="md:col-span-5"><Poster src={cine} alt="Painted poster: an audience in a red cinema watches a sunset on the big screen" episode="第四話" title="一生分の映画" /></Reveal>
          </div>
        </section>
        <div className="film" aria-hidden="true" />

        <section id="experience" className="bg-night pb-20 text-ivory">
          <div className="relative h-[clamp(440px,50vw,740px)]">
            <Scene src={lab} alt="A training room at golden hour, with a row of old computers under tall windows" />
            <div className="absolute inset-0 bg-[linear-gradient(#15183a00_28%,#15183ae6_72%,#15183a)]" />
            <span lang="ja" aria-hidden="true" className="vertical absolute right-[clamp(20px,5vw,80px)] top-10 font-title text-[clamp(40px,5vw,72px)] font-extrabold leading-none text-[#fff4dc] [text-shadow:3px_3px_0_#1d2345]">研修の夏</span>
          </div>
          <div className="wrap spread -mt-[150px] !items-end">
            <Reveal className="md:col-span-7">
              <p className="note text-gold">The feature film, {when(tms.period)}</p>
              <h2 className="fringe mb-6 mt-2 text-[clamp(42px,6.4vw,92px)]">A summer at CamCyber</h2>
              <p className="max-w-[600px] text-xl leading-relaxed">As an intern on the Training Management System, I built the backend of the CV module. Trainees fill in their education, experience and skills, then export a finished PDF in two languages.</p>
              <Stack items={tms.stack} />
              <Links of={tms} />
            </Reveal>
            <Reveal className="md:col-span-5"><img className="shot border-8 border-ivory" loading="lazy" width={1280} height={800} src="/work/tms.webp" alt="CamCyber Training Management System sign-in page" /></Reveal>
          </div>
        </section>

        <section id="education" className="relative py-24 text-center text-[#fff4dc]">
          <Scene src={sky} position="20% 0" />
          <div className="absolute inset-0 bg-[#1d234599]" />
          <Reveal className="wrap">
            <p className="font-hand text-[28px]">Meanwhile, at school</p>
            <h2 className="mx-auto mb-5 mt-2 max-w-[980px] text-[clamp(38px,5.8vw,82px)]">{education.school.replace(/ \(.*/, "")}</h2>
            <p className="text-[21px] font-bold">Bachelor's degree in Computer Science, majoring in Software Engineering<br />2024 to present</p>
          </Reveal>
        </section>

        <section id="skills" className="bg-night pb-10 pt-20 text-ivory">
          <div className="wrap !max-w-[1160px]">
            <Reveal><h2 className="mb-10 text-center text-[clamp(44px,6vw,80px)]">Staff and cast</h2></Reveal>
            <dl>
              {skills.map(([group, items]) => (
                <Reveal key={group} className="grid gap-x-10 gap-y-3 py-5 sm:grid-cols-[170px_1fr]">
                  <dt className="text-lg leading-8 text-rose sm:text-right">{group}</dt>
                  <dd><ul className="flex flex-wrap gap-x-8 gap-y-4">{items.flatMap((i) => i.split(" & ")).map((i) => <Tech key={i} name={i} large />)}</ul></dd>
                </Reveal>
              ))}
              <Reveal className="grid gap-x-10 gap-y-3 py-5 sm:grid-cols-[170px_1fr]">
                <dt className="text-lg leading-8 text-rose sm:text-right">On set</dt>
                <dd className="font-title text-[22px] font-semibold leading-8">{softSkills.join(", ")}</dd>
              </Reveal>
            </dl>
          </div>
        </section>
      </main>

      <footer id="contact" className="relative flex min-h-[700px] items-center bg-night text-ivory">
        <Scene src={night} position="70% 100%" />
        <div className="absolute inset-0 bg-[linear-gradient(#15183a,#15183a00_22%),linear-gradient(90deg,#131737f2_30%,#13173700_85%)]" />
        <div className="wrap flex items-center gap-[clamp(20px,5vw,70px)]">
          <span lang="ja" aria-hidden="true" className="vertical fringe shrink-0 font-title text-[clamp(64px,12vw,170px)] font-extrabold leading-none">つづく</span>
          <Reveal className="min-w-0">
            <h2 className="mb-5 text-[clamp(36px,5.6vw,76px)]">To be continued, with you?</h2>
            <p className="text-[clamp(16px,2vw,23px)] font-bold leading-[1.9] [overflow-wrap:anywhere]">
              <a className="underline underline-offset-4" href={`mailto:${profile.email}`}>{profile.email}</a><br />
              <a href={`tel:${profile.phone.replace(/ /g, "")}`}>{profile.phone}</a><br />
              <a className="underline underline-offset-4" href={profile.github}>{profile.github.replace("https://", "")}</a>
            </p>
            <a className="cta mt-5" href={`mailto:${profile.email}`}>Write to me</a>
          </Reveal>
        </div>
      </footer>

      {grain && <div aria-hidden="true" className="scanlines pointer-events-none fixed inset-0 z-30 opacity-40" />}
      <button type="button" aria-pressed={grain} onClick={() => setGrain(!grain)} className="note absolute bottom-4 right-4 z-40 min-h-[46px] border border-ivory bg-night px-4 text-ivory hover:bg-midnight">Film grain: {grain ? "on" : "off"}</button>
    </div>
  );
};

export default Index;
