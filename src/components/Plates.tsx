// The picture pasted beside each ledger entry.
const Shot = ({ src, alt }: { src: string; alt: string }) => (
  <figure className="print">
    <img src={src} alt={alt} width={1280} height={800} loading="lazy" />
  </figure>
);

const phones = [
  ["nham-home", "Nham Nham home screen with categories and restaurants"],
  ["nham-menu", "Nham Nham restaurant menu"],
  ["nham-orders", "Nham Nham order history"],
];

const Phones = () => (
  <div className="phones">
    {phones.map(([file, alt]) => (
      <img key={file} src={`/work/${file}.webp`} alt={alt} width={412} height={892} loading="lazy" />
    ))}
  </div>
);

const steps = [
  ["Submission", "A student sends code"],
  ["BullMQ queue", "300+ jobs at once"],
  ["Docker sandbox", "Runs in an isolated container"],
  ["Result", "Test cases, returned as structured data"],
];

const JobSlip = () => (
  <figure className="slip">
    <figcaption>How a submission runs</figcaption>
    <ol>
      {steps.map(([title, note]) => (
        <li key={title}>
          <strong>{title}</strong>
          <span>{note}</span>
        </li>
      ))}
    </ol>
  </figure>
);

export const plates: Record<string, JSX.Element> = {
  tms: <Shot src="/work/tms.webp" alt="Sign-in page of the CamCyber Training Management System" />,
  codify: <JobSlip />,
  nham: <Phones />,
  blue: <Shot src="/work/blue-horizon.webp" alt="Blue Horizon's latest stories page" />,
};
