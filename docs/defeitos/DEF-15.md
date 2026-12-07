# DEF-15 · Atendimento pode ser iniciado em outro dia que não o da consulta

- **Requisito violado:** RN11
- **Severidade / prioridade:** Média / Baixa
- **Ambiente:** API REST (localhost:3000), Node 26, MongoDB 7.0.14, Windows 11; mesmo resultado no GitHub Actions (Docker Compose); perfil médico
- **Pré-condições:** Consulta confirmada daqui a 4 dias. Executado em 07/12/2026.

## Passos para reproduzir

1. Médico: PATCH /api/consultas/{id}/iniciar

## Resultado esperado

RN11: Em atendimento só no dia da consulta → 422

## Resultado obtido

200; status EM_ATENDIMENTO

- **Frequência:** 3 de 3 rodadas locais e no CI
- **Evidências:** CT-055
- **Caso de teste:** CT-055
- **Situação:** Aberto
