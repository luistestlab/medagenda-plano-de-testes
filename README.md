# Plano de Testes e Validação do MedAgenda

Projeto da disciplina Teste de Software, 2026.2, UNIFACISA.
Atuamos como a equipe de qualidade contratada pela Clínica MedAgenda para validar o sistema de agendamento
e atendimento médico antes do uso com pacientes reais.

## Equipe

| Integrante | Matrícula | GitHub | Papel |
|---|---|---|---|
| Luis Eduardo | 2313080013 | [@luistestlab](https://github.com/luistestlab) | Líder de testes e automação de API |
| Diogo Fernando | 2313080079 | [@diogofmouraa](https://github.com/diogofmouraa) | Analista de testes e automação de interface |

Professor: Bruno Rafael Araújo Vasconcelos

## Situação das entregas

| Entrega | Data | Conteúdo | Situação |
|---|---|---|---|
| Entrega 1 | 14/11 | Plano de testes, diagramas, repositório e cronograma | Entregue |
| Entrega 2 (final) | 14/12 | Plano revisado, 119 casos de teste, 2 sessões exploratórias, matriz de rastreabilidade e testes de carga e stress com o JMeter | Concluída |

O documento final é entregue em PDF pelo Canvas.

- **Testes funcionais:** 119 casos executados (rodada oficial de 07/12/2026 e sessões exploratórias de 09/12/2026). 72 passaram e 47 falharam, com 40 defeitos registrados: 4 críticos, 10 altos, 16 médios e 10 baixos. A conclusão da equipe é não liberar esta versão para uso com pacientes.
- **Desempenho (JMeter):** com 50 usuários, o RNF03 foi atendido (p95 de 4 ms). No stress, a capacidade foi de 1.600 usuários, a ruptura veio com 2.000, e a API se recuperou sozinha. O gargalo é o login. Detalhes em [`jmeter/README.md`](jmeter/README.md).

## Estrutura

```
medagenda/          sistema sob teste, como foi entregue pelo professor (não é alterado)
tests/
  api/              Jest + Supertest: regras de negócio, status HTTP e matriz de permissões
  e2e/              Playwright + Page Objects: 5 fluxos ponta a ponta
  bdd/              Cucumber.js: cenários Gherkin executáveis (RN07, RN09, RN12)
  a11y/             axe-core + Playwright: RNF04 (WCAG 2.1 AA)
  compat/           Chrome 390 px, Firefox 1280 e 390 px (RNF05)
  carga/            k6 e script Node: RNF03 (p95 < 800 ms, erros < 1%, 50 usuários)
  support/          login por perfil, CPF, datas, médico de testes de 24 h, leitura de PDF
docs/
  diagramas/        arquitetura, casos de uso, estados e dados
  evidencias/       sessões exploratórias, lembretes, telas e execução do CI
  defeitos/         relatórios DEF-01 a DEF-40
jmeter/             planos .jmx, resultados .jtl e relatórios HTML de carga e stress (RNF03)
.github/workflows/  pipeline que sobe o sistema e executa a suíte a cada push
```

## Como executar

Pré-requisitos: Docker Desktop e Node.js 20.

```bash
cd medagenda
docker compose up --build -d
# aguarde http://localhost:3000/api/saude responder {"status":"ok"}
docker compose exec api npm run seed     # restaura os dados antes de cada rodada

cd ../tests
npm ci
npx playwright install chromium firefox
npm run test:api          # ou test:api:estavel / test:api:defeitos
npm run test:bdd          # ou test:bdd:estavel / test:bdd:defeitos
npm run test:e2e
npm run test:a11y
npm run test:compat
k6 run carga/agenda.js    # ou: node carga/carga-node.js
```

Os testes de carga e de stress com o JMeter estão explicados em [`jmeter/README.md`](jmeter/README.md).

| Serviço | Endereço |
|---|---|
| Interface | http://localhost:8080 |
| API | http://localhost:3000/api |
| MongoDB | mongodb://localhost:27017 |

## Regras da equipe

- O código em `medagenda/` não é alterado: testamos o sistema como foi entregue.
- Cada teste automatizado prepara os próprios dados e não depende da ordem de execução.
- As datas são calculadas nos testes (ex.: "próximo dia de atendimento"), nunca fixas.
- Só usamos dados fictícios.
- Cada defeito tem um relatório em `docs/defeitos/`, com os campos definidos na gestão de defeitos do plano, e uma issue no repositório (#1 a #40, a issue #N é o DEF-N), com severidade e prioridade.
