describe("Logout function works", () => {
  it("allows user to log out and removes token", () => {
    cy.visit("/");
    cy.window().then((win) => win.localStorage.setItem("token", "ok-token"));
    cy.reload();

    cy.contains(/log out|logout/i).click({ force: true });

    cy.window().then((win) => {
      const token =
        win.localStorage.getItem("token") ||
        win.localStorage.getItem("accessToken");
      expect(token).to.be.null;
    });

    cy.contains(/log in|login/i).should("exist");
  });
});
