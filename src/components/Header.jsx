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
  const [menuAberto, setMenuAberto] = useState(false);
  const [progresso, setProgresso] = useState(0);

  // sublinha no menu a seção que está na tela e atualiza a barra de rolagem
  useEffect(() => {
    function aoRolar() {
      let atual = "inicio";
      LINKS.forEach(([id]) => {
        const secao = document.getElementById(id);
        if (secao && secao.getBoundingClientRect().top < 200) atual = id;
      });
      setAtivo(atual);

      const altura = document.documentElement.scrollHeight - window.innerHeight;
      setProgresso(altura > 0 ? Math.min(window.scrollY / altura, 1) : 0);
    }
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);

  return (
    <header>
      <div
        className="barra-scroll"
        style={{ transform: `scaleX(${progresso})` }}
        aria-hidden="true"
      />
      <nav className="largo">
        <a className="logo" href="#inicio" onClick={() => setMenuAberto(false)}>
          {EU.nome}
          <b>.</b>
          {EU.sobrenome}
        </a>
        <ul id="menu-navegacao" className={menuAberto ? "aberto" : ""}>
          {LINKS.map(([id, texto]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={ativo === id ? "ativo" : ""}
                onClick={() => setMenuAberto(false)}
              >
                {texto}
              </a>
            </li>
          ))}
        </ul>
        <div className="nav-acoes">
          <a
            className="conversar"
            href="#contato"
            onClick={() => setMenuAberto(false)}
          >
            Vamos conversar
          </a>
          <button
            type="button"
            className={`menu-botao ${menuAberto ? "aberto" : ""}`}
            aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuAberto}
            aria-controls="menu-navegacao"
            onClick={() => setMenuAberto((aberto) => !aberto)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>
    </header>
  );
}
