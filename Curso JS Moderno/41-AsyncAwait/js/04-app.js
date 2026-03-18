
function descargarClientes() {
    return new Promise(resolve => {
        console.log('Descargando clientes... espere...');
        setTimeout(()=>{
            resolve('El listado de clientes se descargo correctamente');
        }, 3000);
    });
}


function descargarNuevosPedidos() {
    return new Promise (resolve => {
        console.log('Descargando pedidos... espere...');
        setTimeout(()=>{
            resolve('Los pedidos se descargaron correctamente');
        }, 3000);
    });
}


const app = async ()=>{
    try{
        const clientes = await Promise.all([descargarClientes(), descargarNuevosPedidos()]);
        console.log(clientes[0]);
        console.log(clientes[1]);
        console.log(clientes);
    }catch(error){
        console.log(error);
    }
}
app();