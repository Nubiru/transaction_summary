/**
 * Módulo Financial Summary - Compatible con Cucumber
 *
 * Este módulo proporciona una interfaz simplificada para el procesamiento
 * de transacciones financieras, diseñada para ser compatible con las
 * pruebas de comportamiento (BDD) usando Cucumber.
 *
 * Utiliza los módulos existentes del proyecto para mantener la consistencia
 * y reutilizar la lógica ya implementada.
 *
 * @author Estudiante UPC
 * @version 1.0.0
 */

// Importar módulos existentes
const { procesarTransacciones } = require('./transactionProcessor');

/**
 * Función principal para generar resumen financiero
 * Compatible con las pruebas de Cucumber
 *
 * @param {Array} transactions - Array de transacciones
 * @param {number} threshold - Umbral para transacciones grandes (default: 1000)
 * @returns {Object} - Resumen financiero
 * @throws {Error} - Si los datos de entrada no son válidos
 */
function financialSummary(transactions, threshold = 1000) {
  // Validar entrada básica
  if (!Array.isArray(transactions)) {
    throw new Error('Las transacciones deben ser un array');
  }

  // Si el array está vacío, retornar valores por defecto
  if (transactions.length === 0) {
    return {
      balance: 0,
      totalTransactions: 0,
      avgIncome: 0,
      avgExpense: 0,
      largeTransactions: []
    };
  }

  // Usar nuestro procesador existente
  const resumenCompleto = procesarTransacciones(transactions, threshold);

  // Retornar en el formato esperado por Cucumber
  return {
    balance: resumenCompleto.balance,
    totalTransactions: resumenCompleto.totalTransacciones,
    avgIncome: resumenCompleto.promedioIngresos,
    avgExpense: resumenCompleto.promedioGastos,
    largeTransactions: resumenCompleto.transaccionesGrandes
  };
}

/**
 * Función auxiliar para validar una transacción individual
 * @param {Object} transaction - Transacción a validar
 * @returns {boolean} - true si es válida
 */
function validarTransaccion(transaction) {
  return (
    transaction &&
    typeof transaction === 'object' &&
    typeof transaction.description === 'string' &&
    typeof transaction.amount === 'number' &&
    (transaction.type === 'income' || transaction.type === 'expense')
  );
}

/**
 * Función auxiliar para procesar transacciones con validación adicional
 * @param {Array} transactions - Array de transacciones
 * @param {number} threshold - Umbral para transacciones grandes
 * @returns {Object} - Resumen financiero
 */
function financialSummaryConValidacion(transactions, threshold = 1000) {
  // Validar entrada
  if (!Array.isArray(transactions)) {
    throw new Error('Las transacciones deben ser un array');
  }

  // Validar cada transacción
  const transaccionesValidas = transactions.filter(validarTransaccion);

  if (transaccionesValidas.length !== transactions.length) {
    throw new Error('Algunas transacciones no son válidas');
  }

  return financialSummary(transaccionesValidas, threshold);
}

// Exportar funciones
module.exports = {
  financialSummary,
  validarTransaccion,
  financialSummaryConValidacion
};
