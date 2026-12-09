# DEF-35: Lembrete é enviado para consulta já realizada

Requisito violado: RN15, RF12  
Severidade / prioridade: Média / Média  
Ambiente: API REST (localhost:3000) no Docker Compose do medagenda.zip, Windows 11; seed restaurado às 01:40 de 09/12/2026; rotina de lembretes  
Pré-condições: Carlos com consulta confirmada em 09/12/2026 08:30 (dentro das próximas 24 h). Encontrado na sessão exploratória de 09/12/2026.

## Passos para reproduzir

1. Como helena.costa, iniciar, registrar o prontuário e finalizar a consulta (01:44)
2. Aguardar a rotina de lembretes
3. Como carlos.lima, abrir GET /api/notificacoes

## Resultado esperado

RN15: lembrete só para consultas ativas; consulta Realizada não recebe lembrete

## Resultado obtido

Às 01:45:26 chegou "Você tem consulta com Dra. Helena Costa em 09/12/2026, 08:30." para a consulta já realizada

## Registro

Frequência: 1 de 1 (rotina)  
Evidências: docs/evidencias/SE-02-sessao.jsonl (01:44 a 01:45)  
Caso de teste: CT-110  
Situação: Aberto
