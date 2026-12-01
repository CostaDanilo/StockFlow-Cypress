class LoginPage {

  visit() {
    cy.visit('/');
  }

  preencherEmail(email) {
    cy.get('[data-cy="login-email"]').clear().type(email);
  }

  preencherSenha(senha) {
    cy.get('[data-cy="login-password"]').clear().type(senha);
  }

  clicarEntrar() {
    cy.get('[data-cy="login-submit"]').click();
  }

  login(email, senha) {
    this.preencherEmail(email);
    this.preencherSenha(senha);
    this.clicarEntrar();
  }

}

export default new LoginPage();