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


async function ejecutar(){
    try {
        console.log(1+1);
        const respuesta = await descargarClientes();
        console.log(respuesta);
    }catch (error){
        console.log(error);
    }
}

ejecutar();