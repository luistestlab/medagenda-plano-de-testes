# language: pt
@RN12
Funcionalidade: Cancelamento pelo paciente (RN12)
  Como paciente
  Quero cancelar minha consulta pelo portal com antecedência
  Para liberar o horário para outra pessoa

  Cenário: Paciente cancela com mais de 24 horas de antecedência
    Dado que sou um paciente com uma consulta daqui a mais de 3 dias
    Quando eu cancelo a consulta pelo portal informando o motivo "Viagem"
    Então o sistema responde com o código 200
    E a consulta fica com a situação "CANCELADA"

  @defeito @DEF-17
  Cenário: Paciente não cancela com menos de 24 horas
    Dado que sou um paciente com uma consulta entre 12 e 24 horas a partir de agora
    Quando eu cancelo a consulta pelo portal informando o motivo "Imprevisto"
    Então o sistema responde com o código 422

  Cenário: Recepção cancela mesmo com menos de 24 horas
    Dado que sou um paciente com uma consulta entre 1 e 23 horas a partir de agora
    Quando a recepção cancela a consulta informando o motivo "Paciente ligou"
    Então o sistema responde com o código 200
