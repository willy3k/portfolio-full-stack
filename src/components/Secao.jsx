import { useEffect, useRef, useState } from "react";

// seção que aparece com animação ao rolar a página
export default function Secao({ id, className = "", children }) {
  const ref = useRef(null);
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const observador = new IntersectionObserver(
      ([item]) => item.isIntersecting && setVisivel(true),
      { threshold: 0.05 }
    );
    observador.observe(ref.current);
    return () => observador.disconnect();
  }, []);

  return (
    <section
      id={id}
      ref={ref}
      className={`${className} surgir ${visivel ? "visivel" : ""}`}
    >
      {children}
    </section>
  );
}
