//Ejercicio 1. Calcular el promedio de tres nota.
//Crea un programa en Node.js que solicite al usuario tres notas (pueden ser decimales). 
//El programa debe calcular el promedio de las tres notas y mostrar el resultado en consola.

import readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const notas = [];

function pedirNota(i) {
  rl.question(`Ingresa la nota ${i + 1}: `, (respuesta) => {
    const nota = parseFloat(respuesta);
    if (isNaN(nota)) {
      console.log("Por favor, ingresa un número válido.");
      pedirNota(i);
    } else {
      notas.push(nota);
      if (notas.length < 3) {
        pedirNota(i + 1);
      } else {
        const promedio = notas.reduce((a, b) => a + b, 0) / 3;
        console.log(`El promedio de las notas es: ${promedio.toFixed(2)}`);
        rl.close();
      }
    }
  });
}

pedirNota(0);