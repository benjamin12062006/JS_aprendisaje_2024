const aplicarDescuento = new Promise((resolve,reject)=>{
    const descuento = true

    if(descuento){
        resolve('Descuento Aplicado')
    }else{
        reject('No se pudo aplicar descuento')
    }
})

aplicarDescuento
    .then(resultado=>{
        mensaje(resultado)
    })
    .catch(error=>{
        console.log(error)
    })


function mensaje(mensaje){
    console.log(mensaje)
}