import { EU } from "../dados.js";
import Secao from "./Secao.jsx";

export default function Projetos() {
  return (
    <Secao id="projetos" className="secao-projetos">
      <aside className="projetos-indice" aria-label="Índice da seção">
        <strong>[02]</strong>
        <span>/projetos</span>
      </aside>

      <div className="projetos-conteudo">
        <h2>
          Projetos
          <br />
          em destaque
        </h2>
        <p className="projetos-introducao">
          Estudos de caso de aplicações completas, interfaces responsivas,
          experiências digitais e soluções desenvolvidas para diferentes necessidades.
        </p>

        <div className="lista-projetos">
          {EU.projetos.map((p, indice) => (
            <article className="projeto-destaque" key={p.titulo}>
              <div className="projeto-preview">
                {p.imagem ? (
                  <img src={import.meta.env.BASE_URL + p.imagem} alt={`Prévia do projeto ${p.titulo}`} />
                ) : (
                  <div className="preview-interface">
                    <div className="preview-sidebar">
                      <span className="preview-logo">{p.icone}</span>
                      <i /><i /><i /><i />
                    </div>
                    <div className="preview-main">
                      <div className="preview-topo">
                        <span />
                        <b />
                      </div>
                      <div className="preview-cards">
                        <div className="preview-card principal" />
                        <div className="preview-card" />
                        <div className="preview-card" />
                      </div>
                      <div className="preview-grafico" />
                    </div>
                  </div>
                )}
              </div>

              <div className="projeto-info">
                <div className="projeto-meta">
                  <span>0{indice + 1}</span>
                  <span>{p.categoria || "Projeto desenvolvido"}</span>
                </div>
                <h3>{p.titulo}</h3>
                <p>{p.descricao}</p>

                {p.funcionalidades?.length > 0 && (
                  <div className="projeto-funcionalidades">
                    {p.funcionalidades.map((funcionalidade) => (
                      <span key={funcionalidade}>{funcionalidade}</span>
                    ))}
                  </div>
                )}

                {p.tecnologias?.length > 0 && (
                  <div className="projeto-techs">
                    {p.tecnologias.map((tecnologia) => (
                      <span key={tecnologia}>{tecnologia}</span>
                    ))}
                  </div>
                )}

                {p.link && (
                  <a
                    className="projeto-link"
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ver projeto <span>↗</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </Secao>
  );
}
