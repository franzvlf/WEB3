/*
#################################################
Ejercicio 1: El Validador de Nombres (Strings y Condicionales)
Escenario: Estás creando un formulario de registro. Necesitas validar que el nombre de usuario cumpla con ciertas reglas.

Instrucciones:

Crea una variable llamada 'nombreDeUsuario' con cualquier texto.

Si el nombre tiene menos de 4 caracteres, imprime: "Nombre demasiado corto".

Si el nombre tiene más de 15 caracteres, imprime: "Nombre demasiado largo".

Si tiene entre 4 y 15 caracteres, imprime: "Nombre de usuario válido: [nombre]".

.length if else*/

let nombreDeUsuario = "Franz"; 

let longitud = nombreDeUsuario.length;

if (longitud < 4) {
    console.log("Nombre demasiado corto");
} else if (longitud > 15) {
    console.log("Nombre demasiado largo");
} else {
    
    console.log(`Nombre de usuario válido: ${nombreDeUsuario}`);
}