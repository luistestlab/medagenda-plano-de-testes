# DEF-12 · Paciente agenda com menos de 2 horas de antecedência

- **Requisito violado:** RN08
- **Severidade / prioridade:** Média / Média
- **Ambiente:** API REST (localhost:3000), Node 26, MongoDB 7.0.14, Windows 11; mesmo resultado no GitHub Actions (Docker Compose); perfil paciente
- **Pré-condições:** Horário livre entre 10 min e 1h55 a partir de agora. Executado em 07/12/2026.

## Passos para reproduzir

1. Paciente: POST /api/consultas nesse horário

## Resultado esperado

RN08: pelo menos 2 horas → 422

## Resultado obtido

201 (a constante ANTECEDENCIA_MINIMA_PACIENTE vale 2 minutos)

- **Frequência:** 3 de 3 rodadas locais e no CI
- **Evidências:** CT-044
- **Caso de teste:** CT-044
- **Situação:** Aberto
