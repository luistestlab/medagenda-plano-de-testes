# DEF-38: Atestado em PDF termina a data com "vírgula e ponto"

Requisito violado: RN14, RN19  
Severidade / prioridade: Baixa / Baixa  
Ambiente: API REST (localhost:3000) no Docker Compose do medagenda.zip, Windows 11; seed restaurado às 01:40 de 09/12/2026; perfis médico e paciente  
Pré-condições: Consulta realizada com atestadoDias = 2 (Carlos, 09/12/2026 16:00). Encontrado na sessão exploratória de 09/12/2026.

## Passos para reproduzir

1. Como carlos.lima, baixar GET /api/consultas/:id/atestado.pdf
2. Ler o texto do PDF

## Resultado esperado

"... a partir de 09/12/2026."

## Resultado obtido

"... a partir de 09/12/2026,."

## Registro

Frequência: 1 de 1  
Evidências: docs/evidencias/SE-02-sessao.jsonl (01:45:28) e o PDF gerado  
Caso de teste: CT-113  
Situação: Aberto
