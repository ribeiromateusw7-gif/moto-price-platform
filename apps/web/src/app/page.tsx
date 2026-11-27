import ApiStatus from "@/components/api-status";
import Link from "next/link";

import CatalogExperience from "@/components/catalog-experience";
import GearIcon from "@/components/gear-icon";

const pillars = [
  { number: "01", title: "Catálogo confiável", text: "Produtos organizados para facilitar a identificação da peça correta." },
  { number: "02", title: "Ofertas transparentes", text: "Preço, disponibilidade e atualização vinculados à loja de origem." },
  { number: "03", title: "Compatibilidade com evidência", text: "Uma correspondência só será confirmada quando houver informação suficiente." },
];

export default function Home() {
  return (
    <main className="page-shell">
      <header className="topbar">
        <Link className="brand" href="/" aria-label="Moto Preço, início">
          <span className="brand-mark"><GearIcon size={21} /></span><span>Moto<span className="brand-accent">Preço</span></span>
        </Link>
        <nav className="top-nav" aria-label="Navegação principal">
          <Link href="#catalogo">Catálogo</Link>
          <Link href="#como-funciona">Busca inteligente</Link>
        </nav>
        <ApiStatus />
      </header>

      <CatalogExperience />

      <section className="pillars" aria-label="Princípios do produto">
        {pillars.map((pillar) => (
          <article className="pillar" key={pillar.number}>
            <span className="pillar-number">{pillar.number}</span>
            <h2>{pillar.title}</h2>
            <p>{pillar.text}</p>
          </article>
        ))}
      </section>

      <footer className="footer">
        <span>Uma plataforma em construção para motociclistas e lojas locais.</span>
        <span className="footer-city">SÃO LUÍS · MA</span>
      </footer>
    </main>
  );
}
