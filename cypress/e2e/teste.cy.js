
describe('agina Inicial',() => {
    it('deve exibir o título corretamente',() =>{
        cy.visit('http://localhost:3000/')
        cy.contains('Teste cypress').should('be.visible')
    })
})