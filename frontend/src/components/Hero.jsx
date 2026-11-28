import { Link } from "react-router-dom";
import { ArrowRight, Star } from "lucide-react";

const stickers = [
  {
    id: "canggu",
    image:
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=600&q=80",
    cls: "left-[4%] top-[2%] w-44 -rotate-6 sm:w-52 lg:left-0",
    note: "Canggu · $84",
  },
  {
    id: "joshua-tree",
    image:
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&q=80",
    cls: "right-[2%] top-[18%] w-40 rotate-6 sm:w-48",
    note: "Joshua Tree · $129",
  },
  {
    id: "lapland",
    image:
      "https://images.unsplash.com/photo-1483347756197-71ef80e95f73?auto=format&fit=crop&w=600&q=80",
    cls: "bottom-0 left-[26%] w-44 rotate-3 sm:w-52",
    note: "Lapland · $134",
  },
];

const words = ["Stay", "somewhere", "that", "matches", "your", "mood."];

export default function Hero() {
  return (
    <section className="relative isolate overflow-x-hidden mt-22 p-8 border-b-2 border-ink ">
      <div
        className="absolute -left-32 -top-35 opacity-18 h-80 w-80 rounded-full border-2 border-ink/10 bg-sunny/55"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-40 -right-32 h-96 opacity-15 w-96 rounded-full border-2 border-ink/10 bg-coral/25"
        aria-hidden="true"
      />
      <div className="container-x grid gap-10 pb-8 pt-5 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:pb-12 lg:pt-7">
        <div>
          <p className="hero-fade inline-flex items-center gap-2 rounded-full border-2 border-ink bg-white px-4 py-2 text-sm font-bold shadow-[3px_3px_0_#1F2937]">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sunny">
              <Star size={13} className="fill-ink stroke-ink" />
            </span>
            4.9 average stay rating
          </p>
          <h1
            className="mt-6 text-5xl font-extrabold leading-[0.95] sm:text-6xl lg:text-7xl"
            aria-label="Stay somewhere that matches your mood."
          >
            {words.map((word) => (
              <span
                key={word}
                className="mr-3 inline-block overflow-hidden align-bottom"
                aria-hidden="true"
              >
                <span className="hero-word inline-block">{word}</span>
              </span>
            ))}
          </h1>
          <p className="hero-fade mt-6 max-w-lg text-lg leading-8 text-ink/70">
            Treehouses, surf shacks and city lofts from hosts who answer in
            minutes.{" "}
            <span className="font-bold text-ink">
              Pick dates, pick a vibe, go.
            </span>
          </p>
          <div className="hero-fade mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/explore"
              className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-ink px-6 py-3 font-bold text-white shadow-[4px_4px_0_#FF7A59] transition-transform hover:-translate-y-1"
            >
              Start exploring <ArrowRight size={18} />
            </Link>
            <Link
              to="/login?mode=signup&role=host"
              className="inline-flex items-center rounded-full border-2 border-ink bg-white px-6 py-3 font-bold text-ink shadow-[4px_4px_0_#1F2937] transition-transform hover:-translate-y-1"
            >
              Become a host
            </Link>
          </div>
        </div>

        <div
          className="relative mx-auto hidden md:flex h-90 w-full max-w-md sm:h-105"
          aria-hidden="true"
        >
          {stickers.map(({ id, image, cls, note }) => (
            <div
              key={id}
              className={`hero-float absolute ${cls
                .split(" ")
                .filter(
                  (c) => !c.startsWith("-rotate") && !c.startsWith("rotate"),
                )
                .join(" ")}`}
            >
              <div
                className={`hero-sticker sticker overflow-hidden rounded-[1.75rem] border-2 border-ink bg-white p-2 shadow-[7px_7px_0_#1F2937] ${cls
                  .split(" ")
                  .filter((c) => c.includes("rotate"))
                  .join(" ")}`}
              >
                <img
                  src={image}
                  alt=""
                  className="aspect-4/5 w-full rounded-2xl object-cover"
                />
                <p className="px-1 pb-1 pt-2 text-sm font-extrabold">{note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
