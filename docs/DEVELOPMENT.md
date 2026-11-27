# Desenvolvimento local e fundação técnica

## Estrutura

- `apps/web`: interface Next.js com App Router, TypeScript e ESLint.
- `apps/api`: API NestJS, TypeScript, prefixo `/api/v1` e testes Jest.
- `docker-compose.yml`: PostgreSQL 16 com pgvector e Redis para desenvolvimento local.
- `.github/workflows/ci.yml`: instalação reproduzível e verificações em pull requests e pushes para `main`.
- `api/openapi.yaml`: contrato de API inicial; o endpoint `GET /health` implementado retorna `{ "status": "ok" }`.

## Requisitos

- Node.js 22 ou superior.
- pnpm 11.25.
- Docker Compose v2, somente se quiser executar PostgreSQL/Redis localmente.

## Inicialização

```bash
pnpm install
cp .env.example .env
docker compose up -d
pnpm dev
```

O frontend fica em `http://localhost:3000`, a API em `http://localhost:4000/api/v1/health`. O Postgres e o Redis são opcionais no estado atual: nenhum dos dois está conectado à aplicação. Os valores de `.env.example` são apenas para desenvolvimento local; configure segredos próprios fora do repositório antes de qualquer implantação.

## Verificações

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

A CI executa as mesmas quatro verificações. A branch principal é protegida apenas se a regra de proteção for configurada no GitHub; o workflow, por si só, não ativa proteção de branch.

## Limites explícitos desta etapa

A interface não mostra ofertas, preços nem compatibilidades de demonstração. A API tem somente o endpoint de saúde. Ainda não há autenticação, conexão com banco, migrations automatizadas, validação de DTOs, módulos de negócio, proteção de rotas, RLS, upload, busca, filas ou observabilidade. O SQL em `database/001_initial_schema.sql` continua ilustrativo e não é executado automaticamente.

## Sequência recomendada

1. Definir contrato e modelo de identidade/autorização.
2. Criar migrations e conexão PostgreSQL; adicionar testes de integração e isolamento multi-loja.
3. Implementar catálogo de produtos e primeira busca textual.
4. Implementar lojas e ofertas reais, incluindo procedência e horário de atualização.
5. Só então conectar importação CSV e um parceiro comercial autorizado.

Não usar as credenciais de desenvolvimento local em homologação ou produção. Não publicar dados de demonstração como ofertas reais.
