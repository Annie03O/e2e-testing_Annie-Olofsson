/// <reference types="cypress" />

describe("Testing api", () => {
  beforeEach(() => {
    cy.intercept('GET', '**/omdbapi.com/*', {
      fixture: 'mockData.json'
    }).as('movieRequest')
    
    cy.visit("http://localhost:5173/")
  })

  it('should fetch data from api', () => {
    cy.get('input').type('batman')
    cy.get('button').click()
    
    cy.wait('@movieRequest')
    
    cy.get('#movie-container').should('exist')
    cy.contains('Batman').should('be.visible')
  })

  it('should show error if search fails', () => {
    cy.intercept('GET', '**/omdbapi.com/*', {
      statusCode: 500,
      body: {
        Error: "Failed to fetch",
      }
    }).as("failedRequest");

    cy.get('input').type('batman');;
    cy.get('button').click();

    cy.get("button").should("be.enabled");
  })

  it('should show all movies from mock', () => {
    cy.get('input').type('batman')
    cy.get('button').click()

    cy.wait('@movieRequest')

    cy.contains('Batman').should('be.visible')
    cy.contains('Batman Returns').should('be.visible')
    cy.contains('Batman Forever').should('be.visible')
    cy.contains('Batman & Robin').should('be.visible')

    cy.get('#movie-container').children().should('have.length', 4)
  })
})