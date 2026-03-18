
//Crear nueva cita

describe('Crear Nueva Cita', () => {

    it('carga de la pagina principal ', () => {
            cy.visit('/index.html');

            cy.get('[data-cy="mascota" ')
                .type('Perro');
            cy.get('[data-cy="propietario" ')
                .type('Juan');
            cy.get(' [data-cy="telefono" ')
                .type('123456789');
            cy.get(' [data-cy="fecha" ')
                .type('2021-06-28');
            cy.get(' [data-cy="hora" ')
                .type('09:00');
            cy.get(' [data-cy="sintomas" ')
                .type('No come');
            cy.get('[data-cy="crear-cita"]')
                .click();

            cy.get('[data-cy="citas-heading"]')
                .invoke('text')
                .should('equal', 'Administra tus Citas ');

        cy.get('[data-cy="alerta"]')
            .should('have.class', 'alert-success')
            .invoke('text')
            .should('equal', 'Se agregó correctamente');





    });

} );