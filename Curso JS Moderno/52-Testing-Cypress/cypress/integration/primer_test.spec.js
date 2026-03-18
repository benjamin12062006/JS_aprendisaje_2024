///  <reference types="cypress" />

describe('carga la pagina principa,(primer test)', () => {
    it('Carga la pagina principal', () => {
        cy.contains('h1', 'Administrador de Pacientes de Veterinaria');
    });
});