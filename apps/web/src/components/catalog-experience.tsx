"use client";

import { useMemo, useState, type FormEvent } from "react";
import GearIcon from "@/components/gear-icon";
import { demoProducts } from "@/data/demo-products";
import { filterDemoProducts } from "@/lib/search-demo-products";

const suggestions = ["pastilha", "corrente", "filtro"];

export default function CatalogExperience() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("Todas");
  const [expandedProduct, setExpandedProduct] = useState<string | null>(null);

  const categories = useMemo(
    () => ["Todas", ...new Set(demoProducts.map((product) => product.category))],
    [],
  );
  const visibleProducts = useMemo(
    () => filterDemoProducts(demoProducts, query, activeCategory),
    [activeCategory, query],
  );

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  function resetFilters() {
    setQuery("");
    setActiveCategory("Todas");
    setExpandedProduct(null);
  }

  return (
    <>
      <section className="catalog-hero" aria-labelledby="catalog-title">
        <div className="hero-copy-block">
          <p className="eyebrow"><span className="eyebrow-line" /> PEÇAS PARA MOTOCICLETAS · SÃO LUÍS</p>
          <h1 id="catalog-title">A peça certa.<br /><span>Sem adivinhar.</span></h1>
          <p className="hero-copy">
            Explore nomes e categorias de peças. Confira os detalhes antes de procurar uma oferta real.
          </p>
        </div>
        <div className="hero-mechanism" aria-hidden="true">
          <div className="mechanism-ring mechanism-ring--outer" />
          <div className="mechanism-ring mechanism-ring--inner" />
          <GearIcon size={92} className="hero-gear" />
          <span className="mechanism-caption">PRECISÃO<br />EM CADA DETALHE</span>
          <span className="mechanism-coordinate">MA · 02°31′</span>
        </div>

        <div className="search-module">
          <form className="search-form" onSubmit={submitSearch} role="search">
            <label className="sr-only" htmlFor="part-search">Buscar peça, categoria ou termo relacionado</label>
            <span className="search-symbol" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="21" height="21" fill="none">
                <circle cx="10.8" cy="10.8" r="6.5" stroke="currentColor" strokeWidth="1.7" />
                <path d="m16 16 4.3 4.3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              </svg>
            </span>
            <input
              id="part-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Ex.: pastilha, freio, corrente..."
              autoComplete="off"
              aria-describedby="search-help"
            />
            {query && (
              <button className="clear-search" type="button" onClick={() => setQuery("")} aria-label="Limpar busca">
                ×
              </button>
            )}
            <button className="search-submit" type="submit">Buscar <span aria-hidden="true">→</span></button>
          </form>
          <div className="search-module-foot">
            <p id="search-help"><GearIcon size={15} /> Busca assistida local: nome, categoria e termos relacionados.</p>
            <span>SEM IA EXTERNA</span>
          </div>
          <div className="suggestion-row" aria-label="Sugestões de busca">
            <span>Experimente:</span>
            {suggestions.map((term) => (
              <button type="button" key={term} onClick={() => setQuery(term)}>{term}</button>
            ))}
          </div>
        </div>
      </section>

      <section className="catalog-layout" id="catalogo" aria-label="Catálogo demonstrativo de peças">
        <aside className="category-rail" aria-label="Filtros do catálogo">
          <div className="rail-heading">
            <span className="section-index">01 / EXPLORAR</span>
            <h2><GearIcon size={21} /> Categorias</h2>
          </div>
          <div className="category-options">
            {categories.map((category) => {
              const count = category === "Todas"
                ? demoProducts.length
                : demoProducts.filter((product) => product.category === category).length;
              const isActive = activeCategory === category;
              return (
                <button
                  className={`category-option${isActive ? " is-active" : ""}`}
                  type="button"
                  key={category}
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                >
                  <GearIcon size={16} className="category-gear" />
                  <span>{category}</span>
                  <span className="category-count">{count}</span>
                </button>
              );
            })}
          </div>
          <div className="intelligence-card" id="como-funciona">
            <div className="intelligence-icon"><GearIcon size={23} /></div>
            <span className="section-index">COMO FUNCIONA</span>
            <h3>Busca que entende contexto.</h3>
            <p>Esta demonstração relaciona palavras como “corrente” e “transmissão” para ajudar a navegar pelos exemplos.</p>
            <div className="local-only"><span /> Processamento local · sem catálogo real</div>
          </div>
        </aside>

        <div className="results-panel">
          <div className="results-heading">
            <div>
              <span className="section-index">CATÁLOGO DE DEMONSTRAÇÃO</span>
              <h2>Explore as peças</h2>
            </div>
            <p className="result-count" aria-live="polite">
              <strong>{visibleProducts.length.toString().padStart(2, "0")}</strong>
              <span>{visibleProducts.length === 1 ? "exemplo" : "exemplos"}</span>
            </p>
          </div>

          <div className="demo-notice" role="note">
            <span className="demo-notice-mark">i</span>
            <p>Itens ilustrativos. Não há preços ou ofertas reais; a compatibilidade ainda não foi verificada.</p>
          </div>

          {visibleProducts.length > 0 ? (
            <div className="product-list">
              {visibleProducts.map((product, index) => {
                const isExpanded = expandedProduct === product.id;
                const detailsId = `details-${product.id}`;
                return (
                  <article className={`product-card${isExpanded ? " is-expanded" : ""}`} key={product.id}>
                    <span className="product-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                    <div className="product-card-content">
                      <div className="product-meta">
                        <span className="product-category"><GearIcon size={15} />{product.category}</span>
                        <span className="demo-tag"><span /> DEMONSTRAÇÃO</span>
                      </div>
                      <h3><GearIcon size={22} className="product-title-gear" /><span>{product.name}</span></h3>
                      <p className="product-description">{product.description}</p>
                      <div className="product-actions">
                        <span className="verification-label"><span className="verification-dot" /> Compatibilidade não verificada</span>
                        <button
                          className="details-toggle"
                          type="button"
                          aria-expanded={isExpanded}
                          aria-controls={detailsId}
                          onClick={() => setExpandedProduct(isExpanded ? null : product.id)}
                        >
                          {isExpanded ? "Fechar detalhes" : "Ver detalhes"}
                          <span className={`toggle-arrow${isExpanded ? " is-open" : ""}`} aria-hidden="true">↗</span>
                        </button>
                      </div>
                      <div className="product-details" id={detailsId} hidden={!isExpanded}>
                        <div>
                          <span className="detail-label">ANTES DE PROCURAR UMA OFERTA</span>
                          <ul>
                            {product.checks.map((check) => <li key={check}>{check}</li>)}
                          </ul>
                        </div>
                        <div className="detail-disclaimer">
                          <GearIcon size={20} />
                          <strong>Confirme com uma fonte confiável.</strong>
                          <p>Este nome é apenas um exemplo de interface; não confirma código, especificação ou aplicação.</p>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="empty-state">
              <GearIcon size={32} />
              <h3>Nenhum exemplo encontrado</h3>
              <p>Tente outro termo ou limpe os filtros para ver todos os itens demonstrativos.</p>
              <button className="reset-filters" type="button" onClick={resetFilters}>Limpar busca e filtros</button>
            </div>
          )}
        </div>
      </section>
      <p className="catalog-footnote">A busca atual trabalha somente com exemplos no navegador. Preços, estoque e compatibilidade só serão exibidos com dados reais e rastreáveis.</p>
    </>
  );
}
