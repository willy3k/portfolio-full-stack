import { EU } from "../dados.js";
import Secao from "./Secao.jsx";

export default function Servicos() {
  return (
    <Secao id="servicos" className="secao-stack">
      <aside className="stack-indice" aria-label="Índice da seção">
        <strong>[03]</strong>
        <span>/stack</span>
      </aside>

      <div className="stack-conteudo">
        <h2>
          Da interface à arquitetura
          <br />
          por trás da aplicação.
        </h2>

        <div className="especialidades">
          {EU.especialidades.map((item, indice) => (
            <article className="especialidade" key={item.titulo}>
              <span className="especialidade-numero">0{indice + 1}</span>
              <span className={`especialidade-icone ${item.icone}`} aria-hidden="true">
                <i /><i /><i />
              </span>
              <h3>{item.titulo}</h3>
              <p>{item.descricao}</p>
            </article>
          ))}
        </div>

        <div className="ferramentas-titulo" id="stack">
          <span>[04]</span>
          <span>/stack</span>
        </div>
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
