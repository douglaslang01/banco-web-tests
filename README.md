# Projeto de Testes Automatizados - banco-web-tests

Este repositório contém testes automatizados desenvolvidos com Cypress em JavaScript, como parte das atividades práticas da Mentoria 2.0. O objetivo é exercitar automação de testes end-to-end, organização de código com custom commands e geração de relatórios de execução.

## Componentes do Projeto

- **Cypress**: Framework de automação utilizado para escrever e executar os testes.
- **Custom Commands**: Comandos personalizados para facilitar a escrita dos testes, localizados em [`cypress/support/commands/`](cypress/support/commands).
- **Relatórios**: Geração automática de relatórios em HTML via [`cypress-mochawesome-reporter`](https://github.com/cypress-io/cypress-mochawesome-reporter).
- **Fixtures**: Dados mockados para testes, em [`cypress/fixtures/`](cypress/fixtures).
- **Testes E2E**: Casos de teste para login e transferência, em [`cypress/e2e/login.cy.js`](cypress/e2e/login.cy.js) e [`cypress/e2e/transferencia.cy.js`](cypress/e2e/transferencia.cy.js).

## Pré-requisitos

- Node.js instalado
- Clonar e executar a [API](https://github.com/douglaslang01/banco-api) e a [aplicação web](https://github.com/douglaslang01/banco-web) localmente

## Instalação

```sh
git clone https://github.com/douglaslang01/banco-web-tests.git
cd banco-web-tests
npm install
```

## Execução dos Testes

- Para rodar os testes em modo headless:
  ```sh
  npm test
  ```
- Para abrir o Cypress em modo interativo:
  ```sh
  npm run cy:open
  ```
- Os relatórios em HTML serão gerados em [`cypress/reports/html/index.html`](cypress/reports/html/index.html).

## Estrutura dos Testes

- **Login:** Testa autenticação com credenciais válidas e inválidas ([`cypress/e2e/login.cy.js`](cypress/e2e/login.cy.js)).
- **Transferências:** Testa transferências entre contas, incluindo cenários de valor válido e valor acima do limite sem autenticação ([`cypress/e2e/transferencia.cy.js`](cypress/e2e/transferencia.cy.js)).

## Custom Commands

Os comandos personalizados facilitam ações recorrentes nos testes:

- [`verificarMensagemNoToast`](cypress/support/commands/common.js): Valida mensagens exibidas em toast.
- [`selecionarOpcaoNaComboBox`](cypress/support/commands/common.js): Seleciona opções em comboboxes.
- [`fazerLoginComCredenciaisValidas`](cypress/support/commands/login.js): Realiza login com dados válidos do fixture.
- [`fazerLoginComCredenciaisInValidas`](cypress/support/commands/login.js): Realiza login com dados inválidos do fixture.
- [`realizarTransferencia`](cypress/support/commands/transferencias.js): Executa o fluxo de transferência entre contas.

## Referências

- [Cypress Documentation](https://docs.cypress.io/)
- [cypress-mochawesome-reporter](https://github.com/cypress-io/cypress-mochawesome-reporter)