# DEF-25 · Relatório financeiro soma consultas não realizadas

- **Requisito violado:** RN17
- **Severidade / prioridade:** Alta / Alta
- **Ambiente:** API REST (localhost:3000), Node 26, MongoDB 7.0.14, Windows 11; mesmo resultado no GitHub Actions (Docker Compose); perfil administrador
- **Pré-condições:** Novembro/2026. Executado em 07/12/2026.

## Passos para reproduzir

1. GET /api/relatorios/financeiro?inicio=2026-11-01&fim=2026-11-30

## Resultado esperado

RN17: receita = soma das realizadas (R$ 13.900,00); atendimentos = 57

## Resultado obtido

Receita R$ 17.200,00 e 70 atendimentos (inclui canceladas, agendadas e confirmadas; só exclui faltas)

- **Frequência:** 3 de 3 rodadas locais e no CI
- **Evidências:** CT-076; SE-02; Figura 12
- **Caso de teste:** CT-076
- **Situação:** Aberto
