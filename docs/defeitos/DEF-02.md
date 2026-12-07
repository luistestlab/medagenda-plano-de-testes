# DEF-02 · Secretária cria conta de acesso de paciente pela API

- **Requisito violado:** RN01, matriz 3.1
- **Severidade / prioridade:** Média / Média
- **Ambiente:** API REST (localhost:3000), Node 26, MongoDB 7.0.14, Windows 11; mesmo resultado no GitHub Actions (Docker Compose); perfil secretária
- **Pré-condições:** Logado como joana.lima; ficha de paciente sem conta. Executado em 07/12/2026.

## Passos para reproduzir

1. POST /api/usuarios {perfil: PACIENTE, pacienteId, e-mail, senha}

## Resultado esperado

RN01: somente o administrador cria contas → 403

## Resultado obtido

201 Created; conta criada pela secretária

- **Frequência:** 3 de 3 rodadas locais e no CI
- **Evidências:** CT-008
- **Caso de teste:** CT-008
- **Situação:** Aberto
