//elimianr una cita

describe('Crear y Editar Cita', () => {
    it('Carga de la página principal y crea una nueva cita', () => {
        cy.visit('/index.html');

        cy.get('[data-cy="mascota"]').type('Perro');
        cy.get('[data-cy="propietario"]').type('Juan');
        cy.get('[data-cy="telefono"]').type('123456789');
        cy.get('[data-cy="fecha"]').type('2021-06-28');
        cy.get('[data-cy="hora"]').type('09:00');
        cy.get('[data-cy="sintomas"]').type('No come');
        cy.get('[data-cy="crear-cita"]').click();

        cy.get('[data-cy="citas-heading"]')
            .invoke('text')
            .should('equal', 'Administra tus Citas ');

        cy.get('[data-cy="alerta"]')
            .should('have.class', 'alert-success')
            .invoke('text')
            .should('equal', 'Se agregó correctamente');


        cy.get('[data-cy="eliminar-cita"]')//            btnEliminar.dataset.cy = 'eliminar-cita';
            .click();

        cy.get('[data-cy="citas-heading"]')
            .invoke('text')
            .should('equal', 'No hay Citas, comienza creando una');

    });

});

