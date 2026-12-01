import LoginPage from '../pages/LoginPage';
import ProdutoPage from '../pages/ProdutoPage';

describe('Cadastro de Produto - StockFlow', () => {

  beforeEach(() => {
    LoginPage.visit();

    cy.fixture('usuarios').then((dados) => {
      LoginPage.login(
        dados.usuarioValido.email,
        dados.usuarioValido.senha
      );
    });

    ProdutoPage.acessarCadastroProduto();
  });

  it('Deve cadastrar um produto com sucesso', () => {
    cy.fixture('produtos').then((dados) => {
      ProdutoPage.cadastrarProduto(dados.produtoValido);
      cy.contains(dados.produtoValido.nome).should('be.visible');
cy.contains(dados.produtoValido.sku).should('be.visible');
      
    });

  });
it('Não deve cadastrar produto com SKU duplicado', () => {
  cy.fixture('produtos').then((dados) => {
ProdutoPage.cadastrarProduto(dados.produtoValido);
ProdutoPage.acessarCadastroProduto();
    ProdutoPage.cadastrarProduto(dados.produtoDuplicado);

    cy.contains('Já existe um produto cadastrado com este SKU.')
      .should('be.visible');

  });
});
});