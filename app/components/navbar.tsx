"use client";

import { useFocus } from "../context/focusContext";
import "./componentscss/navbar.css";

export default function Navbar() {
  //

  const { inputFocus } = useFocus();

  //
  return (
    <nav className="max-w-6xl mx-auto px-4 sm:px-8 py-6 flex justify-between items-center">
      <div className="flex items-center gap-2.5">
        {/* LOGO */}
        <div className="w-8 h-8 flex items-center justify-center text-sm logoNAV">
          MQ
        </div>

        {/* Title */}
        <span className="font-bold text-xl tracking-tight">MeteoQuorum</span>
      </div>

      {/* Links */}
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
        <a href="#come-funziona" className="hover:text-slate-900 transition">
          Come funziona
        </a>
        <a href="#modelli" className="hover:text-slate-900 transition">
          I modelli
        </a>
        <button
          onClick={inputFocus}
          className="hover:text-slate-900 transition cursor-pointer"
        >
          Consulta
        </button>
      </div>

      <a
        href="#prova"
        className=" rightNavButton  text-xs sm:text-sm font-semibold px-5 py-2.5 transition"
      >
        placeholder
      </a>
    </nav>
  );
}
