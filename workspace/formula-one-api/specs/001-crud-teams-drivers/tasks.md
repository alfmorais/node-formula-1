# Tasks: CRUD de Times e Pilotos da F1

## Phase 1: Setup

- [ ] T001 Initialize npm project with package.json (name: "formula-one-api")
- [ ] T002 Install dependencies: fastify, @fastify/cors, @fastify/swagger, @fastify/swagger-ui, prisma, @prisma/client, zod, tsyringe, reflect-metadata
- [ ] T003 Install devDependencies: typescript, tsx, tsup, vitest, @vitest/coverage-v8, @types/node
- [ ] T004 Configure TypeScript (tsconfig.json strict mode, ES6 target, CommonJS module)
- [ ] T005 Configure Vitest (vitest.config.ts com coverage v8, 100% threshold)
- [ ] T006 Create Prisma schema (schema.prisma com SQLite provider, Team e Driver models)
- [ ] T007 Run prisma generate e prisma migrate dev --name init
- [ ] T008 Create src/ directory structure (routes, controllers, services, repositories, models, schemas, plugins, database)
- [ ] T009 Create tests/ directory structure (unit/services, unit/repositories, integration)
- [ ] T010 [P] Create .env (PORT=3333), .gitignore (node_modules, dist, .env, prisma/*.db)
- [ ] T011 [P] Configure npm scripts (start:dev, start:watch, dist, test, test:coverage)

## Phase 2: Foundational

- [ ] T012 Create Prisma client singleton in src/database/prisma.ts
- [ ] T013 Create DI container in src/container.ts com tsyringe
- [ ] T014 Create Team model type in src/models/team.model.ts
- [ ] T015 Create Driver model type in src/models/driver.model.ts
- [ ] T016 Create Zod schemas for teams in src/schemas/teams.schema.ts
- [ ] T017 Create Zod schemas for drivers in src/schemas/drivers.schema.ts
- [ ] T018 [P] Create Swagger plugin in src/plugins/swagger.ts
- [ ] T019 [P] Create CORS plugin in src/plugins/cors.ts

## Phase 3: User Story 1 - Gerenciar Times (P1)

- [ ] T020 [US1] Create TeamsRepository in src/repositories/teams.repository.ts (Prisma CRUD methods)
- [ ] T021 [US1] Create TeamsService in src/services/teams.service.ts (business logic com DI)
- [ ] T022 [US1] Create TeamsController in src/controllers/teams.controller.ts (request handling)
- [ ] T023 [US1] Create TeamsRoutes in src/routes/teams.routes.ts (Fastify routes: GET, GET/:id, POST, PUT/:id, DELETE/:id)
- [ ] T024 [US1] Register teams routes + plugins in src/server.ts
- [ ] T025 [US1] Write unit tests for TeamsRepository in tests/unit/repositories/teams.repository.test.ts
- [ ] T026 [US1] Write unit tests for TeamsService in tests/unit/services/teams.service.test.ts
- [ ] T027 [US1] Write integration tests for Teams API in tests/integration/teams.api.test.ts

## Phase 4: User Story 2 - Gerenciar Pilotos (P1)

- [ ] T028 [P] [US2] Create DriversRepository in src/repositories/drivers.repository.ts (Prisma CRUD methods)
- [ ] T029 [P] [US2] Create DriversService in src/services/drivers.service.ts (business logic com DI, valida teamId existe)
- [ ] T030 [P] [US2] Create DriversController in src/controllers/drivers.controller.ts (request handling)
- [ ] T031 [P] [US2] Create DriversRoutes in src/routes/drivers.routes.ts (Fastify routes: GET, GET/:id, POST, PUT/:id, DELETE/:id)
- [ ] T032 [US2] Register drivers routes in src/server.ts
- [ ] T033 [US2] Write unit tests for DriversRepository in tests/unit/repositories/drivers.repository.test.ts
- [ ] T034 [US2] Write unit tests for DriversService in tests/unit/services/drivers.service.test.ts
- [ ] T035 [US2] Write integration tests for Drivers API in tests/integration/drivers.api.test.ts

## Phase 5: User Story 3 - Filtrar Pilotos por Nome (P2)

- [ ] T036 [US3] Add findByName method to DriversRepository in src/repositories/drivers.repository.ts
- [ ] T037 [US3] Add search logic to DriversService (query parameter name, case-insensitive)
- [ ] T038 [US3] Add query parameter handling to GET /drivers route in src/routes/drivers.routes.ts
- [ ] T039 [US3] Write tests for name filter in tests/unit/services/drivers.service.test.ts
- [ ] T040 [US3] Write integration test for ?name= filter in tests/integration/drivers.api.test.ts

## Dependencies

```
T001-T011 (Setup) → T012-T019 (Foundational) → T020-T027 (US1: Teams)
T020-T027 (Teams) → T028-T035 (US2: Drivers)
T035 (Drivers base) → T036-T040 (US3: Filter)
```

## Parallel Execution

- T010, T011 podem rodar em paralelo
- T018, T019 podem rodar em paralelo
- T028, T029, T030, T031 podem rodar em paralelo (TS2: Drivers CRUD)

## MVP Scope

MVP = Phase 1 + Phase 2 + Phase 3 (Teams CRUD funcionando)

## Independent Test Criteria

- **US1 (Teams)**: POST/GET/PUT/DELETE /teams funcionam sem pilotos
- **US2 (Drivers)**: POST/GET/PUT/DELETE /drivers funcionam com ao menos 1 time
- **US3 (Filter)**: GET /drivers?name=X retorna pilotos filtrados sem afetar outras rotas
