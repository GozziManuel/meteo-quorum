import Footer from "./components/footer";
import ExpSection from "./components/homepage/ExpSection";
import HeroSection from "./components/homepage/heroSection";
import ModelliSection from "./components/homepage/modelliSection";
import Navbar from "./components/navbar";

import "./globals.css";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* 1. NAVBAR MINIMALE */}
      <Navbar />
      {/* HeroSection */}
      <HeroSection />
      {/* EXPsection */}
      <ExpSection />
      {/* Modelli */}
      <ModelliSection />

      {/* Footer */}
      <Footer />
    </div>
  );
}
