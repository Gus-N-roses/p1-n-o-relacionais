use('escola');

// Limpeza para sempre começar a prova do mesmo ponto.
db.alunos.drop();

const alunos = [
  {
    nome: 'João Silva',
    idade: 20,
    curso: 'ADS',
    notas: [7, 8, 9],
    endereco: { cidade: 'Maricá', estado: 'RJ' }
  },
  {
    nome: 'Maria Souza',
    idade: 22,
    curso: 'ADS',
    notas: [9, 8, 10],
    endereco: { cidade: 'Niterói', estado: 'RJ' }
  },
  {
    nome: 'Pedro Lima',
    idade: 23,
    curso: 'SI',
    notas: [6, 7, 8],
    endereco: { cidade: 'São Gonçalo', estado: 'RJ' }
  },
  {
    nome: 'Ana Costa',
    idade: 21,
    curso: 'Engenharia',
    notas: [10, 9, 8],
    endereco: { cidade: 'Rio de Janeiro', estado: 'RJ' }
  },
  {
    nome: 'Lucas Pereira',
    idade: 24,
    curso: 'SI',
    notas: [7, 6, 9],
    endereco: { cidade: 'Itaboraí', estado: 'RJ' }
  }
];

db.alunos.insertMany(alunos);

print('\nBase preparada: banco escola, coleção alunos e 5 alunos inseridos.\n');
