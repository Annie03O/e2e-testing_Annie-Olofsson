// Testar det riktiga api:et
describe("Testing that the real api is live", () => {
    it("Getting actual data from api", () => {
        cy.intercept("GET", "http://omdbapi.com/").as("omdb");
        cy.visit("http://localhost:5173/");
        cy.get("#searchText").type("Superman");
        cy.get("#search").click();
        cy.get("#movie-container .movie").its("length").should("be.greaterThan", 0)
    })
})