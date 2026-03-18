export let cliente = {
    mesa: '',
    hora: '',
    pedido: []
};

export let categorias={
    1:'Comida',
    2:'Bebida',
    3:'Postres',
    4:'Comida Especial'
}




export function setCliente(newCliente) {
    cliente = newCliente;
}

export function getCliente() {
    return cliente;
}