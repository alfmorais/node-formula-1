# Feature Specification: CRUD de Times e Pilotos da F1

**Feature Branch**: `001-crud-teams-drivers`

**Created**: 2026-06-26

**Status**: Draft

**Input**: User description: "Sistema de gerenciamento completo de times e pilotos de Fórmula 1. Deve permitir criar, listar, atualizar e deletar times e pilotos. A listagem de pilotos deve suportar filtro por ID e por nome do piloto. Times devem ter nome e base (cidade/país). Pilotos devem ter nome, time associado e número do carro. A API deve retornar respostas claras com códigos HTTP apropriados e mensagens de erro descritivas para recursos não encontrados ou dados inválidos."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Gerenciar Times (P1)

Como usuário da API, quero criar, listar, atualizar e deletar times de Fórmula 1 para manter o cadastro das equipes atualizado.

**Why this priority**: Times são a entidade base do sistema — pilotos pertencem a times, então o CRUD de times é pré-requisito para as demais funcionalidades.

**Independent Test**: Pode ser testado independentemente via requisições HTTP diretas aos endpoints /teams, sem depender de pilotos ou outras entidades.

**Acceptance Scenarios**:

1. **Given** que não existem times cadastrados, **When** uma requisição GET /teams é feita, **Then** o sistema retorna status 200 com uma lista vazia.
2. **Given** dados válidos de um novo time (nome e base), **When** uma requisição POST /teams é feita, **Then** o sistema retorna status 201 com o time criado.
3. **Given** um time existente com id 1, **When** uma requisição GET /teams/1 é feita, **Then** o sistema retorna status 200 com os dados do time.
4. **Given** um time existente, **When** uma requisição PUT /teams/1 com dados atualizados é feita, **Then** o sistema retorna status 200 com o time atualizado.
5. **Given** um time existente com id 1, **When** uma requisição DELETE /teams/1 é feita, **Then** o sistema retorna status 204 e o time é removido.
6. **Given** um id de time inexistente, **When** uma requisição GET /teams/999 é feita, **Then** o sistema retorna status 404 com mensagem "Team not found".
7. **Given** dados inválidos (ex: nome vazio), **When** uma requisição POST /teams é feita, **Then** o sistema retorna status 400 com erros de validação.

---

### User Story 2 - Gerenciar Pilotos (P1)

Como usuário da API, quero criar, listar, atualizar e deletar pilotos de Fórmula 1 com vínculo a um time, para manter o cadastro dos pilotos atualizado.

**Why this priority**: Pilotos são a entidade principal do domínio, dependente de times. Mesmo nível de prioridade pois o sistema só entrega valor completo com ambas as entidades.

**Independent Test**: Pode ser testado independentemente via requisições HTTP diretas aos endpoints /drivers, assumindo que ao menos um time existe para vincular.

**Acceptance Scenarios**:

1. **Given** que não existem pilotos cadastrados, **When** uma requisição GET /drivers é feita, **Then** o sistema retorna status 200 com uma lista vazia.
2. **Given** dados válidos de um novo piloto (nome, teamId, carNumber), **When** uma requisição POST /drivers é feita, **Then** o sistema retorna status 201 com o piloto criado.
3. **Given** um piloto existente com id 1, **When** uma requisição GET /drivers/1 é feita, **Then** o sistema retorna status 200 com os dados do piloto.
4. **Given** um piloto existente, **When** uma requisição PUT /drivers/1 com dados atualizados é feita, **Then** o sistema retorna status 200 com o piloto atualizado.
5. **Given** um piloto existente com id 1, **When** uma requisição DELETE /drivers/1 é feita, **Then** o sistema retorna status 204 e o piloto é removido.
6. **Given** dados inválidos (ex: teamId inexistente), **When** uma requisição POST /drivers é feita, **Then** o sistema retorna status 400 com erros de validação.

---

### User Story 3 - Filtrar Pilotos por Nome (P2)

Como usuário da API, quero buscar pilotos pelo nome para encontrar rapidamente um piloto específico sem precisar percorrer a lista completa.

**Why this priority**: Funcionalidade de busca essencial para usabilidade da API, mas não bloqueia o CRUD base.

