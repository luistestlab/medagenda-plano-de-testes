# DEF-01: Conta desativada consegue entrar no sistema (login)

Requisito violado: RN04  
Severidade / prioridade: Crítica / Alta  
Ambiente: API REST (localhost:3000), Node 26, MongoDB 7.0.14, Windows 11; mesmo resultado no GitHub Actions (Docker Compose); perfil secretária  
Pré-condições: Seed; pedro.santos@medagenda.dev com ativo = false. Executado em 07/12/2026.

## Passos para reproduzir

1. POST /api/auth/login com pedro.santos@medagenda.dev / Secretaria@2026

## Resultado esperado

RN04: conta desativada não consegue entrar; login recusado sem token

## Resultado obtido

200 com token válido; o ex-funcionário acessa a agenda e as fichas de pacientes

## Registro

Frequência: 3 de 3 rodadas locais e no CI  
Evidências: tests/api/01-autenticacao-contas.test.js (CT-003); relatorios/api.json  
Caso de teste: CT-003  
Situação: Aberto

## Observação da sessão exploratória de 09/12/2026

O defeito se repete no ambiente Docker. Com o token da conta desativada do Pedro, GET /api/consultas?data=2026-12-09 respondeu 200 com a agenda do dia, que mostra nome e telefone dos pacientes, e o assistente respondeu "Olá, Pedro!". Registro: docs/evidencias/SE-01-sessao.jsonl (02:17).
