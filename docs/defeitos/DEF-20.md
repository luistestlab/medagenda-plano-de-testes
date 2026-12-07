# DEF-20 · PDF do relatório de consultas mostra hora em UTC e sem ano

- **Requisito violado:** RN19
- **Severidade / prioridade:** Média / Média
- **Ambiente:** API REST (localhost:3000), Node 26, MongoDB 7.0.14, Windows 11; mesmo resultado no GitHub Actions (Docker Compose); perfil administrador
- **Pré-condições:** Consulta às 09:30 (Brasília). Executado em 07/12/2026.

## Passos para reproduzir

1. GET /api/relatorios/consultas.pdf do período

## Resultado esperado

RN19: dd/mm/aaaa hh:mm no horário de Brasília

## Resultado obtido

"02/11 12:30" para uma consulta de 02/11/2026 09:30 (3 h a mais e sem ano)

- **Frequência:** 3 de 3 rodadas locais e no CI
- **Evidências:** CT-070; SE-02
- **Caso de teste:** CT-070
- **Situação:** Aberto
