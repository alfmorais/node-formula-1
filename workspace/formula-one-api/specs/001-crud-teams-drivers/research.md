# Research: CRUD de Times e Pilotos da F1

## Fastify 5 + @fastify/swagger

**Decision**: Usar @fastify/swagger com configuração OpenAPI 3.0
**Rationale**: Fastify 5 suporta nativamente @fastify/swagger para geração automática de documentação. A configuração é feita via plugin com suporte a schemas Zod.
**Alternatives considered**: @fastify/swagger-ui para interface visual em /docs

## Prisma 6 com SQLite

**Decision**: Prisma 6 ORM com SQLite como banco
**Rationale**: SQLite é suficiente para o escopo do projeto (dados locais, sem concorrência pesada). Prisma oferece type-safety, migrations e queries otimizadas.
**Alternatives considered**: better-sqlite3 (menos abstração), PostgreSQL (overkill para o escopo)

## Zod 4 para Validação

**Decision**: Zod 4 para schemas de validação e tipo
**Rationale**: Zod 4 oferece inferência de tipos TypeScript nativa, integração com Fastify via @fastify/type-provider-zod (ou manual). Schemas reutilizáveis entre validação e documentação Swagger.
**Alternatives considered**: @fastify/type-provider-typebox (menos ecossistema)

## tsyringe para DI

**Decision**: tsyringe como container de injeção de dependência
**Rationale**: Leve, nativo TypeScript, suporte a decorators e registro manual. Ideal para arquitetura em camadas.
**Alternatives considered**: inversify (mais pesado), DI manual (menos padronizado)

## Vitest 3 com Cobertura

**Decision**: Vitest 3 + @vitest/coverage-v8
**Rationale**: Compatível com TypeScript nativamente, rápido (esbuild), cobertura via V8. 100% de cobertura obrigatório por constituição.
**Alternatives considered**: Jest (mais lento, config adicional para TS)

## Prisma Schema Design

**Decision**: Auto-increment IDs, timestamps automáticos com @default(now()) e @updatedAt
**Rationale**: Simplicidade e boas práticas. SQLite não suporta UUID nativamente.
**Alternatives considered**: UUID (melhor para distribuído, desnecessário aqui)
