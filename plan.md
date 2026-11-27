# Plano — Redesign interativo da Moto Preço

## Objetivo

Transformar a tela inicial simples em uma interface de catálogo de peças para motocicletas, mais interativa, informativa e fácil de explorar em celular e desktop. Interpretarei “cada nome ter uma engrenagem de moto” como um ícone de engrenagem ao lado de cada nome de peça e categoria, com movimento sutil ao passar o mouse ou navegar por teclado. Os detalhes de cada peça serão abertos por ação explícita.

## Escopo e limites

- Implementar busca local nos dados demonstrativos por nome, categoria e termos relacionados, ignorando diferenças de acentuação.
- Permitir filtrar por categoria, limpar a busca e abrir/fechar detalhes de cada item.
- Criar uma coleção pequena de exemplos claramente marcada como **demonstração**, sem preços, lojas, marcas, códigos ou compatibilidades inventados.
- Nos detalhes, informar quais dados reais devem ser confirmados (código do fabricante, medidas e aplicação) e mostrar compatibilidade como **não verificada**.
- “Inteligente” nesta etapa significa uma busca local com normalização e sinônimos simples; não significa IA, catálogo em tempo real ou integração com lojas. A plataforma de demonstração não chamará backend nem gravará dados.
- Atualizar a branch GitHub `feat/project-foundation`, sem alterar `main`, e sincronizar a mesma interface com o preview temporário já criado.

## Implementação e estrutura

- `apps/web/src/app/page.tsx`: manter a rota inicial e delegar a experiência ao componente interativo.
- `apps/web/src/components/api-status.tsx`: exibir modo demonstração sem consultar a API nesta etapa.
- `apps/web/src/components/catalog-experience.tsx`: busca, filtros, estados vazios, seleção de categoria e detalhes expansíveis.
- `apps/web/next.config.ts`: permitir a origem do Preview temporário no servidor Next.js de desenvolvimento para HMR.
- `apps/web/src/components/gear-icon.tsx`: engrenagem vetorial reutilizável, decorativa para leitores de tela e com rotação sutil em foco/hover.
- `apps/web/src/data/demo-products.ts`: conjunto pequeno de exemplos explicitamente demonstrativos, sem ofertas.
- `apps/web/src/lib/search-demo-products.ts`: normalização sem acentos e filtragem local por nome, categoria e termos relacionados.
- `apps/web/src/app/globals.css`: nova hierarquia visual, layout responsivo, estados de interação e preferência por movimento reduzido.
- Não adicionar dependências, servidor, banco, credenciais ou chamadas a provedor de IA nesta etapa.

## Direção visual

**Alternativas consideradas:** oficina digital industrial (0,032); catálogo OEM monocromático (0,064); editorial retrô de corrida (0,033). Escolho **oficina digital industrial**.

- **Movimento:** painel técnico de oficina de precisão, com hierarquia editorial e leitura rápida.
- **Princípios:** mecânica sem excesso de decoração; confiança antes de conversão; interação imediata; acessibilidade em toque e teclado.
- **Cores:** carvão e grafite para profundidade, cinza metálico para superfícies e o verde-lima atual como sinal de ação e identidade; não usar cor para sugerir compatibilidade não confirmada.
- **Layout:** cabeçalho enxuto; busca em destaque; navegação lateral de categorias em telas largas; área de resultados e painel de detalhes; fluxo vertical confortável em telas pequenas.
- **Elementos de assinatura:** engrenagem vetorial junto aos nomes; traços de desenho técnico; etiquetas de estado “Demonstração” e “Não verificada”.
- **Interações/animação:** filtros atualizam resultados sem recarregar; detalhes abrem por toque/clique e teclado; engrenagens giram levemente em hover/foco, sem animação contínua; respeitar `prefers-reduced-motion`.
- **Tipografia:** manter famílias de sistema já usadas no projeto, com títulos compactos e textos de suporte legíveis.
- **Essência da marca:** “ajuda motociclistas a identificar peças e comparar informações confiáveis”; personalidade técnica, transparente e próxima.
- **Tom de voz:** “Encontre a peça. Confira cada detalhe.” / “Sem oferta confirmada, sem preço inventado.”
- **Wordmark e marca:** manter o nome “MotoPreço” e integrar a engrenagem vetorial como marca e motivo da interface.
- **Cor própria:** verde-lima atual, usado com parcimônia em ações e estados relevantes.

## Preparação de build para publicação

- Preparar um artefato estático da interface demonstrativa atual, já que a rota inicial e seus dados locais não dependem de renderização no servidor, banco ou API.
- Tornar a saída estática selecionável pelo processo de build via `MOTO_PRICE_STATIC_EXPORT=1`, preservando `output: "standalone"` como padrão para Preview e para eventual implantação full-stack futura.
- Usar o workspace e o lockfile existentes: instalação congelada e filtrada para `@moto-price/web`, seguida do `next build` com exportação estática. A saída é `apps/web/out`, que deve incluir `index.html` e o manifesto `manus-routes.json`.
- Configurar o domínio WebDev `build` para executar esse comando a partir da raiz e publicar `apps/web/out`. A API NestJS está fora deste artefato: não habilitar servidor ou banco nesta etapa, pois o frontend continua demonstrativo e não consome a API.
- Registrar checkpoint do código/configuração, mas manter `auto_publish:false` e não executar Publish; a integração hosted de produção só ocorre quando o usuário solicitar a publicação.

## Próxima etapa depois desta entrega

Ligar a interface a catálogo persistente e dados reais de lojas, preços e compatibilidade, com origem e atualização rastreáveis; só então substituir os exemplos de demonstração por informação comercial real.
