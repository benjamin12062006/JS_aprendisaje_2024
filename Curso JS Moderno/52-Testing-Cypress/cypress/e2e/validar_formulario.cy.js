
//validar formulario

describe('Validar formulario',() =>{
    it('Submit al formulario y mostra alerta de error ', () => {
        cy.visit('/index.html');


        cy.get('[data-cy="form"]')
            .submit();

        cy.get('[data-cy="alerta"]')
            .should('exist')
            .invoke('text')
            .should('equal', 'Todos los campos son Obligatorios');

        cy.get('[data-cy="alerta"]')
            .should('have.class', 'alert-danger')
            .invoke('text')
            .should('equal', 'Todos los campos son Obligatorios');



    });
});