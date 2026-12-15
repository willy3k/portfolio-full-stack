import { useLayoutEffect, useRef } from "react";
import { EU } from "../dados.js";

export default function Hero() {
  const titulo = useRef(null);
  const linha1 = useRef(null);
  const linha2 = useRef(null);

  // ajusta o tamanho do nome para caber na tela, mesmo se for longo
  useLayoutEffect(() => {
    function ajustar() {
      const el = titulo.current;
      if (!el) return;
      el.style.fontSize = "100px";
      const largura = el.clientWidth;
      const maximo = Math.min(
        window.innerWidth * (window.innerWidth < 860 ? 0.16 : 0.1),
        140
      );
      el.style.fontSize =
        Math.min(
          (100 * largura) / linha1.current.offsetWidth,
          (100 * largura * 0.87) / linha2.current.offsetWidth,
          maximo
        ) + "px";
    }
    ajustar();
    document.fonts.ready.then(ajustar);
    window.addEventListener("resize", ajustar);
    return () => window.removeEventListener("resize", ajustar);
  }, []);

  return (
    <div className="hero largo" id="inicio">
      <div className="info">
        <span>[ {EU.cidade} ]</span>
        <span>Portfólio — {new Date().getFullYear()}</span>
        <span>Disponível para projetos</span>
      </div>
      <div className="hero-principal">
        <div className="hero-titulo">
          <div className="cargo">// {EU.cargo}</div>
          <h1 ref={titulo}>
            <span ref={linha1}>{EU.nome}</span>
            <span className="contorno" ref={linha2}>
              {EU.sobrenome}
              <i className="ponto" />
            </span>
          </h1>
        </div>

        <div className="hero-detalhes">
          <h2>{EU.slogan}</h2>
          <p>{EU.frase}</p>
          <div className="botoes">
            <a className="btn principal" href="#projetos">
              Ver projetos
            </a>
            <a className="btn" href="#contato">
              Falar comigo
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
