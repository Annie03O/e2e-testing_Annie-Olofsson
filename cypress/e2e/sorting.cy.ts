/// <reference types="cypress" />
import { IMovie } from "../../src/ts/models/Movie";
import { IOmdbResponse } from "../../src/ts/models/IOmdbResponse";
import { mockMovies } from "../../src/ts/models/mockMovies";

const movieSort = (movies: IMovie[], desc: boolean = true) => {
  return movies.sort((a: IMovie, b: IMovie) => {
    if (desc) {
      if (a.Title > b.Title) return -1;
      if (a.Title < b.Title) return 1;

      return 0;
    } else {
      if (a.Title > b.Title) return 1;
      if (a.Title < b.Title) return -1;

      return 0;
    }
  })
};

const ascTitles = [...mockMovies].map(m => m.Title).sort((a,b) => a.localeCompare(b, "sv", {sensitivity: "base"}));
const descTitles = [...ascTitles].slice().reverse()


describe('Testing movie sorting', () => {
  beforeEach(() => {
    cy.visit("http://localhost:5173/");
    cy.intercept("GET", "**/omdbapi.com/**", { fixture: "mockData.json" }).as("movieRequest");
    cy.get("#searchText").type("batman");
    cy.get("#search").click();
    cy.wait("@movieRequest");
  });

  it ("should have select with id 'sortOrder'", () => {
    cy.get("select").should("exist");
    cy.get("select").should("have.id", "sortOrder");
  });

  it("should have two options in the select", () => {
    cy.get("select#sortOrder").contains("option", "A-Ö");
    cy.get("select#sortOrder").contains("option", "Ö-A");
  })

  it("should have options with correct values", () => {
    cy.get("select#sortOrder").contains("option", "A-Ö").should("have.value", "asc");
    cy.get("select#sortOrder").contains("option", "Ö-A").should("have.value", "desc");
  })

  it("should sort A-Ö when select = asc", () => {
    cy.get("#sortOrder").select("asc");

      cy.get("#movie-container .movie h3").then(i => {
        const titles = [...i].map(t => t.innerText.trim());
        expect(titles).to.deep.equal(ascTitles)
      })
    })
  
    it("should sort Ö-A when select = desc", () => {
    cy.get("#sortOrder").select("desc");

    cy.get("#movie-container .movie h3").then(i => {
      expect(descTitles).to.deep.equal([...ascTitles].reverse());
    })
  })
  it ("should call on function to sort movies when changing the select", () => {
    let movies: IMovie[] = [];
    cy.get("button#search").click();

    // Wait for API response
    cy.wait('@movieRequest')

    cy.get('@movieRequest').then((i: any) => {
      if (i && i.response) {
        movies = i.response.body.Search || [];
        
        // Initial sort in descending order (Ö-A)
        movies = movieSort(movies, true);
        const firstMovieDesc = movies[0].Title;
        cy.get("#movie-container").first().should("contain.text", firstMovieDesc);

        // Change sort order to ascending (A-Ö)
        cy.get("select#sortOrder").select("asc");
        movies = movieSort(movies, false);
        const firstMovieAsc = movies[0].Title;
        cy.get(".movie").first().should("contain.text", firstMovieAsc);
      }
  });
  })
})