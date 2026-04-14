#!/usr/bin/env bash
set -euo pipefail

echo '1/4 Subindo MongoDB no Docker...'
docker compose up -d

echo '2/4 Aguardando inicialização do MongoDB...'
sleep 8

echo '3/4 Inserindo os 5 alunos da prova...'
docker exec -i escola_mongodb mongosh \
  "mongodb://admin:admin123@localhost:27017/admin" \
  --quiet < scripts/01_seed.js

echo '4/4 Executando as consultas da prova...'
mkdir -p outputs
docker exec -i escola_mongodb mongosh \
  "mongodb://admin:admin123@localhost:27017/admin" \
  --quiet < scripts/02_consultas.js | tee outputs/resultado-consultas.txt

sed -E "s/^escola> (\\| )*//; s/^admin> //" outputs/resultado-consultas.txt \
  | sed -E '/^escola> *$/d; /^admin> *$/d; /^\\| /d; /^switched to db escola$/d' \
  > outputs/resultado-consultas-limpo.txt

{
  echo "Data de execução: $(date '+%Y-%m-%d %H:%M:%S %Z')"
  echo
  echo "Container:"
  docker ps --filter name=escola_mongodb --format 'table {{.Names}}\t{{.Image}}\t{{.Status}}'
} > outputs/comprovacao-execucao.txt

echo
echo 'Arquivos gerados:'
echo '- outputs/resultado-consultas.txt'
echo '- outputs/resultado-consultas-limpo.txt'
echo '- outputs/comprovacao-execucao.txt'
