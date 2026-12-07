# DEF-33 · Relatório aceita data inexistente (mês 13)

- **Requisito violado:** RNF01
- **Severidade / prioridade:** Baixa / Baixa
- **Ambiente:** API REST (localhost:3000), Node 26, MongoDB 7.0.14, Windows 11; mesmo resultado no GitHub Actions (Docker Compose); perfil administrador
- **Pré-condições:** Logado como admin. Executado em 07/12/2026.

## Passos para reproduzir

1. GET /api/relatorios/consultas?inicio=2026-13-01&fim=2026-13-31

## Resultado esperado

RNF01: dados inválidos → 400

## Resultado obtido

200 com total 0

- **Frequência:** 3 de 3 rodadas locais e no CI
- **Evidências:** CT-099; SE-02
- **Caso de teste:** CT-099
- **Situação:** Aberto
