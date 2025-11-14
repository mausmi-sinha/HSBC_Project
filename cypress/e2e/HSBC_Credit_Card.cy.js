describe("HSBC India Credit Card Navigation", () => {

  it("Validates Credit Card product flow", () => {

    // 1. Open the HSBC website
    cy.visit("https://www.hsbc.co.in/");

    // 2. Click on Banking menu navigation
    cy.contains("Banking").click({ force: true });

    // 3. Click on Credit Cards link
    cy.contains("Credit Cards").click({ force: true });

    // 4. Validate Credit Card as a header text
    cy.get("h1, h2")
      .contains("Credit Cards")
      .should("be.visible");

    // 5. Validate the card 'HSBC Taj Credit Card' is displayed
    cy.contains("HSBC Taj Credit Card")
      .scrollIntoView()
      .should("be.visible");

    // 6. Click on HSBC Taj Credit Card link
    cy.contains("HSBC Taj Credit Card").click({ force: true });

    // 7. Validate the URL contains the Taj card URL
    cy.url().should("include", "/credit-cards/products/taj/");

    // 8. Validate the header is 'HSBC Taj Credit Card'
    cy.get("h1, h2")
      .contains("HSBC Taj Credit Card")
      .should("be.visible");

    // 9. Click on HSBC Logo
    cy.get('a[title="HSBC"]').click({ force: true });

    // 10. Validate the home page title
    cy.title().should("include", "HSBC India");

  });

});
