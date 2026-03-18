function Vendedor(nombre) {
    this.nombre = nombre;
    this.sala = null;
}

Vendedor.prototype = {
    oferta: function (articulo, precio) {
        console.log(`Tenemos el siguiente articulo ${articulo}, iniciamos en ${precio}`);
    },
    vendedor: function (comprador){
        console.log(`Vendedido: ${comprador.nombre}`);
    }
}


function comprador(nombre) {
    this.nombre = nombre;
    this.sala = null;
}

comprador.prototype ={
    oferta: function (cantidad, comprador) {
        console.log(`${comprador.nombre} : ${cantidad}`);
    }
}

function subasta() {
    let compradores ={};

    return{
        resgistrar: usuario =>{
            compradores[usuario.nombre] = usuario;
            usuario.sala = this;
            console.log(compradores[usuario.nombre]);
        }
    }
}

subasta.prototype={
    indetificar: function (comprador) {
        console.log(comprador.nombre);
    }
}

const benja = new comprador('Benja');
const pablo = new comprador('Pablo');
const vendedor = new Vendedor('Vendedor');
const subastaIntance = new subasta();

subastaIntance.resgistrar(benja);
subastaIntance.resgistrar(pablo);
subastaIntance.resgistrar(vendedor);



vendedor.oferta('Auto', 3000);

benja.oferta(2500, benja);
pablo.oferta(3000, pablo);
vendedor.vendedor(benja);