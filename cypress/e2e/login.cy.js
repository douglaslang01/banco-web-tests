
describe('Login', () => {
  beforeEach(() => {
    //Arrange
    cy.visit('http://localhost:4000')
  })

  it('Login com dados válidos devem permitir entrada no sistema', () => {
    //Action
    cy.fixture('credenciais').then(credenciais => {
      cy.get('#username')
        .click()
        .type(credenciais.valida.usuario)

      cy.get('#senha')
        .click()
        .type(credenciais.valida.senha, { log: false })
    })

    cy.contains('button', 'Entrar').click()

    //Assert
    cy.contains('h4', 'Realizar Transferência').should('be.visible')
  })

  it('Login com dados inválidos devem apresentar mensagem de erro', () => {
    //Action

    cy.fixture('credenciais').then(credenciais => {
      cy.get('#username')
        .click()
        .type(credenciais.invalida.usuario)

      cy.get('#senha')
        .click()
        .type(credenciais.invalida.senha, { log: false })
    })


    cy.contains('button', 'Entrar').click()

    //Assert
    cy.get('.toast')
      .should('be.visible')
      .should('have.text', 'Erro no login. Tente novamente.')

  })
})
