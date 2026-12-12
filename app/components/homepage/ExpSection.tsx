import "../componentscss/exp.css";

export default function ExpSection() {
  return (
    <section
      id="come-funziona"
      className="max-w-6xl mx-auto px-4 sm:px-8 py-16"
      style={{ borderTop: "1px solid var(--borderColor)" }}
    >
      <div className="max-w-xl mb-12">
        {/* Mini Title */}
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Come funziona
        </span>

        {/* Main Title */}
        <h2 className="text-3xl font-bold mt-1">
          Meno incertezza, decisioni più semplici.
        </h2>
      </div>

      {/* ***GRID*** Card Container */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* GridCard (1) */}
        <div className="gridCard">
          <div className="w-9 h-9 text-sm mb-4 numberGridCard">01</div>
          <h3 className="font-bold text-lg mb-2">Interrogazione simultanea</h3>
          <p
            className="text-sm leading-relaxed"
            style={{ color: "var(--secondaryColor)" }}
          >
            Con una singola ricerca raccogliamo i dati orari di modelli globali
            e locali ad alta risoluzione (fino a 2 km in Italia).
          </p>
        </div>

        {/* GridCard(2) */}
        <div className="gridCard">
          <div className="w-9 h-9 numberGridCard text-sm mb-4">02</div>
          <h3 className="font-bold text-lg mb-2">Indice di Consenso</h3>
          <p
            className="text-sm  leading-relaxed"
            style={{ color: "var(--secondaryColor)" }}
          >
            Calcoliamo la temperatura mediana e la percentuale di accordo,
            segnalando subito quando i centri meteo sono divisi.
          </p>
        </div>

        {/* GridCard(3) */}
        <div className="gridCard">
          <div className="w-9 h-9 numberGridCard text-sm mb-4">03</div>
          <h3 className="font-bold text-lg mb-2">Consigli pratici</h3>
          <p
            className="text-sm leading-relaxed"
            style={{ color: "var(--secondaryColor)" }}
          >
            Traduciamo i parametri tecnici in risposte immediate: finestra
            asciutta migliore, sport all’aperto, bucato e qualità dell’aria.
          </p>
        </div>
      </div>
    </section>
  );
}
