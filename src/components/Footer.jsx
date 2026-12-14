import { EU } from "../dados.js";

const NAVEGACAO = [
  ["inicio", "Início"],
  ["sobre", "Sobre"],
  ["projetos", "Projetos"],
  ["servicos", "Especialidades"],
  ["stack", "Stack"],
  ["experiencia", "Experiência"],
  ["contato", "Contato"]
];

export default function Footer() {
  const redes = [
    ["GitHub", EU.github],
    ["LinkedIn", EU.linkedin],
    ["WhatsApp", EU.whatsapp && `https://wa.me/${EU.whatsapp}`],
    ["E-mail", EU.email && `mailto:${EU.email}`]
  ].filter(([, url]) => url);

  return (
    <footer className="site-footer">
      <div className="footer-conteudo">
        <div className="footer-colunas">
          <div className="footer-identidade">
            <a className="footer-logo" href="#inicio">
              {EU.nome}
              <span>.</span>
              {EU.sobrenome}
            </a>
            <p>{EU.cargo}</p>
            {EU.cidade && EU.cidade !== "Sua Cidade - UF" && (
              <p className="footer-local">{EU.cidade}</p>
            )}
          </div>

          <nav className="footer-navegacao" aria-label="Navegação do rodapé">
            <h2>Navegação</h2>
            {NAVEGACAO.map(([id, texto]) => (
              <a href={`#${id}`} key={id}>{texto}</a>
            ))}
          </nav>

          <div className="footer-redes">
            <h2>Redes</h2>
            {redes.map(([nome, url]) => (
              <a
                href={url}
                key={nome}
                target={url.startsWith("mailto:") ? undefined : "_blank"}
                rel={url.startsWith("mailto:") ? undefined : "noopener noreferrer"}
              >
                {nome} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>

        <div className="footer-base">
          <p>© {new Date().getFullYear()} {EU.nome} {EU.sobrenome}. Todos os direitos reservados.</p>
          <div className="footer-assinatura">
            <span>{EU.tecnologias.join(" · ")}</span>
            <b>// EOF</b>
          </div>
        </div>
      </div>
    </footer>
  );
}
