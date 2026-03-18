const abrirBrn = document.querySelector('#abrir-pantalla-completa');
const salirBrn = document.querySelector('#salir-pantalla-completa');

abrirBrn.addEventListener('click', pantallacompleta);
salirBrn.addEventListener('click', cerrarPantallacompleta);

function pantallacompleta(){
    document.documentElement.requestFullscreen()
}
function cerrarPantallacompleta(){
    document.exitFullscreen()
}