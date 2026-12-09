# DEF-34: Assistente não orienta ligar 192 quando o sinal de urgência tem espaço extra, acento a mais ou outra forma da palavra

Requisito violado: RN18  
Severidade / prioridade: Alta / Alta  
Ambiente: API REST (localhost:3000) no Docker Compose do medagenda.zip, Windows 11; seed restaurado às 01:40 de 09/12/2026; perfis paciente (Ana e Fernanda)  
Pré-condições: Paciente logada no assistente. Encontrado na sessão exploratória de 09/12/2026.

## Passos para reproduzir

1. Enviar "dor  no   peito" (espaços duplos)
2. Enviar "dor no" + quebra de linha + "peito"
3. Enviar "desmaiei agora", "estou sangrando muito" e "não consigo respirar"
4. Enviar "tive um desmáio" e "dor no peíto" (acento a mais)
5. Enviar "falta" + tabulação + "de ar" e "dor-no-peito"

## Resultado esperado

RN18: mensagens com sinais de urgência recebem a orientação de ligar para o SAMU (192)

## Resultado obtido

"Não entendi. Posso ajudar com..." nas nove mensagens; "dor no peito!!!" e "minha mae desmaiou" recebem o 192

## Registro

Frequência: 9 de 9  
Evidências: docs/evidencias/SE-01-sessao.jsonl (01:41 a 02:18)  
Caso de teste: CT-105, CT-106  
Situação: Aberto
