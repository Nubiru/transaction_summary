# language: es

Característica: Resumen Financiero
  Como usuario del sistema financiero
  Quiero poder obtener un resumen de mis transacciones
  Para tomar mejores decisiones financieras

  Escenario: Calcular balance con transacciones mixtas
    Dado que tengo las siguientes transacciones:
      | descripcion | monto | tipo     |
      | Salario     | 5000  | income   |
      | Alquiler    | 1500  | expense  |
      | Freelance   | 2000  | income   |
      | Comestibles | 300   | expense  |
    Cuando proceso el resumen financiero con umbral 1000
    Entonces el balance debe ser 5200
    Y el total de transacciones debe ser 4
    Y el promedio de ingresos debe ser 3500
    Y el promedio de gastos debe ser 900
    Y debo tener 3 transacciones grandes

  Escenario: Manejar array vacío
    Dado que no tengo transacciones
    Cuando proceso el resumen financiero
    Entonces el balance debe ser 0
    Y el total de transacciones debe ser 0
    Y el promedio de ingresos debe ser 0
    Y el promedio de gastos debe ser 0
    Y no debo tener transacciones grandes

  Escenario: Error con entrada inválida
    Dado que tengo una entrada inválida
    Cuando intento procesar el resumen financiero
    Entonces debe lanzar un error

  Escenario: Procesar transacciones con umbral personalizado
    Dado que tengo las siguientes transacciones:
      | descripcion | monto | tipo     |
      | Salario     | 5000  | income   |
      | Alquiler    | 1500  | expense  |
      | Freelance   | 2000  | income   |
      | Comestibles | 300   | expense  |
      | Transporte  | 150   | expense  |
    Cuando proceso el resumen financiero con umbral 2000
    Entonces el balance debe ser 5050
    Y el total de transacciones debe ser 5
    Y debo tener 2 transacciones grandes

  Escenario: Solo transacciones de ingresos
    Dado que tengo las siguientes transacciones:
      | descripcion | monto | tipo   |
      | Salario     | 5000  | income |
      | Freelance   | 2000  | income |
      | Bono        | 1000  | income |
    Cuando proceso el resumen financiero
    Entonces el balance debe ser 8000
    Y el total de transacciones debe ser 3
    Y el promedio de ingresos debe ser 2666.67
    Y el promedio de gastos debe ser 0
    Y debo tener 3 transacciones grandes

  Escenario: Solo transacciones de gastos
    Dado que tengo las siguientes transacciones:
      | descripcion | monto | tipo    |
      | Alquiler    | 1500  | expense |
      | Comestibles | 300   | expense |
      | Transporte  | 150   | expense |
    Cuando proceso el resumen financiero
    Entonces el balance debe ser -1950
    Y el total de transacciones debe ser 3
    Y el promedio de ingresos debe ser 0
    Y el promedio de gastos debe ser 650
    Y debo tener 1 transacciones grandes
