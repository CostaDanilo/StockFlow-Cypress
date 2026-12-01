class EstoquePage {

  pesquisarProduto(produto) {
    cy.get('[data-cy="inventory-search"]')
      .clear()
      .type(produto)
  }

  validarProdutoNaTabela(produto) {
    cy.get('[data-cy="inventory-table"]')
      .should('contain', produto)
  }

  validarProdutoNaoEncontrado(produto) {
    cy.get('[data-cy="inventory-table"]')
      .should('not.contain', produto)
  }

  validarQuantidadeResultados(quantidade) {
    cy.get('[data-cy="inventory-count"]')
      .should('contain', quantidade)
  }

}

export default new EstoquePage()