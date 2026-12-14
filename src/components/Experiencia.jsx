import { EU } from "../dados.js";
import Secao from "./Secao.jsx";

export default function Experiencia() {
  return (
    <Secao id="experiencia" className="secao-experiencia">
      <aside className="experiencia-indice" aria-label="Índice da seção">
        <strong>[05]</strong>
        <span>/experiencia</span>
      </aside>

      <div className="experiencia-conteudo">
        <h2>
          Experiência
          <br />
          e trajetória
        </h2>
        <p className="experiencia-introducao">
          Minha trajetória profissional e meu foco atual no desenvolvimento de soluções web.
        </p>

        <div className="experiencia-linha-do-tempo">
          {EU.experiencias.map((item, indice) => (
            <article className="experiencia-item" key={`${item.cargo}-${item.periodo}`}>
              <span
                className={`experiencia-ponto ${indice === 0 ? "atual" : ""}`}
                aria-hidden="true"
              />
              <div className="experiencia-meta">
                <span>{item.periodo}</span>
                <small>{item.area}</small>
              </div>
              <div className="experiencia-detalhes">
                <h3>{item.cargo}</h3>
                <p className="experiencia-empresa">{item.empresa}</p>
                <p className="experiencia-descricao">{item.descricao}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Secao>
  );
}
