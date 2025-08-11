//Ejercicio 2. Convertir kilómetros a millas.
//Solicita una cantidad en kilómetros (decimal), convierte a millas,
//sabiendo que 1km = 0.621371mi. Muestra el resultado con dos decimales.
  
import readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Ingresa la cantidad en kilómetros: ", (respuesta) => {
  const km = parseFloat(respuesta);
  if (isNaN(km)) {
    console.log("Por favor, ingresa un número válido.");
  } else {
    const millas = km * 0.621371;
    console.log(`${km} km equivalen a ${millas.toFixed(2)} millas.`);
  }
  rl.close();
});