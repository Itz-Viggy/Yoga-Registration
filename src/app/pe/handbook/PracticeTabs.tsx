"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { practices } from "./practices";

const buttonClass = "w-full py-3 px-4 text-black font-bold rounded-full hover:opacity-90 transition-colors text-lg md:text-xl cursor-pointer";
const linkClass = "text-blue-600 font-semibold underline hover:opacity-80";

export default function PracticeTabs() {
  const [active, setActive] = useState(0);
  const [horizontal, setHorizontal] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const mobile = window.matchMedia("(width < 64rem)");
    const updateLayout = () => setHorizontal(mobile.matches);
    function followLink() {
      const hash = window.location.hash.slice(1);
      const target = hash === "massage" ? "exercise-7" : hash === "acupressure" ? "exercise-8" : hash;
      const index = practices.findIndex(({ id }) => id === target);
      setActive(Math.max(0, index));
    }
    updateLayout();
    followLink();
    mobile.addEventListener("change", updateLayout);
    window.addEventListener("hashchange", followLink);
    return () => {
      mobile.removeEventListener("change", updateLayout);
      window.removeEventListener("hashchange", followLink);
    };
  }, []);

  useEffect(() => {
    if (horizontal) tabs.current[active]?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [active, horizontal]);

  function select(index: number) {
    setActive(index);
    window.history.replaceState(null, "", "#" + practices[index].id);
  }

  function navigate(event: KeyboardEvent<HTMLButtonElement>) {
    const last = practices.length - 1;
    let index;
    switch (event.key) {
      case "Home": index = 0; break;
      case "End": index = last; break;
      case horizontal ? "ArrowRight" : "ArrowDown": index = active === last ? 0 : active + 1; break;
      case horizontal ? "ArrowLeft" : "ArrowUp": index = active === 0 ? last : active - 1; break;
      default: return;
    }
    event.preventDefault();
    select(index);
    tabs.current[index]?.focus();
  }

  return (
    <div className="flex flex-col lg:flex-row items-start justify-center gap-6 lg:gap-12">
      <div
        role="tablist"
        aria-label="Practices"
        aria-orientation={horizontal ? "horizontal" : "vertical"}
        className="flex w-full flex-row gap-4 overflow-x-auto rounded-2xl shadow-xl border p-4 lg:p-6 lg:w-1/3 lg:max-w-md lg:flex-col print:hidden"
        style={{ backgroundColor: "#f4ebe8", borderColor: "#a57d6b" }}
      >
        {practices.map(({ id, title }, index) => (
          <button
            key={id}
            id={`tab-${id}`}
            role="tab"
            aria-controls={`panel-${id}`}
            ref={(button) => { tabs.current[index] = button; }}
            aria-selected={index === active}
            tabIndex={index === active ? 0 : -1}
            onClick={() => select(index)}
            onKeyDown={navigate}
            className={`${buttonClass} max-lg:w-auto max-lg:shrink-0 max-lg:whitespace-nowrap aria-selected:underline`}
            style={{ backgroundColor: index === active ? "#b28d7b" : "#c49d8b" }}
          >
            {index + 1}. {title}
          </button>
        ))}
      </div>

      {practices.map(({ id, title, sheets }, index) => (
        <article
          key={id}
          role="tabpanel"
          id={`panel-${id}`}
          aria-labelledby={`tab-${id}`}
          tabIndex={0}
          hidden={active !== index}
          className="w-full lg:flex-1 lg:max-w-3xl space-y-4 rounded-xl border p-4 md:p-6 text-base md:text-lg"
          style={{ backgroundColor: "#f4ebe8", borderColor: "#a57d6b" }}
        >
          <h2 className="text-2xl md:text-4xl font-bold">{title}</h2>
          {sheets.length ? (
            <section className="space-y-3">
              <h3 className="text-xl md:text-2xl font-bold">{sheets.length > 1 ? "Cheat sheets" : "Cheat sheet"}</h3>
              {sheets.map(({ file, label, pages }) => (
                <a
                  key={file}
                  href={`/handbook/${file}.pdf`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-3 ${linkClass}`}
                >
                  <Image src={`/handbook/${file}.png`} alt="" width={112} height={63} unoptimized />
                  <span>{label} (PDF, {pages} {pages === 1 ? "page" : "pages"})</span>
                </a>
              ))}
            </section>
          ) : (
            <p>Cheat sheet not yet available.</p>
          )}
          <div className="flex gap-4 text-center print:hidden">
            <Link href="/pe" aria-label="Back to Physical Exercise" className={buttonClass} style={{ backgroundColor: "#c49d8b" }}>
              Back
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
