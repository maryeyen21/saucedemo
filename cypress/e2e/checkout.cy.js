describe("Checkout Feature", () => {
  it("User can complete checkout process", () => {
    cy.login();

    // Add product
    cy.get(".inventory_item button").first().click();

    // Go to cart
    cy.get(".shopping_cart_link").click();
    cy.get("#checkout").click();

    // Fill customer data
    cy.get("#first-name").type("yeyen");
    cy.get("#last-name").type("sirait");
    cy.get("#postal-code").type("12345");

    cy.get("#continue").click();

    // Finish order
    cy.get("#finish").click();

    cy.contains("Thank you for your order").should("be.visible");
  });
});
