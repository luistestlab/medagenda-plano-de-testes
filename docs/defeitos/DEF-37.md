# DEF-37: Mensagem longa sem espaços estoura a área da conversa do assistente

Requisito violado: RNF05, RNF07  
Severidade / prioridade: Baixa / Baixa  
Ambiente: Interface web (localhost:8080, Chrome, 1280 px e 390 px) e API no Docker Compose, Windows 11; perfil paciente  
Pré-condições: ana.souza logada. Encontrado na sessão exploratória de 09/12/2026.

## Passos para reproduzir

1. Enviar uma mensagem com 500 letras seguidas, sem espaço
2. Abrir a página Assistente virtual

## Resultado esperado

A mensagem quebra a linha dentro do balão, sem rolagem horizontal

## Resultado obtido

A linha não quebra; a área da conversa ganha rolagem horizontal (conteúdo de 3962 px em 696 px)

## Registro

Frequência: 1 de 1  
Evidências: docs/evidencias/SE-01-mensagem-longa.jpg  
Caso de teste: CT-109  
Situação: Aberto
