describe("Task 1 - API Testing", () => {
  it("TC01 - GET all books", () => {
    cy.request("/api/books").then((res) => {
      expect(res.status).to.eq(200);
      expect(res.headers["content-type"]).to.include("application/json");
      expect(res.body).to.be.an("array").and.not.be.empty;
      expect(res.duration).to.be.lessThan(1000);
    });
  });

  it("TC02 - GET a book with a valid ID", () => {
    cy.request("/api/books/1").then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body).to.deep.eq({
        id: 1,
        title: "Clean Code",
        author: "Robert Martin",
      });
    });
  });

  it("TC03 - POST a new book", () => {
    const book = { title: "Design Patterns", author: "Erich Gamma" };
    cy.request("POST", "/api/books", book).then((res) => {
      expect(res.status).to.eq(201);
      expect(res.body).to.include(book);
      expect(res.body.id).to.be.a("number");
    });
  });

  it("TC04 - PUT an existing book", () => {
    const book = { title: "Refactoring 2nd Edition", author: "Martin Fowler" };
    cy.request("PUT", "/api/books/2", book).then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body).to.include(book);
    });
  });

  it("TC05 - DELETE a book", () => {
    cy.request("POST", "/api/books", {
      title: "Old Book",
      author: "Someone",
    }).then((created) => {
      const url = `/api/books/${created.body.id}`;
      cy.request("DELETE", url).its("status").should("eq", 200);
      cy.request({ url, failOnStatusCode: false })
        .its("status")
        .should("eq", 404);
    });
  });

  it("TC06 - GET a book with an invalid ID", () => {
    cy.request({ url: "/api/books/999", failOnStatusCode: false }).then(
      (res) => {
        expect(res.status).to.eq(404);
        expect(res.body.error).to.eq("Book not found");
      },
    );
  });

  it("TC07 - POST a book with missing data", () => {
    cy.request({
      method: "POST",
      url: "/api/books",
      body: {},
      failOnStatusCode: false,
    }).then((res) => {
      expect(res.status).to.eq(400);
      expect(res.body.error).to.eq("Title and author are required");
    });
  });
});
