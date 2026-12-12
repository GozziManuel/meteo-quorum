import "./componentscss/navbar.css";

export default function Footer() {
  return (
    <footer className="max-w-6xl mx-auto px-4 sm:px-8 py-10 mt-8 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
      <div>
        <span className="font-semibold text-slate-900">MeteoQuorum</span> —
        Aggregatore meteo multi-modello
      </div>
      <div>Powered by Open-Meteo API • Nessuna registrazione richiesta</div>
    </footer>
  );
}
