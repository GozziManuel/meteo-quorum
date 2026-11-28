export default function Navbar() {
  return (
    <nav className="max-w-6xl mx-auto px-4 sm:px-8 py-6 flex justify-between items-center">
      <div className="">
        <div className="">MQ</div>
        <span className="">MeteoQuorum</span>
      </div>

      <div className="">
        <a href="#come-funziona" className="">
          Come funziona
        </a>
        <a href="#modelli" className="">
          I modelli
        </a>
        <a href="#funzionalita" className="">
          Funzionalità
        </a>
      </div>

      <a href="#prova" className="">
        Apri l’app
      </a>
    </nav>
  );
}
