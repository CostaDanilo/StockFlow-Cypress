import LoginPage from '../pages/LoginPage';

describe('Login - StockFlow', () => {

  beforeEach(() => {
    LoginPage.visit();
  });

  it('Deve realizar login com sucesso', () => {
    cy.fixture('usuarios').then((dados) => {
      LoginPage.login(
        dados.usuarioValido.email,
        dados.usuarioValido.senha
      );

      cy.contains('Visão geral').should('be.visible');
    });
  });
  it('Não deve realizar login com senha inválida', () => {
    cy.fixture('usuarios').then((dados) => {
      LoginPage.login(
        dados.usuarioInvalido.email,
        dados.usuarioInvalido.senha
      );

      cy.contains('E-mail ou senha inválidos').should('be.visible');
    });
  });
});
