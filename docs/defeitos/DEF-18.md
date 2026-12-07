# DEF-18 · Prontuário aceita atestado com -1 dia

- **Requisito violado:** RN13
- **Severidade / prioridade:** Baixa / Média
- **Ambiente:** API REST (localhost:3000), Node 26, MongoDB 7.0.14, Windows 11; mesmo resultado no GitHub Actions (Docker Compose); perfil médico
- **Pré-condições:** Consulta em atendimento. Executado em 07/12/2026.

## Passos para reproduzir

1. PUT /api/consultas/{id}/prontuario {atestadoDias: -1, diagnostico}

## Resultado esperado

RN13: inteiro de 0 a 15 → 400

## Resultado obtido

200

- **Frequência:** 3 de 3 rodadas locais e no CI
- **Evidências:** CT-064
- **Caso de teste:** CT-064
- **Situação:** Aberto
