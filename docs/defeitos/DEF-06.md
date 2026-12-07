# DEF-06 · Ficha aceita data de nascimento no futuro

- **Requisito violado:** RN05
- **Severidade / prioridade:** Baixa / Baixa
- **Ambiente:** API REST (localhost:3000), Node 26, MongoDB 7.0.14, Windows 11; mesmo resultado no GitHub Actions (Docker Compose); perfil secretária
- **Pré-condições:** Logado como joana. Executado em 07/12/2026.

## Passos para reproduzir

1. POST /api/pacientes com dataNascimento = amanhã

## Resultado esperado

RN05: nascimento não posterior a hoje → 400

## Resultado obtido

201

- **Frequência:** 3 de 3 rodadas locais e no CI
- **Evidências:** CT-024
- **Caso de teste:** CT-024
- **Situação:** Aberto
