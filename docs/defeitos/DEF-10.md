# DEF-10 · Sobreposição parcial de consultas do mesmo médico é aceita

- **Requisito violado:** RN07
- **Severidade / prioridade:** Alta / Alta
- **Ambiente:** API REST (localhost:3000), Node 26, MongoDB 7.0.14, Windows 11; mesmo resultado no GitHub Actions (Docker Compose); perfil secretária
- **Pré-condições:** Consulta da Helena às HH:00 (30 min). Executado em 07/12/2026.

## Passos para reproduzir

1. Agendar outro paciente com a Helena às HH:10

## Resultado esperado

RN07: não pode sobrepor nem parcialmente → 409

## Resultado obtido

201; o médico fica com dois pacientes no mesmo horário (só detecta início idêntico)

- **Frequência:** 3 de 3 rodadas locais e no CI
- **Evidências:** CT-040
- **Caso de teste:** CT-040
- **Situação:** Aberto
