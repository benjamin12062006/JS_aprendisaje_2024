const password = "123456";
describe('Validar contraseñas de que tenga al mens 6 caracteres', () => {
    test('Validar que la contraseña tenga 6 caracteres', () => {
        expect(password).toHaveLength(6);
    });

    test('Validar que la contraseña no sea nula', () => {
        expect(password).not.toBeNull();
    });

    test('password no vacio',()=>{
        expect(password).not.toHaveLength(0);
    })


})