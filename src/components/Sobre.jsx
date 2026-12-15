import { EU } from "../dados.js";
import Secao from "./Secao.jsx";

export default function Sobre() {
  return (
    <Secao id="sobre" className="secao-sobre secao-sem-indice">
      <div className="sobre-conteudo">
        <div className="sobre-topo">
          <h2>{EU.sobreTitulo}</h2>
          <p className="sobre-introducao">{EU.sobre}</p>
        </div>

        <div className="sobre-objetivos">
          {EU.sobreInteresses?.map((item) => (
            <p key={item}>{item}</p>
          ))}
        </div>

        <dl className="sobre-dados">
          {[
            ["Local", EU.sobreDetalhes?.local || EU.cidade],
            ["Atual", EU.sobreDetalhes?.atual || EU.cargo],
            ["Formação", EU.sobreDetalhes?.formacao],
            ["Idiomas", EU.sobreDetalhes?.idiomas],
            ["Competências", EU.sobreDetalhes?.competencias]
          ].filter(([, valor]) => valor).map(([rotulo, valor]) => (
            <div key={rotulo}>
              <dt>{rotulo}</dt>
              <dd>{valor}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Secao>
  );
}
