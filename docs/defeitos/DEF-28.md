# DEF-28: Assistente informa a consulta mais distante como "próxima consulta"

Requisito violado: RN18  
Severidade / prioridade: Alta / Alta  
Ambiente: Interface web (Chrome 143, 1280 px), Windows 11 e API; perfil paciente  
Pré-condições: ana.souza com consultas em 10/12, 15/12 e 21/12/2026. Executado em 07/12/2026.

## Passos para reproduzir

1. Perguntar "Quando é minha próxima consulta?"

## Resultado esperado

RN18: a consulta ativa mais próxima (10/12/2026)

## Resultado obtido

"Sua próxima consulta é em 21/12/2026, 14:30…" (a mais distante)

## Registro

Frequência: 3 de 3 rodadas locais e no CI  
Evidências: CT-082; SE-01; Figura 13  
Caso de teste: CT-082  
Situação: Aberto

## Observação da sessão exploratória de 09/12/2026

O assistente responde com a consulta futura mais distante. A Ana, com consultas em 14/12, 15/12 e 21/12, recebeu 21/12. Depois de cancelar a de 21/12, passou a receber 15/12, e não 14/12. O Carlos, com 08:30 e 16:00 no mesmo dia, recebeu 16:00. Registro: docs/evidencias/SE-01-sessao.jsonl (caso CT-107).
