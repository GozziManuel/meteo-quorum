import "../componentscss/models.css";

export default function ModelliSection() {
  return (
    <section id="modelli" className="max-w-6xl mx-auto px-4 sm:px-8 py-12">
      <div className=" p-8  ModelsContainer">
        <p
          className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-6"
          style={{ color: "var(--thirdColor)" }}
        >
          Fonti meteorologiche aggregate tramite Open-Meteo API
        </p>
        <div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-sm font-semibold"
          style={{ color: "var(--secondaryColor)" }}
        >
          <div className="p-3 ModelCard">ItaliaMeteo ARPAE</div>
          <div className="p-3 ModelCard">ECMWF Europeo</div>
          <div className="p-3 ModelCard">DWD Germania</div>
          <div className="p-3 ModelCard">Météo-France</div>
          <div className="p-3 ModelCard">NOAA GFS (USA)</div>
          <div className="p-3 ModelCard">UK Met Office</div>
        </div>
      </div>
    </section>
  );
}
