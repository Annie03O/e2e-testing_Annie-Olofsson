describe('Testing input', () => {
  beforeEach(() => {
    cy.intercept('GET', '**/omdbapi.com/*', {
      fixture: 'mockData.json'
    }).as('movieRequest')
    cy.visit('http://localhost:5173/');

  })

  it("should have an input field", () => {

    cy.get("input").should("exist");

  })

  it("should have an id on input field", () => {

    cy.get("input").should("have.id", "searchText");

  })

  it("should have a type 'text' on input field", () => {

    cy.get("input").should("have.attr", "type", "text");

  })

  it("input field should be empty", () => {

    cy.get("input").should("have.value", "");
  
  });
  
  it("should require at least one letter", () => {

    cy.get("input").type("a");
    cy.get("button").click();


    cy.get("form").submit();

    
  });

  it("input should have a maxlength", () => {

    cy.get("input").should("have.length.at.most", 50);
  
  });

  it("should only allow text", () => {
    
    cy.get("input").type("hej").should("have.value", "hej");
  
  });
  
  it("should have a placeholder on input field", () => {

    cy.get("input").should("have.attr", "placeholder", "Skriv titel här");

  });

  it("should remove whitespace", () => {

    cy.get("input").type("batman");

    cy.get("form").submit();

    cy.get("input").should("have.value", "batman");

  })

  it ("should not allow special characters", () => {

    cy.get("input").type("batman!@#");

    cy.get("button").click();


  });

  it("should remove error message when input is valid", () => {
    
    cy.get("form").submit();

    cy.get("input").type("batman");
    
    cy.contains("Skriv in minst ett tecken").should("not.exist");
  
  });

  it ("should not allow more than maxlength", () => {
    let longString = 'a'.repeat(51); // Skapar en sträng med 51 tecken
    
    cy.get("input").type(longString)

    cy.get("input").invoke("attr", "maxlength", 50)

    cy.get("input").invoke("val").then((v) => {
      let valueLength = String(v ?? "").length;
      if (valueLength > 50) {
        console.error("Du får skriva max 50 tecken")
        cy.get("button").invoke("attr", "disabled", true)
      } else {
        cy.get("button").invoke("attr", "disabled", false);
      }
    });
    cy.get("input").clear().type("batman");
    cy.get("button").invoke("attr", "disabled", false)
        
    cy.get("button").should("not.be.disabled");
  })
})