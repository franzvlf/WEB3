/*#######################################################
Ejercicio 4: El Sistema de Descuentos (Operador Ternario)
Escenario: Una tienda ofrece un descuento especial si el cliente es "Miembro VIP" o si su compra es mayor a $100.

Instrucciones:

Crea una variable montoCompra (número) y otra esMiembroVip (booleano). // 0 1

Usa un solo operador ternario para asignar a una variable llamada mensajeFinal lo siguiente:

Si el monto es mayor a 100 O es miembro VIP, el mensaje debe ser: "¡Tienes un 20% de descuento!".

De lo contrario, el mensaje debe ser: "No aplicas al descuento".

Imprime mensajeFinal.

() ? true : false  --- or*/


let montoCompra = 133;
let esMiembroVip = false;

let mensajeFinal = (montoCompra > 100 || esMiembroVip === true) 
    ? "¡Tienes un 20% de descuento!" 
    : "No aplicas al descuento";
console.log(mensajeFinal);