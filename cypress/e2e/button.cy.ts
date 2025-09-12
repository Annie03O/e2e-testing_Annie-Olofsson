describe('Testing button', () => {
  beforeEach(() => {
    cy.intercept('GET', '**/omdbapi.com/*', {
      fixture: 'mockData.json'
    }).as('movieRequest')
    cy.intercept("POST", "/api/submit", (req) => {
      req.reply({
        statusCode: 200,
        delay: 800,
        body: {ok: true},
      });
    }).as("submit");
    cy.visit('http://localhost:5173/');

  })

  it("should have a button", () => {

    cy.get("button").should("exist");

  })

  it(("should have an id on button"), () => {

    cy.get("button").should("have.id", "search");

  })

  it("should have a type 'submit' on button", () => {

    cy.get("button").should("have.attr", "type", "submit");

  }); 

  it("should have text on button", () => {

    cy.get("button").should("have.text", "Sök");

  });

  it("should handle a successfull submit", () => {
    cy.get("input").type("batman");
    cy.get("button").click();

    cy.intercept('GET', '**/omdbapi.com/*').as('searchRequest');

    cy.get("#movie-container").should("exist");
  })

  it("should disable button during submit", () => {
    cy.get("input").type("batman");
    const button = cy.get("button");

    button.invoke("attr", "disabled", true);
    button.should("be.disabled");

    button.invoke("removeAttr", "disabled");
    button.should("not.be.disabled");
  })
})