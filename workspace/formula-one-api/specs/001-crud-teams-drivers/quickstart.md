# Quickstart: CRUD de Times e Pilotos da F1

## Pré-requisitos

- Node.js 24 LTS
- npm 10+

## Setup

```bash
# Instalar dependências
npm install

# Gerar Prisma client e rodar migrations
npx prisma generate
npx prisma migrate dev --name init

# Rodar em desenvolvimento
npm run start:dev

# Rodar testes
npm run test

# Ver cobertura
npm run test -- --coverage
```

## Validação Manual

### Times

```bash
# Criar time
curl -X POST http://localhost:3333/teams \
  -H "Content-Type: application/json" \
  -d '{"name":"McLaren","base":"Woking, United Kingdom"}'

# Listar times
curl http://localhost:3333/teams

# Buscar time por ID
curl http://localhost:3333/teams/1

# Atualizar time
curl -X PUT http://localhost:3333/teams/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"McLaren Racing","base":"Woking, UK"}'

# Deletar time
curl -X DELETE http://localhost:3333/teams/1
```

### Pilotos

```bash
# Criar piloto
curl -X POST http://localhost:3333/drivers \
  -H "Content-Type: application/json" \
  -d '{"name":"Lando Norris","carNumber":4,"teamId":1}'

# Listar pilotos
curl http://localhost:3333/drivers

# Filtrar por nome
curl "http://localhost:3333/drivers?name=Norris"

# Buscar por ID
curl http://localhost:3333/drivers/1

# Atualizar piloto
curl -X PUT http://localhost:3333/drivers/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Lando Norris","carNumber":4,"teamId":1}'

# Deletar piloto
curl -X DELETE http://localhost:3333/drivers/1
```

### Swagger UI

Acessar http://localhost:3333/docs para documentação interativa.

## Cenários de Teste

1. **CRUD Times**: Criar → Listar → Buscar por ID → Atualizar → Deletar → Confirmar lista vazia
2. **CRUD Pilotos**: Criar com teamId válido → Listar → Buscar por ID → Atualizar → Deletar
3. **Filtro**: Criar múltiplos pilotos → Buscar por nome parcial → Confirmar filtro correto
4. **Time com pilotos**: Criar time + pilotos → Tentar deletar time → Esperar 409
5. **Validação**: Enviar dados inválidos → Esperar 400 com mensagem de erro
6. **404**: Buscar ID inexistente → Esperar 404 com mensagem descritiva
