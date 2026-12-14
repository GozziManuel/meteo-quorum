import "./componentscss/footer.css";

export default function Footer() {
  return (
    <footer className="max-w-6xl mx-auto px-4 sm:px-8 py-10 mt-12 border-t border-slate-200 text-xs text-slate-500">
      {/* Riga superiore: Brand & Data Source */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-sm text-slate-900">
              MeteoQuorum
            </span>
            <span className="rounded-full bg-slate-200/70 text-slate-700 text-[10px] font-medium px-2 py-0.5">
              Portfolio Project
            </span>
          </div>
          <p className="mt-1 text-slate-500">
            Aggregatore meteo multi-modello • Il meteo deciso a maggioranza
          </p>
        </div>

        <div className="text-left sm:text-right">
          <div className="font-medium">
            Powered by{" "}
            <a
              href="https://open-meteo.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline linkFooter"
            >
              Open-Meteo API
            </a>
          </div>
          <div className="text-slate-400 mt-0.5">
            6 modelli meteorologici • Nessuna registrazione richiesta
          </div>
        </div>
      </div>

      {/* Riga inferiore: Autore & Contatti */}
      <div className="pt-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="text-slate-600">
          Sviluppato da{" "}
          <span className="font-semibold text-slate-900">Manuel Gozzi</span>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-medium ">
          {/* PORTFOLIO */}
          <a
            href="https://gozzi-manuel-portfolio.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="linkFooter"
          >
            Portfolio
          </a>

          {/* LINKEDIN */}
          <a
            href="https://www.linkedin.com/in/manuel-gozzi-666746404/"
            target="_blank"
            rel="noopener noreferrer"
            className="linkFooter"
          >
            LinkedIn
          </a>

          {/* GITHUB */}
          <a
            href="https://github.com/GozziManuel"
            target="_blank"
            rel="noopener noreferrer"
            className="linkFooter"
          >
            GitHub
          </a>

          {/* EMAIL */}
          <a href="mailto:manuelavoro0623@gmail.com" className=" linkFooter">
            manuelavoro0623@gmail.com
          </a>

          {/* TELEFONO */}
          <a href="tel:+3479258782" className="linkFooter ">
            +39 347 925 8782
          </a>
        </div>
      </div>
    </footer>
  );
}
