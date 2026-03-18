const ciudades = ['UEE','BRO','MUSA','BEN']

const ordenes = new Set([122,123,12,34,12,43])
const datos = new Map()
datos.set('amigo','Olguin')
datos.set('amiga','kamila')

// for (let entry of ciudades.entries()){
//     console.log(entry)
// }
// for (let entry of ordenes.entries()){
//     console.log(entry)
// }
// for (let entry of datos.entries()){
//     console.log(entry)
// }

// for (let value of datos.values()){
//     console.log(value)
// }


// for (let keys of datos.keys()){
//     console.log(keys)
// }
// for (let keys of ordenes.keys()){
//     console.log(keys)
// }


for(let ciudad of ciudades){
    console.log(ciudad)
}

for(let ciudad of ordenes){
    console.log(ciudad)
}
for(let ciudad of datos){
    console.log(ciudad)
}