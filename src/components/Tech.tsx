import { logos } from "../data/logos";

/** A tool's logo and name. Tools without an official logo show the name alone. */
export const Tech = ({ name, large }: { name: string; large?: boolean }) => {
  const logo = logos[name];
  return (
    <li className={large ? "flex items-center gap-3 font-title text-[22px] font-semibold leading-tight" : "note flex items-center gap-2"}>
      {logo && (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className={large ? "h-8 w-8 shrink-0" : "h-5 w-5 shrink-0"}
          fill={large ? logo.color : "currentColor"}
        >
          <path d={logo.path} />
        </svg>
      )}
      {name}
    </li>
  );
};

export const Stack = ({ items }: { items: string[] }) => (
  <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2" aria-label="Built with">
    {items.map((name) => <Tech key={name} name={name} />)}
  </ul>
);
