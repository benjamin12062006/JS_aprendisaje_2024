const cliente = 'Juan';


function mostrarCliente(){
    const cliente = 'Pablo';
    function mostrarCliente(){
        console.log(cliente);
    }
    mostrarCliente();
}

const mostrar = mostrarCliente;


const login = true;
function clienteLogueado(){
    const cliente= 'Juan';
    console.log(cliente);
    if(login){
        console.log(cliente);
        const cliente = 'Admin';
        console.log(cliente);
    }
}
clienteLogueado();