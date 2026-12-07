# DEF-17 · Paciente cancela pelo portal com menos de 24 horas

- **Requisito violado:** RN12
- **Severidade / prioridade:** Média / Média
- **Ambiente:** API REST (localhost:3000), Node 26, MongoDB 7.0.14, Windows 11; mesmo resultado no GitHub Actions (Docker Compose); perfil paciente
- **Pré-condições:** Consulta entre 12h30 e 23h30 a partir de agora. Executado em 07/12/2026.

## Passos para reproduzir

1. Paciente: PATCH /api/consultas/{id}/cancelar

## Resultado esperado

RN12: só até 24 h antes → 422

## Resultado obtido

200 (o limite no código é de 12 horas)

- **Frequência:** 3 de 3 rodadas locais e no CI
- **Evidências:** CT-060; BDD rn12-cancelamento.feature
- **Caso de teste:** CT-060
- **Situação:** Aberto
