# DEF-31 · Busca de paciente pelo CPF completo não encontra a ficha

- **Requisito violado:** RF03
- **Severidade / prioridade:** Média / Média
- **Ambiente:** API REST (localhost:3000), Node 26, MongoDB 7.0.14, Windows 11; mesmo resultado no GitHub Actions (Docker Compose) e interface; perfil secretária
- **Pré-condições:** Ficha com CPF 562.452.640-73. Executado em 07/12/2026.

## Passos para reproduzir

1. GET /api/pacientes?busca=56245264073
2. GET /api/pacientes?busca=562.452.640-73

## Resultado esperado

RF03: busca por CPF encontra a ficha

## Resultado obtido

Lista vazia nos dois formatos (só encontra até 3 dígitos seguidos)

- **Frequência:** 3 de 3 rodadas locais e no CI
- **Evidências:** CT-091
- **Caso de teste:** CT-091
- **Situação:** Aberto
