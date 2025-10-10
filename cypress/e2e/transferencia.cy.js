describe('Transferencias', () => {
    beforeEach(() => {
        cy.visit('/')

        cy.fixture('credenciais').then(credenciais => {
            cy.get('#username').click().type(credenciais.valida.usuario)
            cy.get('#senha').click().type(credenciais.valida.senha, { log: false })
        })

        cy.contains('button', 'Entrar').click()
    })

    it('Deve transferir quando informo dados de valor válido', () => {
        cy.get('label[for="conta-origem"]').parent().as('contaOrigem')
        cy.get('@contaOrigem').click()
        cy.get('@contaOrigem').contains('Maria Oliveira').click()


        cy.get('label[for="conta-destino"]').parent().as('contaDestino')
        cy.get('@contaDestino').click()
        cy.get('@contaDestino').contains('João da Silva').click()

        cy.get('#valor').click().type('11')

        cy.contains('button', 'Transferir').click()

        cy.get('.toast').should('have.text', 'Transferência realizada!')

    })
})