# DEF-21 · "Marcar todas como lidas" marca só as 10 mais recentes

- **Requisito violado:** RN15
- **Severidade / prioridade:** Baixa / Baixa
- **Ambiente:** API REST (localhost:3000), Node 26, MongoDB 7.0.14, Windows 11; mesmo resultado no GitHub Actions (Docker Compose); perfil paciente
- **Pré-condições:** Paciente com 12 notificações não lidas. Executado em 07/12/2026.

## Passos para reproduzir

1. PATCH /api/notificacoes/lidas
2. GET /api/notificacoes/contagem

## Resultado esperado

RN15: todas marcadas; contador 0

## Resultado obtido

Contador = 2

- **Frequência:** 3 de 3 rodadas locais e no CI
- **Evidências:** CT-072
- **Caso de teste:** CT-072
- **Situação:** Aberto
