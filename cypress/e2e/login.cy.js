
describe('Login', () => {
  beforeEach(() => {
    //Arrange
    cy.visit('/')
  })

  it('Login com dados válidos devem permitir entrada no sistema', () => {
    //Action
    cy.fazerLoginComCredenciaisValidas()

    //Assert
    cy.contains('h4', 'Realizar Transferência').should('be.visible')
  })

  it('Login com dados inválidos devem apresentar mensagem de erro', () => {
    //Action
    cy.fazerLoginComCredenciaisInValidas()

    //Assert
    cy.verificarMensagemNoToast('Erro no login. Tente novamente.')

  })
})
