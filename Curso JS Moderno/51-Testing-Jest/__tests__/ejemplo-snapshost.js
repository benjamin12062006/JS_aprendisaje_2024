const cliente={
    nombre:'Juan',
    balance:400,
    tipo:'Premium'
}
describe('Testing de objetos',()=>{
    test('Es juan Pablo',()=>{
        expect(cliente.nombre).toBe('Juan');
    });
    test('Creando el snapshot',()=>{
        expect(cliente).toMatchSnapshot();
    });
})