# DEF-30 · Requisições simultâneas criam consultas duplicadas no mesmo horário

- **Requisito violado:** RNF06, RN07
- **Severidade / prioridade:** Média / Média
- **Ambiente:** API REST (localhost:3000), Node 26, MongoDB 7.0.14, Windows 11; mesmo resultado no GitHub Actions (Docker Compose); perfis secretária e admin
- **Pré-condições:** Horário livre da Marina. Executado em 07/12/2026.

## Passos para reproduzir

1. Enviar 3 POST /api/consultas em paralelo para o mesmo médico e início

## Resultado esperado

RNF06: só 1 consulta criada

## Resultado obtido

3 consultas criadas (201, 201, 201)

- **Frequência:** 3 de 3 rodadas locais e no CI
- **Evidências:** CT-052
- **Caso de teste:** CT-052
- **Situação:** Aberto
