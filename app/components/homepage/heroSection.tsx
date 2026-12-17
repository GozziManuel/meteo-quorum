"use client";

import { useFocus } from "@/app/context/focusContext";
import "../componentscss/hero.css";
import { geoLocalization } from "@/app/data/geoLocalization";
import { useState } from "react";
import Link from "next/link";

type GeoResult = {
  id: number;
  name: string;
  admin2?: string;
  country: string;
  latitude: number;
  longitude: number;
};

export default function HeroSection() {
  //
  //
  const { refInput } = useFocus();
  // tracing input **
  const [input, setInput] = useState("");

  //
  const [cityArray, setCityArray] = useState<GeoResult[]>([]);

  //
  const [notFound, setNotFound] = useState("");

  // getting Data
  async function gettingData(e: React.ChangeEvent<HTMLInputElement>) {
    const newinput = e.target.value;
    setInput(e.target.value);

    // Setting Array
    const array = await geoLocalization(newinput);
    if (!array) {
      return setCityArray([]);
    } else setCityArray(array);
    console.log(array, newinput);
  }

  // ***
  //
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
            onChange={(e) => gettingData(e)}
            value={input}
            ref={refInput}
            placeholder="Inserisci una città (es. Cervia, Milano, Tokyo)..."
            className="flex-1 px-4 py-3 text-sm bg-transparent outline-none InputSearch"
          />
        </div>
        {cityArray.length !== 0 ? (
          <div className="ArrayList max-w-xl mx-auto mt-2 ">
            {cityArray.map((el) => {
              return (
                <Link
                  key={el.id}
                  className="arrayElement py-3 px-2"
                  href={`/meteo?name=${el.name}&latitude=${el.latitude}&longitude=${el.longitude}`}
                >
                  {el.name}
                  {el.admin2 && ", "}
                  {el.admin2}, {el.country}
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="ArrayList max-w-xl mx-auto mt-2 ">
            <p className="nothingFound py-3 px-2">Nothing Found</p>
          </div>
        )}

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
