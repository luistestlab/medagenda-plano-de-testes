# language: pt
@RN07
Funcionalidade: Agendamento dentro da agenda do médico (RN07)
  Como recepção da clínica
  Quero que o sistema só aceite consultas dentro dos blocos de atendimento
  Para que o médico não receba pacientes fora do horário dele

  Contexto:
    Dado que estou autenticada como "joana"
    E existe uma ficha de paciente nova

  Cenário: Encaixe em dia em que o médico não atende é recusado
    Quando eu agendo com "Ricardo" num dia em que ele não atende às "09:00"
    Então o sistema responde com o código 422
    E a mensagem de erro contém "fora da agenda"

  Esquema do Cenário: Consulta deve começar e terminar dentro do bloco
    Quando eu agendo com "Helena" num dia de atendimento às "<horario>"
    Então o sistema responde com o código <codigo>

    Exemplos: dentro do bloco
      | horario | codigo | observacao                           |
      | 08:00   | 201    | início do bloco da manhã             |
      | 11:30   | 201    | termina exatamente às 12:00 (limite) |

    @defeito @DEF-09
    Exemplos: fora do bloco
      | horario | codigo | observacao                                  |
      | 11:40   | 422    | terminaria às 12:10, fora do bloco          |
      | 12:00   | 422    | começa no fim do bloco                      |
