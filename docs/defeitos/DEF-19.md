# DEF-19 · Médico registra prontuário em consulta de outro médico

- **Requisito violado:** RN13, matriz 3.1
- **Severidade / prioridade:** Crítica / Alta
- **Ambiente:** API REST (localhost:3000), Node 26, MongoDB 7.0.14, Windows 11; mesmo resultado no GitHub Actions (Docker Compose); perfil médico
- **Pré-condições:** Consulta de outro médico em atendimento. Executado em 07/12/2026.

## Passos para reproduzir

1. PUT /api/consultas/{id}/prontuario com o token de outro médico

## Resultado esperado

RN13: só o médico da consulta → 403

## Resultado obtido

200; prontuário sobrescrito por outro médico

- **Frequência:** 3 de 3 rodadas locais e no CI
- **Evidências:** CT-065
- **Caso de teste:** CT-065
- **Situação:** Aberto
