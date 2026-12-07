# DEF-11 · Recepção consegue agendar consulta no passado

- **Requisito violado:** RN07
- **Severidade / prioridade:** Média / Média
- **Ambiente:** API REST (localhost:3000), Node 26, MongoDB 7.0.14, Windows 11; mesmo resultado no GitHub Actions (Docker Compose); perfil secretária
- **Pré-condições:** Logado como joana. Executado em 07/12/2026.

## Passos para reproduzir

1. POST /api/consultas com início há 7 dias, 10:00, Helena

## Resultado esperado

RN07: data e hora futuras (qualquer perfil) → 422

## Resultado obtido

201

- **Frequência:** 3 de 3 rodadas locais e no CI
- **Evidências:** CT-043
- **Caso de teste:** CT-043
- **Situação:** Aberto
