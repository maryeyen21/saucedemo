describe("SauceDemo Full Flow Test", () => {
  it("Login → Add to Cart → Checkout", () => {
    // 1. LOGIN
    cy.visit("https://www.saucedemo.com/");

    cy.get("#user-name").type("standard_user");
    cy.get("#password").type("secret_sauce");
    cy.get("#login-button").click();

    cy.url().should("include", "/inventory.html");

    // 2. ADD PRODUCT TO CART
    cy.get(".inventory_item button").first().click();

    cy.get(".shopping_cart_badge").should("contain", "1");

    // 3. GO TO CART & CHECKOUT
    cy.get(".shopping_cart_link").click();
    cy.get("#checkout").click();

    // 4. INPUT CUSTOMER DATA
    cy.get("#first-name").type("yeyen");
    cy.get("#last-name").type("sirait");
    cy.get("#postal-code").type("12345");

    cy.get("#continue").click();

    // 5. FINISH CHECKOUT
    cy.get("#finish").click();

    // 6. VALIDASI ORDER BERHASIL
    cy.contains("Thank you for your order").should("be.visible");
  });
});
