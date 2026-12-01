class ProdutoPage {

  acessarCadastroProduto() {
    cy.get('[data-cy="nav-new-product"]').click();
  }

  preencherNome(nome) {
    cy.get('[data-cy="product-name"]').clear().type(nome);
  }

  preencherSku(sku) {
    cy.get('[data-cy="product-sku"]').clear().type(sku);
  }
  selecionarCategoria(categoria) {
    cy.get('[data-cy="product-category"]').select(categoria);
  }

  preencherFornecedor(fornecedor) {
    cy.get('[data-cy="product-supplier"]').clear().type(fornecedor);
  }

  preencherQuantidade(quantidade) {
    cy.get('[data-cy="product-quantity"]').clear().type(quantidade);
  }

  preencherEstoqueMinimo(estoqueMinimo) {
    cy.get('[data-cy="product-minimum"]').clear().type(estoqueMinimo);
  }

  preencherPreco(preco) {
    cy.get('[data-cy="product-price"]').clear().type(preco);
  }

  preencherLocalizacao(localizacao) {
    cy.get('[data-cy="product-location"]').clear().type(localizacao);
  }

  salvarProduto() {
    cy.get('[data-cy="product-save"]').click();
  }
    cadastrarProduto(produto) {
    this.preencherNome(produto.nome);
    this.preencherSku(produto.sku);
    this.selecionarCategoria(produto.categoria);
    this.preencherFornecedor(produto.fornecedor);
    this.preencherQuantidade(produto.quantidade);
    this.preencherEstoqueMinimo(produto.estoqueMinimo);
    this.preencherPreco(produto.preco);
    this.preencherLocalizacao(produto.localizacao);
    this.salvarProduto();
  }
}

export default new ProdutoPage();