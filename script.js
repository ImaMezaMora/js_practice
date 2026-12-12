console.log("¡Hola, mundo! Este es mi primer código en Js");


let nombre = "Imanol";
let edad = 25; 
let meta = "Trabajar en Osaka";

console.log(nombre);
console.log(edad);
console.log(meta);

let precioDolar = 40;
let cantidadDolares = 10;
let totalEnBolivares = precioDolar * cantidadDolares;

console.log("Tengo " + cantidadDolares + " dólares, que son " + totalEnBolivares + " bolívares.");

let edadUsuario = 15;

if (edadUsuario >= 18) {
    console.log("Eres mayor de edad, puedes entrar.");
} else {
    console.log("Eres menor de edad, no puedes entrar.");
}

for (let i = 1; i <= 5; i++) {
    console.log("Número: " + i);
}

let lenguajes = ["HTML", "CSS", "JavaScript", "React"];

console.log(lenguajes);
console.log(lenguajes[0]); /* Imprime el primer elemento (HTML) */
console.log(lenguajes.length); /* Cuántos elementos hay (4) */

for (let i = 0; i < lenguajes.length; i++) {
    console.log("Yo sé: " + lenguajes[i]);
}

function sumar(numero1, numero2) {
    let resultado = numero1 + numero2;
    return resultado;
}

console.log(sumar(5,10));
console.log(sumar(100, 250));
console.log(sumar(2, 2));

const sumarFlecha = (a, b) => a + b;

let miPerfil = {
    nombre: "Imanol",
    edad: 20,
    país: "Venezuela",
    meta: "Trabajar en Osaka",
    esProgramador: true,
    lenguajesFavortitos: ["JavaScript", "HTML", "CSS"]
};

console.log(miPerfil);

console.log("Hola, soy " + miPerfil.nombre);
console.log("Mi meta es " + miPerfil.meta);
console.log("Mi lenguaje favorito es " + miPerfil.lenguajesFavortitos[0]);

miPerfil.edad = 21;
console.log("El próximo año tendré " + miPerfil.edad + "años");

miPerfil.comidaFavorita = "Arepa";
console.log("Mi comida favortita es la " + miPerfil.comidaFavorita);

let boton = document.getElementById("miBoton");

boton.addEventListener("click", function() {
    alert("¡Hola Imanol! Acabas de manipular el DOM con JavaSript 🚀");
});
