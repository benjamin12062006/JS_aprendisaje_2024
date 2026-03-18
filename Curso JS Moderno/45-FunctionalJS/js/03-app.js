const carrito = [
    { nombre: 'Monitor 27 Pulgadas', precio: 500 },
    { nombre: 'Television', precio: 100 },
    { nombre: 'Tablet', precio: 200 },
    { nombre: 'Audifonos', precio: 300 },
    { nombre: 'Teclado', precio: 400 },
    { nombre: 'Celular', precio: 700 }
];

const mayor400 = producto => {
    return producto.precio > 400;
}

const resultado = carrito.filter(mayor400);  // [ { nombre: 'Monitor 27 Pulgadas', precio: 500 }, { nombre: 'Celular', precio: 700 } ]
