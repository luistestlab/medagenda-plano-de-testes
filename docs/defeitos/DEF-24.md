# DEF-24 · Taxa de faltas calculada sobre o total de consultas

- **Requisito violado:** RN16
- **Severidade / prioridade:** Média / Baixa
- **Ambiente:** API REST (localhost:3000), Node 26, MongoDB 7.0.14, Windows 11; mesmo resultado no GitHub Actions (Docker Compose); perfil administrador
- **Pré-condições:** Novembro/2026: 57 realizadas, 11 faltas, 81 consultas. Executado em 07/12/2026.

## Passos para reproduzir

1. GET /api/relatorios/consultas?inicio=2026-11-01&fim=2026-11-30

## Resultado esperado

RN16: faltas ÷ (realizadas + faltas) = 16,2%

## Resultado obtido

13,6% (faltas ÷ total)

- **Frequência:** 3 de 3 rodadas locais e no CI
- **Evidências:** CT-075; SE-02
- **Caso de teste:** CT-075
- **Situação:** Aberto
