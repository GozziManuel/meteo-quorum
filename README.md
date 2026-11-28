# 🌦️ MeteoQuorum

**Multi-model weather consensus aggregator.**  
Smetti di aprire tre app meteo diverse per capire se pioverà: MeteoQuorum interroga simultaneamente i principali centri meteorologici mondiali e calcola il verdetto più affidabile a maggioranza.

---

## 🎯 L'idea

Le app meteo tradizionali mostrano quasi sempre un solo modello previsionale. Quando i centri meteo sono in disaccordo, l'utente riceve una previsione apparentemente certa ma poco affidabile.

**MeteoQuorum** risolve il problema confrontando più fonti insieme:

- **Verdetto a maggioranza:** aggrega le previsioni di diversi modelli indipendenti.
- **Indice di Affidabilità:** mostra subito la percentuale di accordo.
- **Consigli pratici:** trasforma i dati grezzi in indicazioni immediate (sport all'aperto, bucato, finestra asciutta migliore).

---

## 🌍 Modelli Integrati (via Open-Meteo API)

- **ItaliaMeteo ARPAE** (`ICON-2I` – alta risoluzione 2 km per l'Italia)
- **ECMWF** (Centro Europeo)
- **DWD** (Germania)
- **Météo-France** (Francia)
- **NOAA GFS** (Stati Uniti)
- **UK Met Office** (Regno Unito)

---

## 🛠️ Stack Tecnologico

- **Next.js** (App Router) & **TypeScript**
- **Tailwind CSS**
- **Open-Meteo API** (Forecast & Geocoding, nessuna API key richiesta)

---

## 🚀 Avvio in locale

```bash
git clone [https://github.com/GozziManuel/meteo-quorum.git](https://github.com/GozziManuel/meteo-quorum.git)
cd meteo-quorum
npm install
npm run dev
```
