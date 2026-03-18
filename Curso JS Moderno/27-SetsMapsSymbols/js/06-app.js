function crearIterar(carrito){
    let i = 0;
    return{
        siguiente:()=>{
            const fin = (i>= carrito.length)
            const valor =  !fin ? carrito[i++] : undefined

            return{
                valor,
                fin
            }
        }
    }
}
// function crearIterador(carrito) {
//     let i = 0;

//     return {
//         siguiente: () => {
//             let fin = (i >= carrito.length);
//             let valor = !fin ? carrito[i++] : undefined;

//             return {
//                 fin: fin,
//                 valor: valor
//             };
//         }
//     };
// }
const carrito = ['prod','2','3']
const recorrerIterador = crearIterar(carrito)

console.log(recorrerIterador.siguiente());console.log(recorrerIterador.siguiente());console.log(recorrerIterador.siguiente());console.log(recorrerIterador.siguiente())

