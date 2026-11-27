import ApiStatus from "@/components/api-status";
import Link from "next/link";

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
          <span className="brand-mark">M</span><span>Moto<span className="brand-accent">Preço</span></span>
        </Link>
        <ApiStatus />
      </header>

      <section className="hero">
        <p className="eyebrow"><span className="eyebrow-line" /> SÃO LUÍS, MARANHÃO</p>
        <h1>Encontre a peça certa.<br /><span>Sem perder tempo.</span></h1>
        <p className="hero-copy">Estamos construindo um jeito mais simples e transparente de buscar peças e comparar ofertas para motocicletas.</p>
        <div className="search-preview" aria-label="Busca em preparação">
          <span className="search-icon" aria-hidden="true">⌕</span>
          <span className="search-placeholder">A busca de produtos estará disponível em breve</span>
          <span className="search-key">EM BREVE</span>
        </div>
        <p className="honesty-note">Ainda não exibimos ofertas. Os preços só aparecerão quando houver dados reais de lojas participantes.</p>
      </section>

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
