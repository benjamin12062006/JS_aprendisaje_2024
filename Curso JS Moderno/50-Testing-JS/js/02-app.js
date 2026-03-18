function  suma (a,b) {
    return a + b;
}

function restar(a,b) {
    return a - b;
}


async function sumaAsync(a,b) {
    return Promise.resolve(a+b);
}


let resultado = suma(2,3);
let esperado = 5;


expect(resultado).toBe(esperado);

if (resultado !== esperado) {
    console.error(`El resultado ${resultado} es diferente a lo esperado ${esperado}`);
}else  {
    console.log('La suma es correcta');
}


resultado = restar(10,5);
esperado = 5;

if (resultado !== esperado) {
    console.error(`El resultado ${resultado} es diferente a lo esperado ${esperado}`);
}else  {
    console.log('La resta es correcta');
}




expect(resultado).toBe(esperado);

test('Suma 10 + 5 = 15',async () => {
    const resultado = await sumaAsync(10,5);
    const esperado = 15;
    expect(resultado).toBe(esperado);
});


async function test(mensaje,callback) {
    try{
        await callback();
        console.log(`El test ${mensaje} se ejecuto correctamente`);
    }catch (error) {
        console.error(error);
    }
}



function expect(resultado) {
    return{
        toBe(esperado) {
            if (resultado !== esperado) {
                console.error(`El resultado ${resultado} es diferente a lo esperado ${esperado}`);
            }else  {
                console.log('La suma es correcta');
            }
        },
        toEqual(esperado) {
            if (resultado !== esperado) {
                console.error(`El resultado no es igual a ${resultado} es diferente a lo esperado ${esperado}`);
            }else  {
                console.log('La suma es correcta');
            }
        }
    }
}