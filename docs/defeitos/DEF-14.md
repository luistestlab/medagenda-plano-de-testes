# DEF-14 · Retorno gratuito aceito sem consulta realizada anterior

- **Requisito violado:** RN10
- **Severidade / prioridade:** Alta / Alta
- **Ambiente:** API REST (localhost:3000), Node 26, MongoDB 7.0.14, Windows 11; mesmo resultado no GitHub Actions (Docker Compose); perfil secretária
- **Pré-condições:** Paciente com consulta só AGENDADA com o mesmo médico. Executado em 07/12/2026.

## Passos para reproduzir

1. Agendar RETORNO depois dela

## Resultado esperado

RN10: retorno exige consulta realizada nos 30 dias anteriores → 422

## Resultado obtido

201 com valor R$ 0,00 (aceita consulta anterior de qualquer status)

- **Frequência:** 3 de 3 rodadas locais e no CI
- **Evidências:** CT-050
- **Caso de teste:** CT-050
- **Situação:** Aberto
