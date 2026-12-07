# DEF-26 · Relatório financeiro aceita período de 1 ano e 1 dia

- **Requisito violado:** RN17
- **Severidade / prioridade:** Baixa / Baixa
- **Ambiente:** API REST (localhost:3000), Node 26, MongoDB 7.0.14, Windows 11; mesmo resultado no GitHub Actions (Docker Compose); perfil administrador
- **Pré-condições:** Logado como admin. Executado em 07/12/2026.

## Passos para reproduzir

1. Financeiro de 06/12/2025 a 07/12/2026

## Resultado esperado

RN17: período máximo de 1 ano → 400

## Resultado obtido

200 (o limite no código é 366 dias)

- **Frequência:** 3 de 3 rodadas locais e no CI
- **Evidências:** CT-077
- **Caso de teste:** CT-077
- **Situação:** Aberto
