
const restaurantApp = {};

restaurantApp.platillos = [
    {
        platillo: 'Pizza',
        precio: 25
    },
    {
        platillo: 'Hamburguesa',
        precio: 20
    },
    {
        platillo: 'Hot Dog',
        precio: 15
    }
]

console.log(restaurantApp.platillos)



restaurantApp.funciones ={
    mostraMenu: platillos=>{
        console.log('Bienvenido al menu');

        platillos.forEach((platillo, index) =>{
            console.log(`${index}: ${platillo.platillo} $${platillo.precio}`);
        });
    },
    ordenar: id =>{
        console.log(`Tu platillo: ${restaurantApp.platillos[id].platillo} se esta preparando`);
    },

    agregarPlatillo:(platillo, precio)=>{
        const nuevo = {
            platillo,
            precio
        }
        restaurantApp.platillos.push(nuevo);

    }
}

restaurantApp.funciones.ordenar(1);

restaurantApp.funciones.agregarPlatillo('Pastel', 25);

const {platillos} = restaurantApp;

restaurantApp.funciones.mostraMenu(platillos);