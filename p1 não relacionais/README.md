# Prova Individual - MongoDB com Docker

Repositório da prova com:
- Docker + MongoDB
- uso de `mongosh`
- banco `escola`
- collection `alunos`
- consultas pedidas no enunciado

## Como eu executei

### 1) Subi o MongoDB

```bash
docker compose up -d
```

Conferi se o container estava de pé:

```bash
docker ps --filter name=escola_mongodb
```

### 2) Rodei o script da prova

```bash
./scripts/03_entrega.sh
```

Esse script faz tudo:
1. prepara o banco `escola`;
2. insere os 5 alunos;
3. executa as 8 consultas;
4. salva os resultados em arquivo.

## Arquivos de saída

- `outputs/resultado-consultas.txt`
- `outputs/resultado-consultas-limpo.txt`
- `outputs/comprovacao-execucao.txt`

## Comandos no mongosh (passo a passo)

Entrar no MongoDB:

```bash
docker exec -it escola_mongodb mongosh "mongodb://admin:admin123@localhost:27017/admin"
```

Selecionar banco e criar coleção:

```javascript
use escola
db.createCollection("alunos")
```

Inserção dos 5 alunos:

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

## Consultas da prova

```javascript
// 1) Buscar todos os alunos
db.alunos.find()

// 2) Buscar alunos do curso ADS
db.alunos.find({ curso: "ADS" })

// 3) Buscar alunos com idade maior que 21
db.alunos.find({ idade: { $gt: 21 } })

// 4) Atualizar a idade de um aluno
db.alunos.updateOne(
  { nome: "João Silva" },
  { $set: { idade: 21 } }
)

// 5) Adicionar uma nova nota a um aluno
db.alunos.updateOne(
  { nome: "Maria Souza" },
  { $push: { notas: 10 } }
)

// 6) Remover um aluno
db.alunos.deleteOne({ nome: "Pedro Lima" })

// 7) Média de notas por aluno
db.alunos.aggregate([
  {
    $project: {
      nome: 1,
      media: { $avg: "$notas" }
    }
  }
])

// 8) Quantidade de alunos por curso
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

## Prints para anexar

Colocar na pasta `prints/` os prints de:
1. subida do Docker;
2. inserção dos dados;
3. consulta 1;
4. consulta 2;
5. consulta 3;
6. consulta 4;
7. consulta 5;
8. consulta 6;
9. consulta 7;
10. consulta 8.

## Entrega no GitHub

```bash
git init
git add .
git commit -m "Prova MongoDB - banco escola"
git branch -M main
git remote add origin <URL_DO_REPOSITORIO>
git push -u origin main
```

## Observação

Não há alunos duplicados no dataset usado, então não houve caso de "provas iguais".
