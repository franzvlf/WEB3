
/*##############################################
Ejercicio 2: Gestión de Inventario (Arrays y Métodos)
Escenario: Tienes una pequeña tienda y quieres gestionar tu lista de productos de forma dinámica.

Instrucciones:

Crea un arreglo llamado inventario que contenga: "Monitor", "Teclado", "Mouse".

Agrega un nuevo producto "Laptop" al final del arreglo.

Agrega un producto "Escritorio" al inicio del arreglo.

Elimina el último elemento que agregaste.

Imprime por consola el tamaño final del arreglo y el contenido completo.

.push() .unshift() .pop() .shift() .length*/


let inventario = ["Monitor", "Teclado", "Mouse"];

inventario.push("Laptop");

inventario.unshift("Escritorio");

inventario.pop();

console.log(`Tamaño del inventario: ${inventario.length}`);
console.log(inventario);