import { useEffect, useRef, useState } from "react";

// seção que aparece com animação ao rolar a página
export default function Secao({ id, className = "", children }) {
  const ref = useRef(null);
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const observador = new IntersectionObserver(
      ([item]) => {
        if (item.isIntersecting) {
          setVisivel(true);
          observador.disconnect();
        }
      },
      { threshold: 0.02, rootMargin: "0px 0px -8% 0px" }
    );
    if (ref.current) observador.observe(ref.current);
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
