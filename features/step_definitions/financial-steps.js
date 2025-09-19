/**
 * Definiciones de Pasos para Cucumber - Resumen Financiero
 *
 * Este archivo contiene las definiciones de pasos que conectan
 * los escenarios de Gherkin con el código JavaScript.
 *
 * @author Estudiante UPC
 * @version 1.0.0
 */

const { Given, When, Then, Before, After } = require('@cucumber/cucumber');
const { expect } = require('chai');
const { financialSummary } = require('../../src/financialSummary');

// Variables globales para mantener el estado entre pasos
let transactions = [];
let result;
let error;

/**
 * PASOS GIVEN - Configuración inicial
 */

Given('que tengo las siguientes transacciones:', function (dataTable) {
  // Convertir la tabla de datos en array de transacciones
  transactions = dataTable.hashes().map((row) => ({
    id: Math.floor(Math.random() * 1000) + 1, // ID aleatorio para compatibilidad
    description: row.descripcion,
    amount: parseFloat(row.monto),
    type: row.tipo
  }));

  console.log(
    `📊 Configuradas ${transactions.length} transacciones para la prueba`
  );
});

Given('que no tengo transacciones', function () {
  transactions = [];
  console.log('📊 Configurado array vacío de transacciones');
});

Given('que tengo una entrada inválida', function () {
  transactions = 'invalid'; // No es un array
  console.log('❌ Configurada entrada inválida para probar manejo de errores');
});

/**
 * PASOS WHEN - Acciones
 */

When('proceso el resumen financiero con umbral {int}', function (threshold) {
  try {
    console.log(`🔄 Procesando resumen con umbral $${threshold}...`);
    result = financialSummary(transactions, threshold);
    error = null;
    console.log('✅ Procesamiento completado exitosamente');
  } catch (e) {
    error = e;
    console.log(`❌ Error durante el procesamiento: ${e.message}`);
  }
});

When('proceso el resumen financiero', function () {
  try {
    console.log('🔄 Procesando resumen con umbral por defecto...');
    result = financialSummary(transactions);
    error = null;
    console.log('✅ Procesamiento completado exitosamente');
  } catch (e) {
    error = e;
    console.log(`❌ Error durante el procesamiento: ${e.message}`);
  }
});

When('intento procesar el resumen financiero', function () {
  try {
    console.log('🔄 Intentando procesar resumen con datos inválidos...');
    result = financialSummary(transactions);
    error = null;
    console.log('⚠️ Procesamiento completado inesperadamente');
  } catch (e) {
    error = e;
    console.log(`✅ Error capturado correctamente: ${e.message}`);
  }
});

/**
 * PASOS THEN - Verificaciones
 */

Then('el balance debe ser {int}', function (expectedBalance) {
  expect(result, 'El resultado debe estar definido').to.exist;
  expect(
    result.balance,
    `Balance esperado: $${expectedBalance}, obtenido: $${result.balance}`
  ).to.equal(expectedBalance);
  console.log(`✅ Balance verificado: $${result.balance}`);
});

Then('el total de transacciones debe ser {int}', function (expectedCount) {
  expect(result, 'El resultado debe estar definido').to.exist;
  expect(
    result.totalTransactions,
    `Total esperado: ${expectedCount}, obtenido: ${result.totalTransactions}`
  ).to.equal(expectedCount);
  console.log(
    `✅ Total de transacciones verificado: ${result.totalTransactions}`
  );
});

Then('el promedio de ingresos debe ser {float}', function (expectedAvg) {
  expect(result, 'El resultado debe estar definido').to.exist;
  expect(
    result.avgIncome,
    `Promedio de ingresos esperado: ${expectedAvg}, obtenido: ${result.avgIncome}`
  ).to.be.closeTo(expectedAvg, 0.01); // Permitir pequeñas diferencias de redondeo
  console.log(`✅ Promedio de ingresos verificado: ${result.avgIncome}`);
});

Then('el promedio de gastos debe ser {float}', function (expectedAvg) {
  expect(result, 'El resultado debe estar definido').to.exist;
  expect(
    result.avgExpense,
    `Promedio de gastos esperado: ${expectedAvg}, obtenido: ${result.avgExpense}`
  ).to.be.closeTo(expectedAvg, 0.01); // Permitir pequeñas diferencias de redondeo
  console.log(`✅ Promedio de gastos verificado: ${result.avgExpense}`);
});

Then('debo tener {int} transacciones grandes', function (expectedCount) {
  expect(result, 'El resultado debe estar definido').to.exist;
  expect(
    result.largeTransactions,
    'Las transacciones grandes deben ser un array'
  ).to.be.an('array');
  expect(
    result.largeTransactions.length,
    `Transacciones grandes esperadas: ${expectedCount}, obtenidas: ${result.largeTransactions.length}`
  ).to.equal(expectedCount);
  console.log(
    `✅ Transacciones grandes verificadas: ${result.largeTransactions.length}`
  );
});

Then('no debo tener transacciones grandes', function () {
  expect(result, 'El resultado debe estar definido').to.exist;
  expect(
    result.largeTransactions,
    'Las transacciones grandes deben ser un array'
  ).to.be.an('array');
  expect(
    result.largeTransactions.length,
    'No debe haber transacciones grandes'
  ).to.equal(0);
  console.log('✅ Verificado: No hay transacciones grandes');
});

Then('debe lanzar un error', function () {
  expect(error, 'Debe haberse lanzado un error').to.exist;
  expect(error, 'El error debe ser una instancia de Error').to.be.an('Error');
  expect(
    error.message,
    'El mensaje de error debe contener información relevante'
  ).to.include('array');
  console.log(`✅ Error verificado: ${error.message}`);
});

/**
 * Hook para limpiar el estado antes de cada escenario
 */
Before(function () {
  // Limpiar variables globales antes de cada escenario
  transactions = [];
  result = undefined;
  error = undefined;
  console.log('🧹 Estado limpiado para nuevo escenario');
});

/**
 * Hook para mostrar información después de cada escenario
 */
After(function (scenario) {
  if (scenario.result.status === 'PASSED') {
    console.log('✅ Escenario completado exitosamente');
  } else if (scenario.result.status === 'FAILED') {
    console.log('❌ Escenario falló');
  }
  console.log('─'.repeat(50));
});
