
describe('Login', () => {
  it('Login com dados válidos devem permitir entrada no sistema', () => {
    //Arrange
    cy.visit('http://localhost:4000')

    //Action
    cy.get('#username')
      .click()
      .type('douglas.lang')

    cy.get('#senha')
      .click()
      .type('123456', { log: false })

    cy.get('#login-section > .btn').click()

    //Assert
    cy.contains('h4', 'Realizar Transferência').should('be.visible')
  })
})
