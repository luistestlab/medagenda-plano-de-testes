# DEF-05 · Ficha aceita CPF já cadastrado em outro paciente

- **Requisito violado:** RN05
- **Severidade / prioridade:** Alta / Média
- **Ambiente:** API REST (localhost:3000), Node 26, MongoDB 7.0.14, Windows 11; mesmo resultado no GitHub Actions (Docker Compose); perfil secretária
- **Pré-condições:** Ficha com o CPF X já existe. Executado em 07/12/2026.

## Passos para reproduzir

1. POST /api/pacientes com o mesmo CPF X

## Resultado esperado

RN05: CPF único entre os pacientes → 400/409

## Resultado obtido

201; duas fichas com o mesmo CPF (risco de trocar prontuário de paciente)

- **Frequência:** 3 de 3 rodadas locais e no CI
- **Evidências:** CT-023
- **Caso de teste:** CT-023
- **Situação:** Aberto
