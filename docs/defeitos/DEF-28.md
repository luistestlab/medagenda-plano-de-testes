# DEF-28 · Assistente informa a consulta mais distante como "próxima consulta"

- **Requisito violado:** RN18
- **Severidade / prioridade:** Alta / Alta
- **Ambiente:** Interface web (Chrome 143, 1280 px), Windows 11 e API; perfil paciente
- **Pré-condições:** ana.souza com consultas em 10/12, 15/12 e 21/12/2026. Executado em 07/12/2026.

## Passos para reproduzir

1. Perguntar "Quando é minha próxima consulta?"

## Resultado esperado

RN18: a consulta ativa mais próxima (10/12/2026)

## Resultado obtido

"Sua próxima consulta é em 21/12/2026, 14:30…" (a mais distante)

- **Frequência:** 3 de 3 rodadas locais e no CI
- **Evidências:** CT-082; SE-01; Figura 13
- **Caso de teste:** CT-082
- **Situação:** Aberto
