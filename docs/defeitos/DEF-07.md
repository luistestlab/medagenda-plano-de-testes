# DEF-07 · Secretária vê o prontuário completo ao abrir uma consulta

- **Requisito violado:** RNF02, matriz 3.1 (Ver prontuário: Secretária = Não)
- **Severidade / prioridade:** Crítica / Alta
- **Ambiente:** API REST (localhost:3000), Node 26, MongoDB 7.0.14, Windows 11; mesmo resultado no GitHub Actions (Docker Compose); perfil secretária
- **Pré-condições:** Consulta REALIZADA com prontuário. Executado em 07/12/2026.

## Passos para reproduzir

1. GET /api/consultas/{id} como joana.lima

## Resultado esperado

Prontuário (dado sensível) não visível à secretária

## Resultado obtido

200 com queixa, anamnese, diagnóstico (ex.: "Hipertensão arterial estágio 1") e prescrição

- **Frequência:** 3 de 3 rodadas locais e no CI
- **Evidências:** CT-032
- **Caso de teste:** CT-032
- **Situação:** Aberto
