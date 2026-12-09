# DEF-36: Assistente responde "Não entendi" à sugestão "Como cancelo uma consulta?" oferecida pela própria tela

Requisito violado: RF13  
Severidade / prioridade: Baixa / Média  
Ambiente: Interface web (localhost:8080, Chrome, 1280 px e 390 px) e API no Docker Compose, Windows 11; perfil paciente  
Pré-condições: ana.souza logada na página Assistente virtual. Encontrado na sessão exploratória de 09/12/2026.

## Passos para reproduzir

1. Clicar no botão de sugestão "Como cancelo uma consulta?"

## Resultado esperado

RF13: o assistente responde sobre cancelamento de consultas

## Resultado obtido

"Não entendi. Posso ajudar com: próxima consulta, agendar, cancelar, ..."

## Registro

Frequência: 1 de 1  
Evidências: docs/evidencias/SE-01-sessao.jsonl (01:43:38)  
Caso de teste: CT-108  
Situação: Aberto
