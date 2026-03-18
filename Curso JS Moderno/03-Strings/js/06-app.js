
const producto = 'Monitor 24 pulgadas ';
const texto = 'en Promoción '.repeat(2)
console.log(producto.repeat(3));
console.log(producto.repeat(2.2)); // va a redondear a entero
console.log(`${producto} ${texto.repeat(3)} !!!`);
 

// Split
const actividad = 'Estoy aprendiendo Javascript Moderno';
console.log(actividad.split(" "));

const hobbies = 'Leer, caminar, escuchar musica, escribir, aprender a programar';
console.log(hobbies.split(","));

const palabra = '#JSModernoConJuan'
console.log(palabra.split("#"))