# DEF-23 · Relatório de consultas exclui o dia final do período

- **Requisito violado:** RN16
- **Severidade / prioridade:** Média / Média
- **Ambiente:** API REST (localhost:3000), Node 26, MongoDB 7.0.14, Windows 11; mesmo resultado no GitHub Actions (Docker Compose); perfil administrador
- **Pré-condições:** Consulta realizada no dia D. Executado em 07/12/2026.

## Passos para reproduzir

1. Relatório de D-30 até D
2. Relatório de D até D

## Resultado esperado

RN16: período inclui o dia inicial e o final

## Resultado obtido

A consulta do dia D não aparece; relatório de um único dia vem sempre vazio (total 0)

- **Frequência:** 3 de 3 rodadas locais e no CI
- **Evidências:** CT-074, CT-098; SE-02
- **Caso de teste:** CT-074
- **Situação:** Aberto
