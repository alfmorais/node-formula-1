# Data Model: CRUD de Times e Pilotos da F1

## Entity Relationship Diagram

```mermaid
erDiagram
    Team ||--o{ Driver : "has"
    Team {
        int id PK
        string name
        string base
        datetime createdAt
        datetime updatedAt
    }
    Driver {
        int id PK
        string name
        int teamId FK
        int carNumber UK
        datetime createdAt
        datetime updatedAt
    }
```

## Prisma Schema

```prisma
model Team {
  id        Int      @id @default(autoincrement())
  name      String
  base      String
  drivers   Driver[]
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model Driver {
  id        Int      @id @default(autoincrement())
  name      String
  carNumber Int      @unique
  teamId    Int
  team      Team     @relation(fields: [teamId], references: [id])
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([name])
}
```

## Validation Rules (Zod)

```typescript
// Team
name: z.string().min(1, "Name is required").max(100)
base: z.string().min(1, "Base is required").max(200)

// Driver
name: z.string().min(1, "Name is required").max(100)
carNumber: z.number().int().positive("Car number must be positive").max(99)
teamId: z.number().int().positive("Team ID must be valid")
```

## API Contracts

### Teams

| Method | Endpoint       | Status | Description         |
|--------|---------------|--------|---------------------|
| GET    | /teams        | 200    | List all teams      |
| GET    | /teams/:id    | 200    | Get team by ID      |
|        |               | 404    | Team not found      |
| POST   | /teams        | 201    | Create team         |
|        |               | 400    | Validation error    |
| PUT    | /teams/:id    | 200    | Update team         |
|        |               | 404    | Team not found      |
| DELETE | /teams/:id    | 204    | Delete team         |
|        |               | 404    | Team not found      |
|        |               | 409    | Team has drivers    |

### Drivers

| Method | Endpoint           | Status | Description              |
|--------|-------------------|--------|--------------------------|
| GET    | /drivers          | 200    | List all drivers         |
| GET    | /drivers?name=X   | 200    | Filter drivers by name   |
| GET    | /drivers/:id      | 200    | Get driver by ID         |
|        |                   | 404    | Driver not found         |
| POST   | /drivers          | 201    | Create driver            |
|        |                   | 400    | Validation error         |
| PUT    | /drivers/:id      | 200    | Update driver            |
|        |                   | 404    | Driver not found         |
| DELETE | /drivers/:id      | 204    | Delete driver            |
|        |                   | 404    | Driver not found         |

### Request/Response Examples

**POST /teams**
```json
// Request
{ "name": "McLaren", "base": "Woking, United Kingdom" }
// Response 201
{ "id": 1, "name": "McLaren", "base": "Woking, United Kingdom", "createdAt": "2026-06-26T00:00:00.000Z", "updatedAt": "2026-06-26T00:00:00.000Z" }
```

**POST /drivers**
```json
// Request
{ "name": "Lando Norris", "carNumber": 4, "teamId": 1 }
// Response 201
{ "id": 1, "name": "Lando Norris", "carNumber": 4, "teamId": 1, "createdAt": "2026-06-26T00:00:00.000Z", "updatedAt": "2026-06-26T00:00:00.000Z" }
```
