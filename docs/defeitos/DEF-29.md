# DEF-29 · Sino de notificações sem nome acessível e conversa do assistente não focável

- **Requisito violado:** RNF04
- **Severidade / prioridade:** Média / Média
- **Ambiente:** Interface web (Chrome 143, 1280 px), Windows 11; axe-core 4.10
- **Pré-condições:** Usuário sem notificações não lidas; tela do assistente. Executado em 07/12/2026.

## Passos para reproduzir

1. Abrir /consultas/nova, /notificacoes e /assistente
2. Auditar com axe (WCAG 2.1 AA)

## Resultado esperado

RNF04: todo botão com nome acessível; uso completo pelo teclado

## Resultado obtido

button-name (crítico) no botão .sino; scrollable-region-focusable (sério) em .chat-mensagens

- **Frequência:** 3 de 3 rodadas locais e no CI
- **Evidências:** CT-087b, CT-087d, CT-087e; relatorios/axe/*.json
- **Caso de teste:** CT-087e
- **Situação:** Aberto
