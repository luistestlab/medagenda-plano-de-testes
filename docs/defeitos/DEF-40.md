# DEF-40: Detalhe da consulta mostra botões de receita e atestado que não existem para aquela consulta

Requisito violado: RN14, RNF07  
Severidade / prioridade: Baixa / Baixa  
Ambiente: Interface web (localhost:8080, Chrome, 1280 px e 390 px) e API no Docker Compose, Windows 11; perfis paciente e médico  
Pré-condições: Consultas realizadas do Carlos em 09/12/2026: a das 08:30 sem dias de atestado e a das 16:00 sem prescrição. Encontrado na sessão exploratória de 09/12/2026.

## Passos para reproduzir

1. Como carlos.lima ou helena.costa, abrir o detalhe da consulta das 16:00 e clicar em Receita (PDF)
2. Abrir o detalhe da consulta das 08:30 e clicar em Atestado (PDF)

## Resultado esperado

RN14: receita só para consulta com prescrição e atestado só para consulta com dias de atestado; a tela não oferece documento que não existe

## Resultado obtido

Os botões aparecem nas duas consultas; a API responde 404 "Consulta sem prescrição" e "Consulta sem atestado"

## Registro

Frequência: 2 de 2  
Evidências: docs/evidencias/SE-02-detalhe-consulta.jpg e SE-02-sessao.jsonl (02:04 e 02:16)  
Caso de teste: CT-119  
Situação: Aberto
