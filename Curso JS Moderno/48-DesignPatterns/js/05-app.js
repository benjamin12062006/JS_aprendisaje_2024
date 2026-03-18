

const nombre = 'Juan';
const modulo1 = (function(){

    const apellido = 'De la torre';

    function hola(){
        console.log('Hola');
    }

    return {
        hola,
        apellido
    }
})();