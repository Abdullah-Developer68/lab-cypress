Cypress.Commands.add('fillForm', (data) => {
  Object.entries(data).forEach(([id, value]) => {
    cy.get(`#${id}`).clear().type(value);
  });
});

Cypress.Commands.add('login', (username, password) => {
  cy.fillForm({ username, password });
  cy.get('#login-btn').click();
});

Cypress.Commands.add('logout', () => {
  cy.get('#logout-btn').click();
});

Cypress.Commands.add('searchItem', (title) => {
  cy.fillForm({ search: title });
  cy.get('#search-btn').click();
});

Cypress.Commands.add('addToCart', (title) => {
  cy.contains('#books li', title).find('button').click();
});

Cypress.Commands.add('verifyMessage', (text) => {
  cy.get('#message').should('have.text', text);
});
