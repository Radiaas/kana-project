import { Routes, Route } from "react-router-dom";
import NavbarMenu from "./components/NavbarMenu";
import Home from "./pages/Home";
import Currency from "./pages/Currency";
import Crypto from "./pages/Crypto";
import { useEffect } from "react";

export default function App(){
  useEffect(() => {
    const theme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if(theme === "dark" || (!theme && prefersDark)) {
      document.documentElement.classList.add("dark");
    }
  }, []);

  return (
    <div className="min-vh-100" style={{background: 'var(--bg)'}}>
      <NavbarMenu />
      <main className="container-fluid px-4 py-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/currency" element={<Currency />} />
          <Route path="/crypto" element={<Crypto />} />
        </Routes>
      </main>
    </div>
  );
}