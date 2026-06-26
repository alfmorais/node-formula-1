# Implementation Plan: CRUD de Times e Pilotos da F1

**Branch**: `001-crud-teams-drivers` | **Date**: 2026-06-26 | **Spec**: specs/001-crud-teams-drivers/spec.md

**Input**: Feature specification from `specs/001-crud-teams-drivers/spec.md`

## Summary

API RESTful para gerenciamento de times e pilotos de Fórmula 1 com CRUD completo. A stack utiliza Node.js 24 + Fastify 5 + Prisma 6 (SQLite) + Zod 4 + Vitest 3, seguindo arquitetura em camadas com DI via tsyringe.

## Technical Context

**Language/Version**: Node.js 24 LTS, TypeScript 5.8 strict mode

**Primary Dependencies**: Fastify 5, @fastify/cors, @fastify/swagger, Prisma 6, Zod 4, tsyringe

**Storage**: SQLite via Prisma 6 ORM

**Testing**: Vitest 3 com @vitest/coverage-v8 (100% coverage obrigatório)

**Target Platform**: Linux (API REST HTTP)

**Project Type**: Web service (API REST)

**Performance Goals**: Respostas em <200ms para CRUD, <100ms para filtro por nome

**Constraints**: 100% de cobertura de testes, validação Zod em todas as entradas, documentação Swagger automática

**Scale/Scope**: Até 100+ pilotos e 20+ times

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- ✅ TypeScript strict mode obrigatório
- ✅ Fastify como framework exclusivo
- ✅ Arquitetura em camadas (Routers → Services → Repositories → Models)
- ✅ Injeção de Dependência com tsyringe
- ✅ Testes Vitest com 100% de cobertura
- ✅ Validação Zod em todas as entradas
- ✅ Documentação Swagger em /docs
- ✅ Clean Code e SOLID
- ✅ Prisma como ORM com SQLite

## Project Structure

### Documentation (this feature)

```text
specs/001-crud-teams-drivers/
├── spec.md              # Feature specification
├── plan.md              # This file
├── research.md          # Technical research
├── data-model.md        # Data model design
├── quickstart.md        # Validation guide
├── contracts/           # API contracts
└── tasks.md             # Task breakdown (next step)
```

### Source Code (repository root)

```text
src/
├── server.ts                 # Fastify entry point
├── routes/
│   ├── teams.routes.ts       # Team route definitions
│   └── drivers.routes.ts     # Driver route definitions
├── controllers/
│   ├── teams.controller.ts   # Team request handling
│   └── drivers.controller.ts # Driver request handling
├── services/
│   ├── teams.service.ts      # Team business logic
│   └── drivers.service.ts    # Driver business logic
├── repositories/
│   ├── teams.repository.ts   # Team data access
│   └── drivers.repository.ts # Driver data access
├── models/
│   ├── team.model.ts         # Team entity type
│   └── driver.model.ts       # Driver entity type
├── schemas/
│   ├── teams.schema.ts       # Zod schemas for teams
│   └── drivers.schema.ts     # Zod schemas for drivers
├── plugins/
│   ├── swagger.ts            # Swagger setup
│   └── cors.ts               # CORS setup
├── container.ts              # tsyringe DI container setup
└── database/
    └── prisma.ts             # Prisma client singleton

prisma/
├── schema.prisma             # Prisma schema
└── migrations/               # Database migrations

tests/
├── unit/
│   ├── services/
│   │   ├── teams.service.test.ts
│   │   └── drivers.service.test.ts
│   └── repositories/
│       ├── teams.repository.test.ts
│       └── drivers.repository.test.ts
└── integration/
    ├── teams.api.test.ts
    └── drivers.api.test.ts
```

**Structure Decision**: Single project com arquitetura em camadas (Routers → Controllers → Services → Repositories → Models), seguindo a constituição do projeto.

## Complexity Tracking

N/A — Nenhuma violação da constituição.
