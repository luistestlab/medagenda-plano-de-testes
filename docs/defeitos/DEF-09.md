# DEF-09 · Agendamento aceito fora do bloco da agenda (fim do bloco)

- **Requisito violado:** RN07
- **Severidade / prioridade:** Média / Média
- **Ambiente:** API REST (localhost:3000), Node 26, MongoDB 7.0.14, Windows 11; mesmo resultado no GitHub Actions (Docker Compose); perfil secretária
- **Pré-condições:** Helena atende 08h–12h, consultas de 30 min. Executado em 07/12/2026.

## Passos para reproduzir

1. Agendar Helena às 11:40 (terminaria 12:10)
2. Agendar Helena às 12:00 (começa no fim do bloco)

## Resultado esperado

RN07: início + duração ≤ fim do bloco → 422

## Resultado obtido

201 nos dois casos (só compara o início com o fim do bloco)

- **Frequência:** 3 de 3 rodadas locais e no CI
- **Evidências:** CT-039; BDD rn07-agenda.feature
- **Caso de teste:** CT-039
- **Situação:** Aberto
