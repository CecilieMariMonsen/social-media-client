describe("Login fails with invalid data", () => {
  it("displays error message and does not store token", () => {
    cy.visit("/");
    cy.get('header [data-auth="login"]').first().click({ force: true });

    cy.intercept("POST", "**/social/auth/login", {
      statusCode: 401,
      body: { errors: [{ message: "Invalid credentials" }] },
    }).as("login");

    cy.on("window:alert", (text) => {
      const t = text.toLowerCase();
      expect(t).to.match(/username was not found|password is incorrect/);
    });

    cy.get("#loginEmail").type("test@stud.noroff.no", { force: true });
    cy.get("#loginPassword").type("wrongpassword", { force: true });
    cy.get('#loginModal button[type="submit"]').click({ force: true });

    cy.wait("@login").its("response.statusCode").should("eq", 401);

    cy.window().then((win) => {
      const token =
        win.localStorage.getItem("token") ||
        win.localStorage.getItem("accessToken");
      expect(token).to.be.null;
    });

    cy.get("#loginModal").should("exist");
    cy.url().should("match", /\/($|login)/);
    cy.get('header [data-auth="login"]').should("exist");
  });
});
