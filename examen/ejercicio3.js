/*#######################################################
Ejercicio 3: Detector de Mensajes (Strings y Métodos)
Escenario: Quieres crear un filtro básico para detectar si un mensaje es importante o si es spam.

Instrucciones:

Crea una variable "mensajeRecibido" con el texto: "OFERTA increíble sOlo por hoy".

Convierte todo el texto a minúsculas para facilitar la búsqueda.

Verifica si el mensaje contiene la palabra "oferta".

Si la contiene, imprime: "Posible spam detectado".

Si no la contiene, imprime: "Mensaje seguro".

.toLowerCase() .toUpperCase() . if else*/


let mensajeRecibido = "OFERTA increíble solo por hoy";

let mensajeMinusculas = mensajeRecibido.toLowerCase();

if (mensajeMinusculas.includes("oferta")) {
    console.log("Posible spam detectado");
} else {
    console.log("Mensaje seguro");
}