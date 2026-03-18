const paises = []

function nuecoPais(pais, callback){
    paises.push(pais)
    console.log(`Agregado: ${pais}`)
    callback()
}
function mosdtarPaises(){
    console.log(paises)
}

function iniciarCallBackHell(){
    setTimeout(()=>{
        nuecoPais('Alemania',mosdtarPaises)
        setTimeout(()=>{
            nuecoPais('Bulgaria',mosdtarPaises)
            setTimeout(()=>{
                nuecoPais('Estonia',mosdtarPaises)
                    setTimeout(()=>{
                        nuecoPais('Brazil',mosdtarPaises)
                        setTimeout(()=>{
                            nuecoPais('Bulgaria',mosdtarPaises)
                            setTimeout(()=>{
                                nuecoPais('Filipinas',mosdtarPaises)
                            },3000)
                        },3000)
                    },3000)
            },3000)
        },3000)
    },3000)
}

iniciarCallBackHell()
