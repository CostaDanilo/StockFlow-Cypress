# StockFlow - Automação de Testes com Cypress

Projeto desenvolvido como desafio final da Capacitação Interna de Automação de Testes com Cypress e JavaScript.

## Objetivo

Automatizar os principais fluxos funcionais do sistema StockFlow, aplicando boas práticas de automação de testes E2E.

## Tecnologias utilizadas

- Cypress
- JavaScript
- Node.js
- Page Object
- Fixtures

## Estrutura dos testes

O projeto possui 3 suítes de testes automatizados:

### Login
- Login com credenciais válidas
- Tentativa de login com senha inválida

### Produto
- Cadastro de produto com sucesso
- Validação de cadastro com SKU duplicado

### Estoque
- Pesquisa de produto existente
- Pesquisa de produto inexistente

Total: 6 casos de testes automatizados.

## Estrutura do projeto

- `cypress/e2e` - suítes de testes
- `cypress/pages` - Page Objects
- `cypress/fixtures` - massas de dados utilizadas nos testes
- `cypress/support` - configurações e comandos de suporte
- `app` - aplicação StockFlow utilizada nos testes

## Pré-requisitos

Antes de executar o projeto, é necessário possuir:

- Node.js
- npm

## Instalação

Após clonar o repositório, execute:

npm install

## Executando a aplicação StockFlow

Na raiz do projeto, execute:

npx http-server app -p 3000

A aplicação ficará disponível em:

http://127.0.0.1:3000

## Executando os testes

Para abrir a interface do Cypress:

npx cypress open

Para executar todos os testes pelo terminal:

npx cypress run

## BaseURL

O projeto utiliza o BaseURL:

http://127.0.0.1:3000

configurado no arquivo `cypress.config.js`.

## Resultado

Foram implementados 6 testes automatizados distribuídos em 3 suítes.

Resultado da execução final:

- 6 testes executados
- 6 testes aprovados
- 0 falhas