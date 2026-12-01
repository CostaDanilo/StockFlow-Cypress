import EstoquePage from '../pages/EstoquePage'

describe('Consulta de Estoque', () => {

  beforeEach(() => {
    cy.visit('/')
    
    cy.get('[data-cy="login-email"]').type('admin@stockflow.com')
    cy.get('[data-cy="login-password"]').type('123456')
    cy.get('[data-cy="login-submit"]').click()

    cy.get('[data-cy="nav-inventory"]').click()
  })

  it('Deve pesquisar um produto existente no estoque', () => {

    EstoquePage.pesquisarProduto('Notebook corporativo')

    EstoquePage.validarProdutoNaTabela('Notebook corporativo')

  })
  it('Deve pesquisar um produto inexistente no estoque', () => {

    EstoquePage.pesquisarProduto('Produto Inexistente Cypress');

    cy.contains('Nenhum produto encontrado').should('be.visible');

  });
})
