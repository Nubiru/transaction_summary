# Procesador de Transacciones Financieras

Una aplicación Node.js para procesar y resumir transacciones financieras, desarrollada como práctica de programación modular.

## 📋 Descripción del Problema

Crear una función que procese una lista de transacciones financieras y devuelva un resumen con:

- El balance total (ingresos - gastos)
- El número total de transacciones
- El promedio de ingresos y gastos
- Listar las transacciones superiores a un monto específico

## 🎯 Metodología de Resolución

Seguimos estos pasos para resolver el problema:

### 1. Entender el Problema

- Procesar un array de objetos transacción
- Clasificar transacciones por tipo (income o expense)
- Realizar cálculos matemáticos (suma, conteo, promedio)
- Filtrar transacciones según un monto mínimo

### 2. Descomposición del Problema

Dividimos el problema en partes más pequeñas:

- Validar datos de entrada
- Calcular el balance total
- Contar transacciones
- Calcular promedios por tipo
- Filtrar transacciones grandes

### 3. Planificación

- Usar `reduce` para sumar ingresos/gastos
- Utilizar `filter` y `length` para conteos
- Implementar un filtro adicional para montos grandes
- Separar responsabilidades en módulos

### 4. Implementación

- Crear módulos especializados
- Implementar validaciones robustas
- Agregar manejo de errores
- Crear datos de prueba

## 🏗️ Estructura del Proyecto

```
transaction_summary/
├── src/
│   ├── validators.js          # Funciones de validación
│   ├── calculators.js         # Funciones de cálculo matemático
│   ├── transactionProcessor.js # Lógica principal de procesamiento
│   └── data.js               # Datos de ejemplo y generadores
├── index.js                  # Punto de entrada de la aplicación
├── package.json              # Configuración del proyecto
└── README.md                 # Este archivo
```

## 🚀 Instalación y Uso

### Prerrequisitos

- Node.js (versión 14 o superior)
- npm

### Instalación

```bash
# Clonar o descargar el proyecto
cd transaction_summary

# Instalar dependencias (si las hubiera)
npm install
```

### Ejecución

```bash
# Ejecutar la aplicación
npm start

# O ejecutar directamente
node index.js

# Ver información de la aplicación
node index.js --info
```

## 📚 Módulos de la Aplicación

### 1. `src/validators.js`

**Responsabilidad**: Validar datos de entrada

- `validarTransaccion()` - Valida una transacción individual
- `validarArrayTransacciones()` - Valida un array de transacciones
- `validarUmbral()` - Valida el parámetro de umbral

### 2. `src/calculators.js`

**Responsabilidad**: Realizar cálculos matemáticos

- `calcularTotalIngresos()` - Suma todos los ingresos
- `calcularTotalGastos()` - Suma todos los gastos
- `calcularBalance()` - Calcula el balance total
- `contarTransacciones()` - Cuenta el total de transacciones
- `calcularPromedioPorTipo()` - Calcula promedios por tipo
- `filtrarTransaccionesGrandes()` - Filtra por umbral

### 3. `src/transactionProcessor.js`

**Responsabilidad**: Orquestar el procesamiento completo

- `procesarTransacciones()` - Función principal de procesamiento
- `generarReporte()` - Genera reporte formateado

### 4. `src/data.js`

**Responsabilidad**: Proporcionar datos de prueba

- `obtenerTransaccionesEjemplo()` - Datos de ejemplo
- `generarTransaccionesAleatorias()` - Generador de datos aleatorios

## 🔧 Uso de la API

### Procesar Transacciones

```javascript
const { procesarTransacciones } = require('./src/transactionProcessor');

const transacciones = [
  { id: 1, description: 'Salario', amount: 5000, type: 'income' },
  { id: 2, description: 'Alquiler', amount: 1500, type: 'expense' }
];

const resumen = procesarTransacciones(transacciones, 1000);
console.log(resumen);
```

### Generar Reporte

```javascript
const { generarReporte } = require('./src/transactionProcessor');
const reporte = generarReporte(resumen);
console.log(reporte);
```

## 📊 Estructura de Datos

### Transacción

```javascript
{
    id: number,           // Identificador único
    description: string,  // Descripción de la transacción
    amount: number,       // Monto (debe ser >= 0)
    type: string         // "income" o "expense"
}
```

### Resumen

```javascript
{
    balance: number,                    // Balance total
    totalTransacciones: number,         // Total de transacciones
    promedioIngresos: number,          // Promedio de ingresos
    promedioGastos: number,            // Promedio de gastos
    transaccionesGrandes: Array,       // Transacciones >= umbral
    cantidadTransaccionesGrandes: number,
    umbralUtilizado: number,           // Umbral utilizado
    fechaProcesamiento: string         // Fecha de procesamiento
}
```

## 🧪 Casos de Prueba

La aplicación incluye varios conjuntos de datos de prueba:

- **Transacciones de ejemplo**: Datos realistas para demostración
- **Transacciones problemáticas**: Datos inválidos para probar validaciones
- **Generador aleatorio**: Para pruebas de rendimiento

## 🎓 Conceptos de Programación Aplicados

### Programación Modular

- Separación de responsabilidades
- Módulos especializados
- Reutilización de código

### Programación Funcional

- Uso de `map`, `filter`, `reduce`
- Funciones puras
- Inmutabilidad de datos

### Manejo de Errores

- Validación de entrada
- Try-catch para errores
- Mensajes descriptivos

### Documentación

- Comentarios explicativos
- JSDoc para funciones
- README detallado

## 🔮 Posibles Mejoras

1. **Validación avanzada**: Validar que cada transacción tenga amount numérico y type válido
2. **Optimización**: Procesar arrays grandes con una sola iteración
3. **Persistencia**: Guardar datos en base de datos
4. **API REST**: Crear endpoints HTTP
5. **Interfaz web**: Crear frontend con HTML/CSS/JS
6. **Testing**: Agregar pruebas unitarias con Jest
7. **Logging**: Sistema de logs más robusto

## 📝 Notas de Aprendizaje

Este proyecto demuestra:

- Cómo descomponer un problema complejo en partes manejables
- La importancia de la validación de datos
- Cómo estructurar código modular en Node.js
- Buenas prácticas de documentación
- Manejo de errores en JavaScript

## 👨‍💻 Autor

Estudiante UPC - Metodologías de Resolución de Problemas

## 📄 Licencia

MIT License
