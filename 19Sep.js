/*
Problema: Crear una función que procese una lista de transacciones financieras y devuelva un resumen con:
El balance total (ingresos - gastos).
El número total de transacciones.
El promedio de ingresos y gastos.
Listar las transacciones superiores a un monto específico.

*/

/*
##Metodología de Resolución
Seguiremos estos pasos:

#Entender el Problema
Debemos procesar un array de objetos.
Clasificar transacciones por tipo (income o expense).
Realizar cálculos matemáticos (suma, conteo, promedio).
Filtrar transacciones según un monto mínimo.

#Descomposición del Problema
Dividimos el problema en partes más pequeñas:
Calcular el balance total.
Contar transacciones.
Calcular promedios por tipo.
Filtrar transacciones grandes.

#Planificación
Usaremos reduce para sumar ingresos/gastos.
Utilizaremos filter y length para conteos.
Implementaremos un filtro adicional para montos grandes.

## Implementación

Ejemplos a usar:
function financialSummary(transactions, threshold = 1000) {
  // Validar entrada
  if (!Array.isArray(transactions)) {
    throw new Error("Las transacciones deben ser un array");
  }

  // Calcular totales
  const totalIncome = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;
  const totalTransactions = transactions.length;

  // Calcular promedios
  const incomeCount = transactions.filter(t => t.type === "income").length;
  const expenseCount = transactions.filter(t => t.type === "expense").length;
  const avgIncome = incomeCount > 0 ? totalIncome / incomeCount : 0;
  const avgExpense = expenseCount > 0 ? totalExpense / expenseCount : 0;

  // Filtrar transacciones grandes
  const largeTransactions = transactions.filter(t => t.amount >= threshold);

  return {
    balance,
    totalTransactions,
    avgIncome,
    avgExpense,
    largeTransactions
  };
}

## Pruebas
javascript
// Datos de ejemplo
const transactions = [
  { id: 1, description: "Salary", amount: 5000, type: "income" },
  { id: 2, description: "Rent", amount: 1500, type: "expense" },
  { id: 3, description: "Freelance", amount: 2000, type: "income" },
  { id: 4, description: "Groceries", amount: 300, type: "expense" }
];
console.log(financialSummary(transactions, 1000));

## Posibles Mejoras
Validar que cada transacción tenga amount numérico y type válido.
Optimizar para procesar arrays grandes (evitar múltiples iteraciones).
Agregar manejo de errores detallado.

## Explicación Detallada
Validación: Aseguramos que la entrada sea un array.
Reduce y Filter: Usamos estas funciones para operar sobre arrays de manera declarativa.
Manejo de Edge Cases: Consideramos casos donde no hay transacciones de un tipo (ej: evitar división por cero en promedios).
Flexibilidad: El parámetro threshold permite ajustar el filtro de montos grandes.
*/
