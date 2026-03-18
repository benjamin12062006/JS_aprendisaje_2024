function descargarClientes(){
    return new Promise((resolve,reject)=>{
        const errror = true;
        setTimeout(()=>{
            if (!errror){
                resolve('El listado de clientes se descargo correctamente');
            }else{
                reject('Error en la conexion');
            }
        },3000);
    })
}

// Async await
const ejecutar = async ()=>{
    try {
        console.log(1+1);
        const respuesta = await descargarClientes();
        console.log(2+2);
        console.log(respuesta);
    } catch (error) {
        console.log(error);
    }
}

ejecutar();