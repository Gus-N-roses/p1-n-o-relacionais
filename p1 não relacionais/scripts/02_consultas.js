use('escola');

print('\n1) Buscar todos os alunos');
printjson(db.alunos.find().toArray());

print('\n2) Buscar alunos do curso "ADS"');
printjson(db.alunos.find({ curso: 'ADS' }).toArray());

print('\n3) Buscar alunos com idade maior que 21');
printjson(db.alunos.find({ idade: { $gt: 21 } }).toArray());

print('\n4) Atualizar a idade de um aluno (João Silva para 21)');
printjson(db.alunos.updateOne(
  { nome: 'João Silva' },
  { $set: { idade: 21 } }
));
printjson(db.alunos.find({ nome: 'João Silva' }).toArray());

print('\n5) Adicionar uma nova nota a um aluno (Maria Souza recebe nota 10)');
printjson(db.alunos.updateOne(
  { nome: 'Maria Souza' },
  { $push: { notas: 10 } }
));
printjson(db.alunos.find({ nome: 'Maria Souza' }).toArray());

print('\n6) Remover um aluno (Pedro Lima)');
printjson(db.alunos.deleteOne({ nome: 'Pedro Lima' }));
printjson(db.alunos.find().toArray());

print('\n7) Média de notas por aluno');
printjson(db.alunos.aggregate([
  {
    $project: {
      _id: 0,
      nome: 1,
      media: { $avg: '$notas' }
    }
  }
]).toArray());

print('\n8) Quantidade de alunos por curso');
printjson(db.alunos.aggregate([
  {
    $group: {
      _id: '$curso',
      quantidade: { $sum: 1 }
    }
  },
  {
    $project: {
      _id: 0,
      curso: '$_id',
      quantidade: 1
    }
  },
  {
    $sort: { curso: 1 }
  }
]).toArray());
