import Citas from "../js/classes/Citas";

describe('Probar la clase de citas', () => {

    const citas = new Citas();
    const id = Date.now();

    test('Agreagar una nueva cita', ()=> {
        const citaObj = {
            mascota: 'Firulais',
            propietario: 'Juan Perez',
            telefono: '123456789',
            fecha: '2023-10-01',
            hora: '10:00',
            sintomas: 'Tos'
        }

        citaObj.id =  id
        citas.agregarCita({...citaObj});

        //esperado
        expect(citas).toMatchSnapshot();

    } );

    test('actualizar cita', () => {
        const citaActualizada = {
            mascota: 'Nuevo nombre',
            propietario: 'Nuevo propietario',
            telefono: 'Nuevo telefono',
            fecha: 'Nueva fecha',
            hora: 'Nueva hora',
            sintomas: 'Nuevos sintomas',
             id
        }

        citas.editarCita(citaActualizada);

        expect(citas).toMatchSnapshot();
    });

    test('eliminar cita', () => {
        citas.eliminarCita(id);

        expect(citas).toMatchSnapshot();
    });


});