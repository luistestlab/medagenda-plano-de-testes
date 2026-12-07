# DEF-27 · Assistente não orienta ligar 192 quando a urgência é escrita com maiúsculas

- **Requisito violado:** RN18
- **Severidade / prioridade:** Crítica / Alta
- **Ambiente:** Interface web (Chrome 143, 1280 px), Windows 11 e API; perfil paciente
- **Pré-condições:** Paciente logado no assistente. Executado em 07/12/2026.

## Passos para reproduzir

1. Enviar "DESMAIO", "DOR NO PEITO", "Dor no peito forte agora" ou "Estou com FALTA DE AR"

## Resultado esperado

RN18: orientação de ligar para o SAMU (192) independentemente de maiúsculas e acentos

## Resultado obtido

"Não entendi…" ou "Não posso avaliar sintomas…"; nenhuma menção ao 192

- **Frequência:** 3 de 3 rodadas locais e no CI
- **Evidências:** CT-080; SE-01; Figura 13
- **Caso de teste:** CT-080
- **Situação:** Aberto
