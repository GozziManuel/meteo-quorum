"use client";

import { useFocus } from "@/app/context/focusContext";
import "../componentscss/hero.css";

export default function HeroSection() {
  //
  //
  const { refInput } = useFocus();

  //
  return (
    <>
      <section className="max-w-4xl mx-auto px-4 sm:px-8 pt-12 pb-16 text-center">
        <span className="inline-block px-4 py-1.5 text-xs font-semibold mb-6 shadow-sm infoTopHero">
          6+ centri meteorologici • 1 solo verdetto
        </span>

        <h1 className="text-4xl sm:text-6xl tracking-tight mb-6 MainTitle">
          Smetti di aprire tre app meteo.{" "}
          <span className="text-slate-400">Guarda su cosa sono d’accordo.</span>
        </h1>

        <p
          className="sm:text-lg max-w-2xl mx-auto mb-10 "
          style={{ color: "var(--secondaryColor)" }}
        >
          MeteoQuorum interroga in tempo reale i principali modelli
          meteorologici mondiali — da ItaliaMeteo ARPAE a ECMWF e NOAA — e
          calcola la previsione più affidabile a maggioranza.
        </p>

        {/* Barra di ricerca / CTA principale */}
        <div
          id="prova"
          className="InputContainer max-w-xl mx-auto rounded-2xl sm:rounded-full shadow-sm flex flex-col sm:flex-row gap-2"
        >
          <input
            type="text"
            ref={refInput}
            placeholder="Inserisci una città (es. Cervia, Milano, Tokyo)..."
            className="flex-1 px-4 py-3 text-sm bg-transparent outline-none InputSearch"
          />
          <button
            type="button"
            className="rounded-xl SearchButton sm:rounded-full text-sm px-6 py-3 transition "
          >
            Verifica consenso
          </button>
        </div>

        {/* Città rapide */}
        <div className="flex flex-wrap justify-center items-center gap-2 mt-4 text-xs text-slate-500">
          <span>Prova subito con:</span>
          <button type="button" className="RapidCityContainer">
            Cervia
          </button>
          <button type="button" className="RapidCityContainer">
            Milano
          </button>
          <button type="button" className="RapidCityContainer">
            Roma
          </button>
        </div>
      </section>
    </>
  );
}
