# DEF-22 · Lembrete é enviado para consulta cancelada

- **Requisito violado:** RN15, RF12
- **Severidade / prioridade:** Média / Média
- **Ambiente:** API REST (localhost:3000), Node 26, MongoDB 7.0.14, Windows 11; mesmo resultado no GitHub Actions (Docker Compose); rotina de lembretes (a cada 5 min)
- **Pré-condições:** Consulta CANCELADA nas próximas 24 h (Fernanda, 07/12/2026 15:00). Executado em 07/12/2026.

## Passos para reproduzir

1. Aguardar a rotina de lembretes
2. Consultar notificacaos tipo LEMBRETE no MongoDB

## Resultado esperado

RN15: lembrete só para consultas ativas

## Resultado obtido

Notificação "Você tem consulta com Dra. Helena Costa em 07/12/2026, 15:00" para a consulta cancelada

- **Frequência:** 1 de 1 (rotina)
- **Evidências:** docs/evidencias/CT-073-lembretes.json
- **Caso de teste:** CT-073
- **Situação:** Aberto
