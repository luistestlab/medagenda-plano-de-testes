# DEF-13 · Consultas confirmadas não contam no limite de 3 futuras

- **Requisito violado:** RN09
- **Severidade / prioridade:** Média / Média
- **Ambiente:** API REST (localhost:3000), Node 26, MongoDB 7.0.14, Windows 11; mesmo resultado no GitHub Actions (Docker Compose); perfil secretária
- **Pré-condições:** Paciente com 3 consultas futuras CONFIRMADAS. Executado em 07/12/2026.

## Passos para reproduzir

1. Agendar a 4ª consulta

## Resultado esperado

RN09: agendadas ou confirmadas contam → 422

## Resultado obtido

201; o paciente fica com 4 consultas futuras (só conta AGENDADA)

- **Frequência:** 3 de 3 rodadas locais e no CI
- **Evidências:** CT-047; BDD rn09-limite.feature
- **Caso de teste:** CT-047
- **Situação:** Aberto
