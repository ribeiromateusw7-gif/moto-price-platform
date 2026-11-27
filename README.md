
# Plataforma Inteligente de Busca e Comparação de Produtos para Motocicletas

**Cidade inicial:** São Luís — MA, Brasil  
**Nome comercial:** a definir  
**Versão do documento:** 1.0  
**Status:** fundação técnica inicial — não é uma aplicação pronta para produção.

## Objetivo

Construir uma plataforma que permita ao consumidor pesquisar produtos para motocicletas por texto ou fotografia, identificar possíveis correspondências no catálogo e comparar ofertas reais de lojas participantes.

O projeto começa em São Luís/MA, mas deve permitir expansão para outras cidades.

## Princípios fundamentais

1. Um catálogo central representa cada produto canônico.
2. Cada loja possui sua própria oferta, preço e disponibilidade.
3. A comparação só agrupa produtos quando houver evidência suficiente de equivalência.
4. Semelhança visual não comprova compatibilidade mecânica.
5. Preços e estoques sempre exibem origem e horário da última atualização.
6. Integrações com sistemas comerciais só serão consideradas reais quando houver documentação, credenciais e testes.
7. Dados de demonstração devem ser claramente identificados como dados de teste.

## Conteúdo do repositório

- `apps/web/`: aplicação Next.js inicial.
- `apps/api/`: API NestJS versionada.
- `.github/workflows/ci.yml`: pipeline de verificação para pull requests e pushes em `main`.
- `docker-compose.yml`: serviços locais opcionais de PostgreSQL/pgvector e Redis.
- `docs/`: visão do produto, arquitetura, banco, APIs, IA, integrações, segurança, roadmap e testes.
- `database/`: SQL inicial para PostgreSQL.
- `api/`: contrato OpenAPI inicial.
- `skills/`: instruções para especialidades/agentes de desenvolvimento.
- `prompts/`: prompt mestre para a IA programadora.
- `adr/`: decisões arquiteturais registradas.

## Arquitetura recomendada

- Frontend: Next.js + TypeScript.
- Backend: NestJS + TypeScript.
- Dados: PostgreSQL.
- Autenticação e armazenamento: Supabase Auth/Storage, com autorização validada no backend e RLS no banco.
- Busca visual: embeddings de imagem + pgvector.
- Processamento assíncrono: Redis + BullMQ.
- IA multimodal: provedor selecionado por interface adaptadora; OpenAI ou Gemini podem ser avaliados.
- Hospedagem: escolher após validar requisitos, custos, região e processamento assíncrono.

A arquitetura inicial recomendada é um **monólito modular**, não microsserviços. Os módulos devem ter limites claros para permitir extração futura quando houver necessidade comprovada.

## Como executar localmente

Requisitos: Node.js 22 ou superior, pnpm 11 e Docker (opcional, apenas para os serviços locais).

```bash
pnpm install
cp .env.example .env
docker compose up -d       # opcional nesta fundação; API ainda não persiste dados
pnpm dev
```

Abra `http://localhost:3000`. A API ficará em `http://localhost:4000/api/v1`; `GET /health` retorna `{ "status": "ok" }`. O indicador na tela inicial verifica se a API está acessível.

Comandos de qualidade:

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

## Build estático da demonstração

Para gerar a saída estática do frontend demonstrativo, instale apenas o workspace web usando o lockfile e execute o build com o modo de exportação habilitado:

```bash
pnpm install --frozen-lockfile --filter '@moto-price/web...'
MOTO_PRICE_STATIC_EXPORT=1 pnpm --filter '@moto-price/web' build
```

O artefato fica em `apps/web/out/`. Este processo não implanta a API NestJS nem ativa banco de dados; os produtos continuam sendo exemplos de demonstração.

Detalhes, limitações e próximos passos: `docs/DEVELOPMENT.md`.

## Próximas decisões e implementação

1. Leia `docs/PROJECT.md` e `docs/ARCHITECTURE.md`.
2. Revise as decisões em `adr/`.
3. Revise e teste `database/001_initial_schema.sql` antes de executar migrações.
4. Configure ambientes separados para desenvolvimento, homologação e produção.
5. Não coloque segredos em arquivos versionados.
6. Implemente primeiro catálogo, lojas e ofertas com origem e atualização rastreáveis.
7. Não anuncie integração automática com uma loja até confirmar que o sistema dela oferece um mecanismo autorizado de integração.

## Aviso de escopo

Este repositório contém documentação, um esqueleto executável de frontend e API, e uma configuração inicial de CI. Ainda não implementa catálogo, autenticação, ofertas, persistência ou integrações; não contém credenciais e não está implantado. Esses componentes dependem de implementação, serviços escolhidos e autorização dos parceiros comerciais.
