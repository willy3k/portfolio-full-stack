import { useEffect } from "react";
import { EU } from "./dados.js";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Sobre from "./components/Sobre.jsx";
import Projetos from "./components/Projetos.jsx";
import Servicos from "./components/Servicos.jsx";
import Ferramentas from "./components/Ferramentas.jsx";
import Experiencia from "./components/Experiencia.jsx";
import Contato from "./components/Contato.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  const nomeCompleto = `${EU.nome} ${EU.sobrenome}`;

  useEffect(() => {
    document.title = `${nomeCompleto} | ${EU.cargo}`;
  }, [nomeCompleto]);

  return (
    <>
      <Header />
      <Hero />
      <main className="container">
        <Sobre />
        <Projetos />
        <Servicos />
        <Ferramentas />
        <Experiencia />
        <Contato />
      </main>
      <Footer />
    </>
  );
}
