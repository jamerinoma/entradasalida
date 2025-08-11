//Ejercicio 3. Costo total de una compra.
//Crea un programa en Node.js que permita calcular el costo total de una compra.
//El programa debe: Solicitar al usuario el precio unitario de un producto (puede ser decimal),
// solicitar la cantidad de productos comprados (entero). Calcular el costo total multiplicando
// el precio unitario por la cantidad. 

import readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Precio unitario del producto: ", (precioStr) => {
  const precio = parseFloat(precioStr);
  if (isNaN(precio)) {
    console.log("Precio inválido.");
    rl.close();
    return;
  }

  rl.question("Cantidad de productos comprados: ", (cantidadStr) => {
    const cantidad = parseInt(cantidadStr);
    if (isNaN(cantidad)) {
      console.log("Cantidad inválida.");
    } else {
      const total = precio * cantidad;
      console.log(`Costo total de la compra: $${total.toFixed(2)}`);
    }
    rl.close();
  });
});