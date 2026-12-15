import { useEffect, useState } from "react";
import { EU } from "../dados.js";

const LINKS = [
  ["inicio", "Início"],
  ["sobre", "Sobre"],
  ["projetos", "Projetos"],
  ["servicos", "Serviços"],
  ["ferramentas", "Ferramentas"],
  ["experiencia", "Carreira"],
  ["contato", "Contato"],
];

export default function Header() {
  const [ativo, setAtivo] = useState("inicio");

  // sublinha no menu a seção que está na tela
  useEffect(() => {
    function aoRolar() {
      let atual = "inicio";
      LINKS.forEach(([id]) => {
        const secao = document.getElementById(id);
        if (secao && secao.getBoundingClientRect().top < 200) atual = id;
      });
      setAtivo(atual);
    }
    window.addEventListener("scroll", aoRolar);
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);

  return (
    <header>
      <nav className="largo">
        <a className="logo" href="#inicio">
          {EU.nome}
          <b>.</b>
          {EU.sobrenome}
        </a>
        <ul>
          {LINKS.map(([id, texto]) => (
            <li key={id}>
              <a href={`#${id}`} className={ativo === id ? "ativo" : ""}>
                {texto}
              </a>
            </li>
          ))}
        </ul>
        <a className="conversar" href="#contato">
          Vamos conversar
        </a>
      </nav>
    </header>
  );
}
