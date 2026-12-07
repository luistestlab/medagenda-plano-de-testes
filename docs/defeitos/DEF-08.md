# DEF-08 · Médico altera o próprio valor de consulta em Meu perfil

- **Requisito violado:** Matriz 3.1 (alterar valor: só Admin)
- **Severidade / prioridade:** Alta / Alta
- **Ambiente:** API REST (localhost:3000), Node 26, MongoDB 7.0.14, Windows 11; mesmo resultado no GitHub Actions (Docker Compose); perfil médico
- **Pré-condições:** Logado como helena.costa (valor R$ 200,00). Executado em 07/12/2026.

## Passos para reproduzir

1. PUT /api/perfil {valorConsulta: 1}
2. GET /api/perfil

## Resultado esperado

Valor inalterado (só o administrador altera)

## Resultado obtido

valorConsulta passa a 1; novas consultas seriam cobradas com o valor alterado

- **Frequência:** 3 de 3 rodadas locais e no CI
- **Evidências:** CT-035
- **Caso de teste:** CT-035
- **Situação:** Aberto
