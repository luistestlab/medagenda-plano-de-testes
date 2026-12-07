# DEF-16 · Consulta realizada (estado final) pode ser cancelada

- **Requisito violado:** RN11
- **Severidade / prioridade:** Alta / Alta
- **Ambiente:** API REST (localhost:3000), Node 26, MongoDB 7.0.14, Windows 11; mesmo resultado no GitHub Actions (Docker Compose); perfil secretária
- **Pré-condições:** Consulta REALIZADA. Executado em 07/12/2026.

## Passos para reproduzir

1. PATCH /api/consultas/{id}/cancelar {motivo}

## Resultado esperado

RN11: estados finais não mudam → 422

## Resultado obtido

200; consulta vira CANCELADA e some do faturamento e do histórico do paciente

- **Frequência:** 3 de 3 rodadas locais e no CI
- **Evidências:** CT-057
- **Caso de teste:** CT-057
- **Situação:** Aberto
