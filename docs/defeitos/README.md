# Relatórios de defeito

Defeitos encontrados na rodada oficial de 07/12/2026 (DEF-01 a DEF-33) e nas sessões exploratórias de 09/12/2026 (DEF-34 a DEF-38). Cada um também é uma issue do repositório: a issue #N é o DEF-N. Todos estão abertos, porque o código do MedAgenda não foi alterado.

| ID | Título | Requisito | Severidade | Prioridade | Caso |
|---|---|---|---|---|---|
| [DEF-01](DEF-01.md) | Conta desativada consegue entrar no sistema (login) | RN04 | Crítica | Alta | CT-003 |
| [DEF-02](DEF-02.md) | Secretária cria conta de acesso de paciente pela API | RN01, matriz 3.1 | Média | Média | CT-008 |
| [DEF-03](DEF-03.md) | Troca da própria senha aceita senha fraca ("123") | RN03 | Alta | Média | CT-014 |
| [DEF-04](DEF-04.md) | Ficha aceita CPF com dígitos verificadores inválidos | RN05 | Média | Média | CT-022 |
| [DEF-05](DEF-05.md) | Ficha aceita CPF já cadastrado em outro paciente | RN05 | Alta | Média | CT-023 |
| [DEF-06](DEF-06.md) | Ficha aceita data de nascimento no futuro | RN05 | Baixa | Baixa | CT-024 |
| [DEF-07](DEF-07.md) | Secretária vê o prontuário completo ao abrir uma consulta | RNF02, matriz 3.1 (Ver prontuário: Secretária = Não) | Crítica | Alta | CT-032 |
| [DEF-08](DEF-08.md) | Médico altera o próprio valor de consulta em Meu perfil | Matriz 3.1 (alterar valor: só Admin) | Alta | Alta | CT-035 |
| [DEF-09](DEF-09.md) | Agendamento aceito fora do bloco da agenda (fim do bloco) | RN07 | Média | Média | CT-039 |
| [DEF-10](DEF-10.md) | Sobreposição parcial de consultas do mesmo médico é aceita | RN07 | Alta | Alta | CT-040 |
| [DEF-11](DEF-11.md) | Recepção consegue agendar consulta no passado | RN07 | Média | Média | CT-043 |
| [DEF-12](DEF-12.md) | Paciente agenda com menos de 2 horas de antecedência | RN08 | Média | Média | CT-044 |
| [DEF-13](DEF-13.md) | Consultas confirmadas não contam no limite de 3 futuras | RN09 | Média | Média | CT-047 |
| [DEF-14](DEF-14.md) | Retorno gratuito aceito sem consulta realizada anterior | RN10 | Alta | Alta | CT-050 |
| [DEF-15](DEF-15.md) | Atendimento pode ser iniciado em outro dia que não o da consulta | RN11 | Média | Baixa | CT-055 |
| [DEF-16](DEF-16.md) | Consulta realizada (estado final) pode ser cancelada | RN11 | Alta | Alta | CT-057 |
| [DEF-17](DEF-17.md) | Paciente cancela pelo portal com menos de 24 horas | RN12 | Média | Média | CT-060 |
| [DEF-18](DEF-18.md) | Prontuário aceita atestado com -1 dia | RN13 | Baixa | Média | CT-064 |
| [DEF-19](DEF-19.md) | Médico registra prontuário em consulta de outro médico | RN13, matriz 3.1 | Crítica | Alta | CT-065 |
| [DEF-20](DEF-20.md) | PDF do relatório de consultas mostra hora em UTC e sem ano | RN19 | Média | Média | CT-070 |
| [DEF-21](DEF-21.md) | "Marcar todas como lidas" marca só as 10 mais recentes | RN15 | Baixa | Baixa | CT-072 |
| [DEF-22](DEF-22.md) | Lembrete é enviado para consulta cancelada | RN15, RF12 | Média | Média | CT-073 |
| [DEF-23](DEF-23.md) | Relatório de consultas exclui o dia final do período | RN16 | Média | Média | CT-074 |
| [DEF-24](DEF-24.md) | Taxa de faltas calculada sobre o total de consultas | RN16 | Média | Baixa | CT-075 |
| [DEF-25](DEF-25.md) | Relatório financeiro soma consultas não realizadas | RN17 | Alta | Alta | CT-076 |
| [DEF-26](DEF-26.md) | Relatório financeiro aceita período de 1 ano e 1 dia | RN17 | Baixa | Baixa | CT-077 |
| [DEF-27](DEF-27.md) | Assistente não orienta ligar 192 quando a urgência é escrita com maiúsculas | RN18 | Crítica | Alta | CT-080 |
| [DEF-28](DEF-28.md) | Assistente informa a consulta mais distante como "próxima consulta" | RN18 | Alta | Alta | CT-082 |
| [DEF-29](DEF-29.md) | Sino de notificações sem nome acessível e conversa do assistente não focável | RNF04 | Média | Média | CT-087e |
| [DEF-30](DEF-30.md) | Requisições simultâneas criam consultas duplicadas no mesmo horário | RNF06, RN07 | Média | Média | CT-052 |
| [DEF-31](DEF-31.md) | Busca de paciente pelo CPF completo não encontra a ficha | RF03 | Média | Média | CT-091 |
| [DEF-32](DEF-32.md) | "Quero cancelar minha consulta" recebe a resposta de próxima consulta | RF13, RN18 | Baixa | Baixa | CT-100 |
| [DEF-33](DEF-33.md) | Relatório aceita data inexistente (mês 13) | RNF01 | Baixa | Baixa | CT-099 |
| [DEF-34](DEF-34.md) | Assistente não orienta ligar 192 quando o sinal de urgência tem espaço extra, acento a mais ou outra forma da palavra | RN18 | Alta | Alta | CT-105, CT-106 |
| [DEF-35](DEF-35.md) | Lembrete é enviado para consulta já realizada | RN15, RF12 | Média | Média | CT-110 |
| [DEF-36](DEF-36.md) | Assistente responde "Não entendi" à sugestão "Como cancelo uma consulta?" oferecida pela própria tela | RF13 | Baixa | Média | CT-108 |
| [DEF-37](DEF-37.md) | Mensagem longa sem espaços estoura a área da conversa do assistente | RNF05, RNF07 | Baixa | Baixa | CT-109 |
| [DEF-38](DEF-38.md) | Atestado em PDF termina a data com "vírgula e ponto" | RN14, RN19 | Baixa | Baixa | CT-113 |
| [DEF-39](DEF-39.md) | Lista de consultas (Agenda e Minhas consultas) mostra o horário em UTC, 3 horas a mais | RN19 | Alta | Alta | CT-118 |
| [DEF-40](DEF-40.md) | Detalhe da consulta mostra botões de receita e atestado que não existem para aquela consulta | RN14, RNF07 | Baixa | Baixa | CT-119 |