**Independent Test**: Pode ser testado com requisições GET /drivers?name=Hamilton, independente dos demais filtros.

**Acceptance Scenarios**:

1. **Given** pilotos cadastrados com nomes variados, **When** uma requisição GET /drivers?name=Hamilton é feita, **Then** o sistema retorna status 200 com apenas os pilotos cujo nome contém "Hamilton".
2. **Given** nenhum piloto corresponde ao filtro, **When** uma requisição GET /drivers?name=Inexistente é feita, **Then** o sistema retorna status 200 com uma lista vazia.
3. **Given** o parâmetro name está vazio, **When** uma requisição GET /drivers?name= é feita, **Then** o sistema retorna todos os pilotos (comportamento igual à listagem sem filtro).

---

### Edge Cases

- O que acontece ao tentar criar um piloto com teamId que não existe? Retornar 400 com "Team not found".
- O que acontece ao tentar deletar um time que possui pilotos vinculados? Retornar 409 Conflict com mensagem "Cannot delete team with existing drivers".
- O que acontece ao criar um piloto com carNumber duplicado? Retornar 400 com "Car number already in use".
- O que acontece ao buscar piloto por nome com caracteres especiais ou acentos? A busca deve ser case-insensitive e ignorar acentos.
- O que acontece ao enviar um corpo de requisição mal formatado (JSON inválido)? Retornar 400 com "Invalid JSON body".

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Sistema MUST permitir criar um time com nome e base via POST /teams.
- **FR-002**: Sistema MUST listar todos os times via GET /teams.
- **FR-003**: Sistema MUST buscar um time por ID via GET /teams/:id.
- **FR-004**: Sistema MUST atualizar um time existente via PUT /teams/:id.
- **FR-005**: Sistema MUST deletar um time via DELETE /teams/:id.
- **FR-006**: Sistema MUST permitir criar um piloto com nome, teamId e carNumber via POST /drivers.
- **FR-007**: Sistema MUST listar todos os pilotos via GET /drivers.
- **FR-008**: Sistema MUST buscar um piloto por ID via GET /drivers/:id.
- **FR-009**: Sistema MUST atualizar um piloto existente via PUT /drivers/:id.
- **FR-010**: Sistema MUST deletar um piloto via DELETE /drivers/:id.
- **FR-011**: Sistema MUST filtrar pilotos por nome via query parameter ?name= na GET /drivers.
- **FR-012**: Sistema MUST validar que teamId informado existe ao criar/atualizar piloto.
- **FR-013**: Sistema MUST impedir deleção de time que possui pilotos vinculados (status 409).
- **FR-014**: Sistema MUST retornar 404 com mensagem descritiva para recursos não encontrados.
- **FR-015**: Sistema MUST retornar 400 com erros de validação para dados inválidos.
- **FR-016**: Sistema MUST documentar todos os endpoints via Swagger em /docs.

### Key Entities *(include if feature involves data)*

- **Team**: Representa uma equipe de Fórmula 1. Atributos: id, name, base (cidade/país), createdAt, updatedAt.
- **Driver**: Representa um piloto de Fórmula 1. Atributos: id, name, teamId (relacionamento com Team), carNumber, createdAt, updatedAt. Um piloto pertence a um time. Um time pode ter múltiplos pilotos.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Usuários conseguem criar, listar, atualizar e deletar times e pilotos via chamadas HTTP em menos de 200ms cada.
- **SC-002**: 100% dos endpoints documentados no Swagger são funcionais e retornam os códigos HTTP esperados.
- **SC-003**: Filtro por nome retorna resultados corretos em menos de 100ms mesmo com 100+ pilotos cadastrados.
- **SC-004**: Todas as validações de dados inválidos retornam mensagens de erro claras e específicas em português ou inglês.

## Assumptions

- Usuários da API têm acesso à rede e podem fazer requisições HTTP.
- Autenticação não está no escopo desta feature (API pública para ambiente de desenvolvimento/estudos).
- Dados são armazenados em memória ou SQLite (a definir no plano técnico).
- Os nomes dos pilotos podem conter acentos e caracteres especiais (ex: "José").
- O número do carro (carNumber) é único por piloto.
