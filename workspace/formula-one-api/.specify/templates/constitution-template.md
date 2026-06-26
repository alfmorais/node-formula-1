# Formula One API Constitution

## Core Principles

### I. Layered Architecture
Arquitetura em camadas obrigatória: **Routers → Services → Repositories → Models**. Cada camada tem responsabilidade única e bem definida. Routers gerenciam rotas e validação de entrada. Services contêm regras de negócio. Repositories abstraem acesso a dados. Models definem entidades e tipos.

### II. Dependency Injection
Injeção de Dependência é obrigatória em toda a aplicação. Nenhum serviço, repositório ou componente deve instanciar suas dependências diretamente. Use DI para desacoplar camadas, facilitar testes e permitir substituição de implementações.

### III. Test-First com 100% de Cobertura (NON-NEGOTIABLE)
Todo código deve ser coberto por testes unitários com 100% de cobertura mínima. Testes são escritos antes ou junto com a implementação. Nenhum código pode ser mesclado sem testes equivalentes. Mock de dependências via DI é obrigatório nos testes.

### IV. Clean Code & SOLID
Código limpo e princípios SOLID são obrigatórios: Responsabilidade Única, Aberto/Fechado, Substituição de Liskov, Segregação de Interfaces, Inversão de Dependência. Nomes significativos, funções pequenas, sem comentários desnecessários. Código deve ser autoexplicativo.

### V. TypeScript Moderno & Fastify
TypeScript estrito obrigatório. Uso de tipos avançados, generics, enums, interfaces. Fastify como framework HTTP exclusivo com suporte a plugins e hooks. Swagger/OpenAPI para documentação automática de todas as rotas via @fastify/swagger.

## Stack Obrigatória

- **Runtime:** Node.js 24+ (latest LTS)
- **Linguagem:** TypeScript 5.8+ (strict mode, latest stable)
- **Framework:** Fastify 5+ com @fastify/cors e @fastify/swagger
- **Testes:** Vitest 3+ com @vitest/coverage-v8 (100% obrigatório)
- **DI:** tsyringe (manual injection container)
- **Validação:** Zod 4+ (schema validation nativa)
- **Banco:** Prisma 6+ (ORM oficial, SQLite como padrão)

## Workflow de Desenvolvimento

1. **Especificação** via SpecKit (spec → plan → tasks → implement)
2. **Implementação** seguindo TDD: teste → código → refatora
3. **Validação** com `npm run test` (100% coverage obrigatório)
4. **Documentação** via Swagger acessível em /docs
5. **Commits** descritivos seguindo conventional commits

## Governance

Esta constituição substitui quaisquer práticas anteriores. Amendments requerem documentação, aprovação e plano de migração. Todo PR deve verificar conformidade com os princípios acima. Complexidade deve ser justificada.

**Version**: 1.1.0 | **Ratified**: 2026-06-26 | **Last Amended**: 2026-06-26
