# DEF-04 · Ficha aceita CPF com dígitos verificadores inválidos

- **Requisito violado:** RN05
- **Severidade / prioridade:** Média / Média
- **Ambiente:** API REST (localhost:3000), Node 26, MongoDB 7.0.14, Windows 11; mesmo resultado no GitHub Actions (Docker Compose); perfil secretária
- **Pré-condições:** Logado como joana. Executado em 07/12/2026.

## Passos para reproduzir

1. POST /api/pacientes com cpf 123.456.789-00

## Resultado esperado

RN05: CPF válido (dígitos verificadores) → 400

## Resultado obtido

201; ficha criada com CPF inválido (a validação só conta 11 dígitos)

- **Frequência:** 3 de 3 rodadas locais e no CI
- **Evidências:** CT-022
- **Caso de teste:** CT-022
- **Situação:** Aberto
