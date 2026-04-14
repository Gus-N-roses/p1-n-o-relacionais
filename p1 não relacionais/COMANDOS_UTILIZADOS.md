# Comandos Utilizados na Prova

## Docker

```bash
docker compose up -d
docker ps --filter name=escola_mongodb
```

## Execução automática

```bash
./scripts/03_entrega.sh
```

## Acesso ao mongosh

```bash
docker exec -it escola_mongodb mongosh "mongodb://admin:admin123@localhost:27017/admin"
```

## Comandos no banco

```javascript
use escola
db.createCollection("alunos")
```

```javascript
db.alunos.insertMany([
  {
    nome: "João Silva",
    idade: 20,
    curso: "ADS",
    notas: [7, 8, 9],
    endereco: { cidade: "Maricá", estado: "RJ" }
  },
  {
    nome: "Maria Souza",
    idade: 22,
    curso: "ADS",
    notas: [9, 8, 10],
    endereco: { cidade: "Niterói", estado: "RJ" }
  },
  {
    nome: "Pedro Lima",
    idade: 23,
    curso: "SI",
    notas: [6, 7, 8],
    endereco: { cidade: "São Gonçalo", estado: "RJ" }
  },
  {
    nome: "Ana Costa",
    idade: 21,
    curso: "Engenharia",
    notas: [10, 9, 8],
    endereco: { cidade: "Rio de Janeiro", estado: "RJ" }
  },
  {
    nome: "Lucas Pereira",
    idade: 24,
    curso: "SI",
    notas: [7, 6, 9],
    endereco: { cidade: "Itaboraí", estado: "RJ" }
  }
])
```

```javascript
// 1
db.alunos.find()

// 2
db.alunos.find({ curso: "ADS" })

// 3
db.alunos.find({ idade: { $gt: 21 } })

// 4
db.alunos.updateOne(
  { nome: "João Silva" },
  { $set: { idade: 21 } }
)

// 5
db.alunos.updateOne(
  { nome: "Maria Souza" },
  { $push: { notas: 10 } }
)

// 6
db.alunos.deleteOne({ nome: "Pedro Lima" })

// 7
db.alunos.aggregate([
  {
    $project: {
      nome: 1,
      media: { $avg: "$notas" }
    }
  }
])

// 8
db.alunos.aggregate([
  {
    $group: {
      _id: "$curso",
      quantidade: { $sum: 1 }
    }
  },
  {
    $project: {
      _id: 0,
      curso: "$_id",
      quantidade: 1
    }
  }
])
```
