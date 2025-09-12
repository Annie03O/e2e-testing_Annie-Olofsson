/// <reference types="cypress" />
// Testar sökformuläret
describe("Testing Searchform", () => {
  beforeEach(() => {
    cy.visit('http://localhost:5173/')
    cy.intercept('GET', '**/omdbapi.com/*', {
      fixture: 'mockData.json'
    }).as('movieRequest')
    
  })
  // Testar att formuläret finns
  it("should have form", () => {

    cy.get("form").should("exist");

  })

  // Eftersom id:et på form är "searchForm" i koden kommer ett fel genereras.
  it("should have an id on form", () => {

    cy.get("form").should("have.id", "searchForm");

  })
  // Testar att man kan klicka på formuläret
  it("should have an eventlistener", () => {

    cy.get("form").click();

  })

});