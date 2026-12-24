describe('Task 2 - API Mocking', () => {
  it('TC01 - Successful response', () => {
    cy.intercept('GET', '/api/books*', { fixture: 'books.json' }).as('getBooks');
    cy.visit('/');
    cy.wait('@getBooks').its('response.statusCode').should('eq', 200);
    cy.get('#books li').should('have.length', 2);
    cy.contains('Mock Book One').should('be.visible');
  });

  it('TC02 - Empty response', () => {
    cy.intercept('GET', '/api/books*', []).as('getBooks');
    cy.visit('/');
    cy.wait('@getBooks');
    cy.get('#books li').should('not.exist');
    cy.verifyMessage('No records found');
  });

  it('TC03 - Server error', () => {
    cy.intercept('GET', '/api/books*', { statusCode: 500 }).as('getBooks');
    cy.visit('/');
    cy.wait('@getBooks').its('response.statusCode').should('eq', 500);
    cy.verifyMessage('Something went wrong');
  });

  it('TC04 - Unauthorized access', () => {
    cy.intercept('GET', '/api/books*', { statusCode: 401 }).as('getBooks');
    cy.visit('/');
    cy.wait('@getBooks').its('response.statusCode').should('eq', 401);
    cy.verifyMessage('Please log in to view books');
  });

  it('TC05 - Delayed response', () => {
    cy.intercept('GET', '/api/books*', { fixture: 'books.json', delay: 2000 }).as('getBooks');
    cy.visit('/');
    cy.get('#loading').should('be.visible');
    cy.wait('@getBooks');
    cy.get('#loading').should('not.be.visible');
    cy.get('#books li').should('have.length', 2);
  });
});
