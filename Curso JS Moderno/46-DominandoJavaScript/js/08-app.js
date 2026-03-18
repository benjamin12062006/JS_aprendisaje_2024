
window.nombre = 'Monitor';

const producto = {
    precio: 300,
    disponible: true,
    mostrarInfo: function(){
        return `El producto ${self.nombre} `;
    }
}

console.log(producto.mostrarInfo()); // El producto Monitor tiene un precio de 30000