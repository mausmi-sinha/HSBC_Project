describe("HSBC India Login Page Validation", () => {

  it("Validates Logo, Home Page, Login Popup & Tooltip", () => {

    // 1. Open the website
    cy.visit("https://www.hsbc.bank.in/");

    // 2. Validate HSBC Bank Logo
    cy.get('img[alt="HSBC logo"]').should('be.visible');

    // 3. Validate home page title
    cy.title().should(
      'eq',
      'HSBC India - Credit Cards, NRI Services, Saving and Deposit'
    );

    // 4. Click on Login button
    cy.contains("Log On").click();

    // 5. Validate "Log On" header on login page
    cy.get('h1, h2')
      .contains("Log On")
      .should('be.visible');

    // 6. Check Continue button is available
    cy.get('button')
      .contains("Continue")
      .should('be.visible');

    // 7. Type random email in username field
    cy.get('input[type="text"], input[name="username"]')
      .type("testuser123@gmail.com");

    // 8. Click on remember me checkbox
    cy.get('input[type="checkbox"]').check({ force: true });

    // 9. Validate question mark tooltip exists
    cy.get('button[aria-label="Help"], .tooltip, .hint, [title*="?"]')
      .first()
      .should("exist");

    // 10. Click tooltip button
    cy.get('button[aria-label="Help"], .tooltip, .hint')
      .first()
      .click({ force: true });

    // 11. Validate username header in popup
    cy.get('.modal, .popup, .dialog, [role="dialog"]')
      .contains("Username")
      .should("be.visible");

    // 12. Validate there is a Close button in pop-up
    cy.get('.modal button, .dialog button')
      .contains(/close/i)
      .should("be.visible");

    // 13. Click Close button
    cy.get('.modal button, .dialog button')
      .contains(/close/i)
      .click({ force: true });

  });

});
