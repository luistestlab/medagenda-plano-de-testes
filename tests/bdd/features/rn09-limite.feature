# language: pt
@RN09
Funcionalidade: Limite de consultas futuras por paciente (RN09)
  Como clínica
  Quero limitar cada paciente a 3 consultas futuras ativas
  Para que a agenda não fique bloqueada por reservas em excesso

  Contexto:
    Dado que estou autenticada como "joana"
    E existe uma ficha de paciente nova

  Esquema do Cenário: Paciente com consultas futuras tenta mais uma
    Dado que o paciente já tem <quantidade> consultas futuras "<situacao>"
    Quando eu agendo mais uma consulta para ele
    Então o sistema responde com o código <codigo>

    Exemplos: consultas agendadas
      | quantidade | situacao  | codigo |
      | 2          | agendadas | 201    |
      | 3          | agendadas | 422    |

    @defeito @DEF-13
    Exemplos: consultas confirmadas
      | quantidade | situacao    | codigo |
      | 3          | confirmadas | 422    |
