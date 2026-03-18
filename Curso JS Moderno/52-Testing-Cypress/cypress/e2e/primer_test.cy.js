///  <reference types="cypress" />

describe('carga la pagina principa,(primer test)', () => {
    it('Carga la pagina principal', () => {
        cy.visit('/index.html');

        //  Verificar que elemento y texto exista
        cy.contains('[data-cy=titulo-proyecto]', 'Administrador de Pacientes de Veterinaria');

        // Verificar que el elemento exista
        cy.get('[data-cy=titulo-proyecto]').should('exist');

        // Verificar que el elemento exista y contenga un texto en
        cy.get('[data-cy=titulo-proyecto]')
            .invoke('text')
            .should('equal', 'Administrador de Pacientes de Veterinaria');

        //verificar que exista texto
        cy.get('[data-cy="citas-heading" ]')
            .invoke('text')
            .should('not.equal', 'No hay Citas, comienza creando una');
    });
});