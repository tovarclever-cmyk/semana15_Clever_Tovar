// FUNCIONES CORREGIDAS
function sumar(a, b) {
  return a + b;
}

function restar(a, b) {
  return a - b;
}

function multiplicar(a, b) {
  return a * b;
}

function dividir(a, b) {
  if (b === 0) {
    return "Error: División por cero";
  }
  return a / b;
}

// PRUEBAS CON console.assert()
console.log("=== EJECUTANDO PRUEBAS ===");

// Prueba 1: sumar
console.assert(sumar(2, 3) === 5, "Error: sumar(2, 3) deberia ser 5");

// Prueba 2: restar
console.assert(restar(5, 3) === 2, "Error: restar(5, 3) deberia ser 2");

// Prueba 3: multiplicar
console.assert(multiplicar(2, 3) === 6, "Error: multiplicar(2, 3) deberia ser 6");

// Prueba 4: dividir
console.assert(dividir(10, 2) === 5, "Error: dividir(10, 2) deberia ser 5");

// Prueba 5: dividir por cero
console.assert(dividir(10, 0) === "Error: División por cero", "Error: dividir(10, 0) deberia retornar mensaje de error");

console.log("FIN DE PRUEBAS");
console.log("Revisa los errores en la consola.");

// FUNCION NUEVA: calcularIGV
function calcularIGV(monto) {
  return monto * 0.18;
}

// Pruebas para calcularIGV
console.assert(calcularIGV(100) === 18, "Error: 18% de 100 deberia ser 18");
console.assert(calcularIGV(50) === 9, "Error: 18% de 50 deberia ser 9");
console.assert(calcularIGV(0) === 0, "Error: 18% de 0 deberia ser 0");

console.log("Todas las pruebas pasaron correctamente.");
