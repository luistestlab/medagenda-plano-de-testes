# Plano de Testes e Validação do MedAgenda

Projeto da disciplina **Teste de Software — 2026.2 (UNIFACISA)**.
Atuamos como a equipe de qualidade contratada pela Clínica MedAgenda para validar o sistema de agendamento
e atendimento médico antes do uso com pacientes reais.

**Equipe**

| Integrante | Matrícula | GitHub | Papel |
|---|---|---|---|
| Luis Eduardo | 2313080013 | [@luistestlab](https://github.com/luistestlab) | Líder de testes e automação de API |
| Diogo Fernando | 2313080079 | [@diogofmouraa](https://github.com/diogofmouraa) | Analista de testes e automação de interface |

Professor: Bruno Rafael Araújo Vasconcelos

## Status das entregas

| Entrega | Data | Conteúdo | Situação |
|---|---|---|---|
| Entrega 1 | 14/11 | Plano de testes (escopo, riscos, abordagem, critérios, ambiente, cronograma, defeitos) | Entregue |
| Entrega 2 | 01/12 | Casos de teste, Gherkin, sessões exploratórias, rastreabilidade | Em andamento |
| Entrega final | 15/12 | Suíte automatizada no CI, resultados, defeitos, relatório e parecer | Planejada |

O documento do plano (Google Docs) é entregue pelo Canvas. Os diagramas estão em [`docs/diagramas`](docs/diagramas).

## Estrutura

```
medagenda/          sistema sob teste, exatamente como entregue pelo professor (NÃO alterar)
tests/
  api/              Jest + Supertest: regras de negócio, status HTTP e matriz de permissões
  e2e/              Playwright + Page Objects: 5 fluxos ponta a ponta e verificação de PDFs
  bdd/              Cucumber.js: cenários Gherkin executáveis (RN07, RN09, RN12)
  carga/            k6: RNF03 (p95 < 800 ms, erros < 1%, 50 usuários)
  a11y/             axe-core + Playwright: RNF04 (WCAG 2.1 AA)
docs/               diagramas, evidências e relatórios
.github/workflows/  pipeline que sobe o sistema e executa a suíte a cada push
```

## Como executar

Pré-requisitos: Docker Desktop e Node.js 20.

```bash
cd medagenda
docker compose up --build -d
# aguarde http://localhost:3000/api/saude responder {"status":"ok"}
docker compose exec api npm run seed     # restaura os dados antes de cada rodada

cd ../tests/api
npm install
npm test
```

| Serviço | Endereço |
|---|---|
| Interface | http://localhost:8080 |
| API | http://localhost:3000/api |
| MongoDB | mongodb://localhost:27017 |

## Regras da equipe

- O código em `medagenda/` não é alterado: testamos o sistema como foi entregue.
- Cada teste automatizado prepara os próprios dados e não depende da ordem de execução.
- Datas são calculadas nos testes (ex.: "próxima terça-feira"), nunca fixadas.
- Só dados fictícios. Nenhum dado real de pessoas.
- Todo defeito vira uma issue no modelo do relatório de defeito (DEF-NNN), com severidade e prioridade.
