import { EU } from "../dados.js";
import Secao from "./Secao.jsx";

export default function Ferramentas() {
  return (
    <Secao id="ferramentas" className="secao-stack secao-ferramentas secao-sem-indice">
      <div className="stack-conteudo">
        <h2 className="ferramentas-titulo-principal">
          Ferramentas que transformam
          <br />
          ideias em aplicações.
        </h2>

        <div className="stack-marquee" aria-label="Tecnologias e ferramentas">
          <div className="stack-marquee-trilha">
            {[...EU.ferramentas, ...EU.ferramentas].map((ferramenta, indice) => (
              <span className="stack-marquee-item" key={`${ferramenta}-${indice}`}>
                <i aria-hidden="true">{ferramenta.slice(0, 2)}</i>
                {ferramenta}
              </span>
            ))}
          </div>
        </div>

        <div className="categorias-stack">
          {EU.categoriasStack.map((categoria, indice) => (
            <article className="categoria-stack" key={categoria.slug}>
              <div className="categoria-stack-cabecalho">
                <h3>
                  <span>{String(indice + 1).padStart(2, "0")}</span>
                  {categoria.titulo}
                </h3>
                <span className="categoria-stack-slug">~/stack/{categoria.slug}/</span>
              </div>
              <div className="categoria-stack-ferramentas">
                {categoria.ferramentas.map((ferramenta) => (
                  <span key={ferramenta}>
                    <i aria-hidden="true">{ferramenta.slice(0, 2)}</i>
                    {ferramenta}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </Secao>
  );
}
