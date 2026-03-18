const cliente = {
    nombre: 'Juan',
    saldo: 500
}

describe('Testing de objetos', () => {
    test('El cliente tiene un saldo de 500', () => {
        expect(cliente.saldo).toBeGreaterThan(400);
    });
    test('Es Juan', ()=>{
        expect(cliente.nombre).toBe('Juan');
    })
    test('No es otro cliente', ()=>{
        expect(cliente.nombre).not.toBe('Pedro');
    })
    test('No tiene 600, ', ()=>{
        expect(cliente.saldo).not.toBeGreaterThan(600);

    })
});