# DEF-39: Lista de consultas (Agenda e Minhas consultas) mostra o horário em UTC, 3 horas a mais

Requisito violado: RN19  
Severidade / prioridade: Alta / Alta  
Ambiente: Interface web (localhost:8080, Chrome, 1280 px e 390 px) e API no Docker Compose, Windows 11; navegador em UTC-3; perfis secretária e paciente  
Pré-condições: Consultas do Carlos em 09/12/2026 às 08:30 e 16:00 (horário de Brasília), confirmadas no comprovante e no detalhe da consulta. Encontrado na sessão exploratória de 09/12/2026.

## Passos para reproduzir

1. Entrar como carlos.lima e abrir Minhas consultas
2. Entrar como joana.lima e abrir Agenda com a data 09/12/2026
3. Comparar com o painel inicial da recepção e com o detalhe da consulta

## Resultado esperado

RN19: datas e horas no horário de Brasília em toda a interface (08:30 e 16:00)

## Resultado obtido

A lista mostra 11:30 e 19:00 (UTC). O painel inicial, o detalhe da consulta e os PDFs mostram 08:30 e 16:00

## Registro

Frequência: 2 de 2 perfis  
Evidências: docs/evidencias/SE-02-minhas-consultas-utc.jpg, SE-02-agenda-recepcao-utc.jpg e SE-02-detalhe-consulta.jpg  
Caso de teste: CT-118  
Situação: Aberto
