# Formula One API

API RESTful para gerenciamento de times e pilotos de Fórmula 1, construída com Node.js 24 + Fastify 5 + TypeScript.

## Stack

- **Runtime:** Node.js 24 LTS
- **Linguagem:** TypeScript 5.8 (strict mode)
- **Framework:** Fastify 5 com Swagger, CORS
- **ORM:** Prisma 6 + SQLite
- **Validação:** Zod 4
- **DI:** tsyringe
- **Testes:** Vitest 3 (100% cobertura)

## Arquitetura

```
src/
├── routes/        # Definição de rotas + schemas OpenAPI
├── controllers/   # Handler das requisições HTTP
├── services/      # Regras de negócio
├── repositories/  # Acesso a dados (Prisma)
├── models/        # Interfaces TypeScript
├── schemas/       # Schemas Zod + JSON Schema para Swagger
├── plugins/       # Plugins Fastify (Swagger, CORS)
├── database/      # Singleton Prisma Client
└── container.ts   # Container DI (tsyringe)
```

## Endpoints

### Teams
| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/teams` | Listar todos os times |
| GET | `/teams/:id` | Buscar time por ID |
| POST | `/teams` | Criar time |
| PUT | `/teams/:id` | Atualizar time |
| DELETE | `/teams/:id` | Deletar time |

### Drivers
| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/drivers` | Listar pilotos (filtro opcional `?name=`) |
| GET | `/drivers/:id` | Buscar piloto por ID |
| POST | `/drivers` | Criar piloto |
| PUT | `/drivers/:id` | Atualizar piloto |
| DELETE | `/drivers/:id` | Deletar piloto |

## Como rodar

```bash
# Instalar dependências
npm install

# Configurar variáveis de ambiente
# .env já criado com PORT=3333 e DATABASE_URL

# Gerar Prisma Client e criar banco
npx prisma generate
npx prisma migrate dev

# Rodar em desenvolvimento
npm run start:dev

# Rodar com hot reload
npm run start:watch

# Rodar testes
npm run test

# Ver cobertura
npm run test:coverage
```

Acessar Swagger UI em `http://localhost:3333/docs`

## Requisitos

- Node.js 24 LTS
- npm 10+
