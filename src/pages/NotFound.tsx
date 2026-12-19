import night from "../assets/art/night.webp";

const NotFound = () => (
  <main className="relative flex min-h-screen items-center bg-night text-ivory">
    <img src={night} alt="" className="absolute inset-0 h-full w-full object-cover opacity-70" />
    <div className="wrap">
      <h1 className="fringe text-[clamp(52px,9vw,120px)]">This scene was cut</h1>
      <p className="my-5 text-xl">There is no page at this address.</p>
      <a className="cta" href="/">Back to the film</a>
    </div>
  </main>
);

export default NotFound;
