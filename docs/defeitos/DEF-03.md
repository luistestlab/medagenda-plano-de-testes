# DEF-03 · Troca da própria senha aceita senha fraca ("123")

- **Requisito violado:** RN03
- **Severidade / prioridade:** Alta / Média
- **Ambiente:** API REST (localhost:3000), Node 26, MongoDB 7.0.14, Windows 11; mesmo resultado no GitHub Actions (Docker Compose); perfil secretária
- **Pré-condições:** Usuário logado com senha atual conhecida. Executado em 07/12/2026.

## Passos para reproduzir

1. PUT /api/perfil/senha {senhaAtual: correta, novaSenha: "123"}

## Resultado esperado

RN03: mínimo de 8 caracteres com maiúscula, minúscula e número também na troca → 400

## Resultado obtido

204 No Content; senha "123" passa a valer

- **Frequência:** 3 de 3 rodadas locais e no CI
- **Evidências:** CT-014
- **Caso de teste:** CT-014
- **Situação:** Aberto
