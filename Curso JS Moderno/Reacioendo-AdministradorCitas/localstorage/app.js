const practicando = {
    nombre: 'Practicando',
    nivel: 'medio',
    fuerza: 100,
    vida: 100
}
sessionStorage.setItem('practicando', JSON.stringify(practicando));
const practicandoDos =[
    objeto1={
        nombre: 'Practicando',
        nivel: 'medio',
        fuerza: 100,
        vida: 100
    },
]
const convirtiendoString = JSON.stringify(practicandoDos);
// console.log(typeof convirtiendoString);
localStorage.setItem('practicando2', convirtiendoString);

const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio'];
const mesesString = JSON.stringify(meses);
localStorage.setItem('meses', mesesString);


// sacar elementos de storage
const mesesLocalStorage =  localStorage.getItem('meses');
const mesesparsed = JSON.parse(mesesLocalStorage);
console.log(mesesparsed);

const practicandoLocalStorage = localStorage.getItem('practicando2');
console.log(JSON.parse(practicandoLocalStorage));


// Eliminar Elementos
localStorage.removeItem('meses');

// Actualizar Elementos

const practicandoLocalStorage2 = JSON.parse(localStorage.getItem('practicando2'));
practicandoLocalStorage2[0].vida = 400;
console.log(practicandoLocalStorage2[0]);

practicandoLocalStorage2.push( nuevoArray ={
    nombre: 'Practicando',
    nivel: 'medio',
    fuerza: 100,
    vida: 100
})

localStorage.setItem('practicando2', JSON.stringify(practicandoLocalStorage2));

// Limpiar todo el storage
sessionStorage.clear();