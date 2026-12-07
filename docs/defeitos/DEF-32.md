# DEF-32 · "Quero cancelar minha consulta" recebe a resposta de próxima consulta

- **Requisito violado:** RF13, RN18
- **Severidade / prioridade:** Baixa / Baixa
- **Ambiente:** API REST (localhost:3000), Node 26, MongoDB 7.0.14, Windows 11; mesmo resultado no GitHub Actions (Docker Compose); perfil paciente
- **Pré-condições:** Paciente logado. Executado em 07/12/2026.

## Passos para reproduzir

1. Enviar "quero cancelar minha consulta"

## Resultado esperado

Orientação de cancelamento (até 24 h, menu Minhas consultas)

## Resultado obtido

"Sua próxima consulta é em 21/12/2026…"

- **Frequência:** 3 de 3 rodadas locais e no CI
- **Evidências:** CT-100; SE-01
- **Caso de teste:** CT-100
- **Situação:** Aberto
