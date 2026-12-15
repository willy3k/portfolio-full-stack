import { EU } from "../dados.js";
import Secao from "./Secao.jsx";

export default function Servicos() {
  return (
    <Secao id="servicos" className="secao-stack secao-servicos secao-sem-indice">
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
      </div>
    </Secao>
  );
}
