describe('Task 3 - Custom Commands', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('TC01 - Login with valid credentials', () => {
    cy.login('admin', 'admin123');
    cy.verifyMessage('Login successful');
  });

  it('TC02 - Login with an invalid password', () => {
    cy.login('admin', 'wrong');
    cy.verifyMessage('Invalid username or password');
  });

  it('TC03 - Logout', () => {
    cy.login('admin', 'admin123');
    cy.logout();
    cy.verifyMessage('Logged out');
  });

  it('TC04 - Search for a book', () => {
    cy.searchItem('Clean Code');
    cy.get('#books li').should('have.length', 1).and('contain', 'Clean Code');
  });

  it('TC05 - Search for a missing book', () => {
    cy.searchItem('xyz');
    cy.verifyMessage('No records found');
  });

  it('TC06 - Add a book to the cart', () => {
    cy.addToCart('Clean Code');
    cy.verifyMessage('Clean Code added to cart');
    cy.get('#cart-count').should('have.text', '1');
  });

  it('TC07 - Add a new book using the form', () => {
    cy.fillForm({ title: 'New Book', author: 'New Author' });
    cy.get('#save-btn').click();
    cy.verifyMessage('Book added');
  });
});
