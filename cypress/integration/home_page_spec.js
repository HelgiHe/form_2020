describe("The Home Page", () => {
  it("links to the featured project", () => {
    cy.visit("/")
    cy.findByTestId("hero").click()
    cy.url().should("include", "/projects/")
  })
})
