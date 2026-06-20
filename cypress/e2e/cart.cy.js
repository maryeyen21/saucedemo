describe("Cart Feature", () => {
  it("Add product to cart", () => {
    cy.login();

    cy.get(".inventory_item button").first().click();

    cy.get(".shopping_cart_badge").should("contain", "1");
  });
});
