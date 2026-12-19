import { education, languages, profile, skills, softSkills, work } from "../data/profile";
import "./cv.css";

// Print layout of the CV. public/Ki-Arifin-CV.pdf is this page saved as PDF.
const Cv = () => (
  <main className="cv">
    <header>
      <h1>{profile.name}</h1>
      <p className="title">{profile.role}</p>
      <p>
        <a href={`mailto:${profile.email}`}>{profile.email}</a> · {profile.phone} ·{" "}
        <a href={profile.github}>github.com/Arifindepayjr1</a>
        <br />{profile.address}
      </p>
    </header>
    <h2>About me</h2>
    <p>{profile.about.join(" ")}</p>
    <h2>Experience</h2>
    {work.map((w) => (
      <article key={w.id}>
        <h3>{w.title} <span>{w.period}</span></h3>
        <p className="title">{w.role} · {w.kind}</p>
        <ul>{w.points.map((p) => <li key={p}>{p}</li>)}</ul>
      </article>
    ))}
    <section>
      <h2>Technical skills</h2>
      {skills.map(([g, items]) => <p key={g}><b>{g}:</b> {items.join(", ")}</p>)}
      <p><b>Soft skills:</b> {softSkills.join(", ")}</p>
    </section>
    <section>
      <h2>Education</h2>
      <h3>{education.degree} <span>{education.period}</span></h3>
      <p>{education.major}, {education.school}</p>
    </section>
    <section>
      <h2>Languages</h2>
      <p>{languages.map(([n, l]) => `${n} (${l.toLowerCase()})`).join(", ")}</p>
    </section>
  </main>
);

export default Cv;
