import { EU } from "../dados.js";
import Secao from "./Secao.jsx";

export default function Contato() {
  const contatos = [
    {
      nome: "E-mail",
      valor: EU.email,
      url: EU.email && `mailto:${EU.email}`,
      externo: false
    },
    {
      nome: "WhatsApp",
      valor: EU.whatsapp && `+${EU.whatsapp}`,
      url: EU.whatsapp && `https://wa.me/${EU.whatsapp}`,
      externo: true
    },
    {
      nome: "LinkedIn",
      valor: EU.linkedin?.replace(/^https?:\/\/(www\.)?linkedin\.com\//, "").replace(/\/$/, ""),
      url: EU.linkedin,
      externo: true
    },
    {
      nome: "GitHub",
      valor: EU.github?.replace(/^https?:\/\/(www\.)?github\.com\//, "").replace(/\/$/, ""),
      url: EU.github,
      externo: true
    }
  ].filter((contato) => contato.url);

  function enviarMensagem(event) {
    event.preventDefault();
    const dados = new FormData(event.currentTarget);
    const nome = String(dados.get("nome")).trim();
    const email = String(dados.get("email")).trim();
    const assunto = String(dados.get("assunto")).trim();
    const mensagem = String(dados.get("mensagem")).trim();
    const corpo = `Nome: ${nome}\nE-mail: ${email}\n\n${mensagem}`;

    window.location.href =
      `mailto:${EU.email}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpo)}`;
  }

  return (
    <Secao id="contato" className="contato secao-contato">
      <h2 className="contato-titulo">
        Vamos <span className="gradiente">conversar?</span>
      </h2>

      <div className="contato-layout">
        <div className="contato-informacoes">
          <p className="contato-descricao">
            Estou aberto a novas oportunidades, conexões na área de tecnologia
            e projetos que desafiem minha capacidade de criar soluções digitais.
          </p>

          <div className="contato-links">
            {contatos.map((contato) => (
              <a
                className="contato-link"
                key={contato.nome}
                href={contato.url}
                target={contato.externo ? "_blank" : undefined}
                rel={contato.externo ? "noopener noreferrer" : undefined}
              >
                <span className="contato-link-tipo">{contato.nome}</span>
                <span className="contato-link-valor">{contato.valor}</span>
                <span className="contato-link-seta" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>

          {EU.cidade && EU.cidade !== "Sua Cidade - UF" && (
            <p className="contato-local">{EU.cidade}</p>
          )}
        </div>

        <form className="contato-form" onSubmit={enviarMensagem}>
          <div className="contato-campos">
            <label>
              <span>Nome</span>
              <input
                name="nome"
                type="text"
                autoComplete="name"
                placeholder="Seu nome"
                required
              />
            </label>
            <label>
              <span>E-mail</span>
              <input
                name="email"
                type="email"
                autoComplete="email"
                placeholder="voce@exemplo.com"
                required
              />
            </label>
            <label className="campo-largo">
              <span>Assunto</span>
              <input
                name="assunto"
                type="text"
                placeholder="Sobre o que vamos conversar?"
                required
              />
            </label>
            <label className="campo-largo">
              <span>Mensagem</span>
              <textarea
                name="mensagem"
                placeholder="Conte um pouco sobre a ideia ou oportunidade."
                rows="4"
                required
              />
            </label>
          </div>

          <div className="contato-form-rodape">
            <button type="submit">Enviar mensagem</button>
            <span>O envio abre seu aplicativo de e-mail.</span>
          </div>
        </form>
      </div>
    </Secao>
  );
}
