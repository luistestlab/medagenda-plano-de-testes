# Testes de carga e de stress com o JMeter (Parte D)

Esta pasta tem os planos do Apache JMeter que usamos para medir o desempenho da API do MedAgenda (RNF03), os resultados brutos e os relatórios HTML gerados pelo próprio JMeter.

## O que tem aqui

| Arquivo ou pasta | O que é |
|---|---|
| `usuarios.csv` | As 8 contas ativas do seed (secretária, 3 médicos e 4 pacientes). Cada usuário virtual pega uma linha; quando acabam, o JMeter volta ao início. |
| `carga.jmx` | Teste de carga: 50 usuários, ramp-up de 60 s, 5 minutos, pausa de 1 a 3 s entre as requisições. |
| `stress.jmx` | Teste de stress: degraus de 50, 100 e 200 usuários e depois de 200 em 200 até 2.400, um a cada 2 minutos, e no fim 3 minutos com 50 usuários para ver a recuperação (31 minutos no total). Os seis degraus do guia (até 800) não derrubaram a API, então continuamos subindo, como o guia orienta. |
| `resultados/carga.jtl` e `resultados/stress.jtl.zip` | Uma linha por requisição (CSV), com tempo, código de resposta e usuários ativos. O do stress tem 130 MB e foi compactado por causa do limite de 100 MB do GitHub. |
| `relatorios/carga/index.html` e `relatorios/stress/index.html` | Relatórios HTML (Dashboard e Charts). Abra o `index.html` no navegador. |
| `evidencias/` | Saída do terminal do JMeter, leituras do `docker stats` a cada 5 segundos, o print do `docker stats` no pico, o print da árvore do plano e os prints dos gráficos usados no documento. |
| `tentativa1/` e `tentativa2/` | Rodadas anteriores do stress, até 800 e até 1.600 usuários, guardadas como registro. Em nenhuma das duas a API quebrou. |

O roteiro de cada usuário virtual é: login uma vez (`POST /api/auth/login`), e depois, em repetição, painel inicial, contagem de notificações não lidas, lista de médicos (um médico é sorteado), horários livres desse médico para amanhã e agenda do dia. As requisições 05 (horários livres) e 06 (agenda do dia) são as que o RNF03 mede.

## Como executar

Pré-requisitos: Java 21, Apache JMeter 5.6.3 em `C:\ferramentas\apache-jmeter-5.6.3` e o MedAgenda rodando no Docker.

```powershell
# 1. Subir o MedAgenda (na pasta medagenda/)
docker compose up --build -d

# 2. Restaurar os dados antes de cada teste
docker compose exec api npm run seed

# 3. Teste de carga (na pasta jmeter/, cerca de 5 minutos)
C:\ferramentas\apache-jmeter-5.6.3\bin\jmeter.bat -n -t carga.jmx -l resultados\carga.jtl -f -e -o relatorios\carga -Jjmeter.reportgenerator.overall_granularity=5000

# 4. Seed de novo e teste de stress (cerca de 31 minutos). Em outro terminal, deixe "docker stats" aberto.
C:\ferramentas\apache-jmeter-5.6.3\bin\jmeter.bat -n -t stress.jmx -l resultados\stress.jtl -f -e -o relatorios\stress -Jjmeter.reportgenerator.overall_granularity=10000
```

No macOS e no Linux, troque `jmeter.bat` por `~/ferramentas/apache-jmeter-5.6.3/bin/jmeter` e as barras invertidas por barras normais.

Rode o JMeter só contra o MedAgenda local e sem a interface gráfica (opção `-n`). O `View Results Tree` fica desativado nos dois planos porque guarda todas as respostas na memória.

Para abrir um plano na interface gráfica e conferir a árvore: `jmeter.bat -t carga.jmx`.

## Resultado em uma linha

Com 50 usuários, o RNF03 foi atendido (p95 de 4 ms nas requisições 05 e 06, sem erros). No stress, a capacidade foi de 1.600 usuários, a ruptura veio com 2.000 (p95 acima de 5 s) e a API se recuperou sozinha quando a carga voltou a 50 usuários. A análise completa está no capítulo 3 do documento da entrega.
