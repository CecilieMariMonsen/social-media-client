describe("Login function works", () => {
  it("allows user to log in with valid data", () => {
    cy.visit("/");

    // Noroff Social API
    cy.intercept(
      "POST",
      "https://nf-api.onrender.com/api/v1/social/auth/login",
      {
        statusCode: 200,
        body: {
          data: {
            accessToken: "ok-token-12345",
            name: "Cecilie",
            email: "test@stud.noroff.no",
          },
        },
      },
    ).as("login");

    cy.get("body").type("{esc}");
    cy.wait(500);

    cy.get('header [data-auth="login"]').click({ force: true });
    cy.wait(1000);

    cy.get("#loginEmail").type("test@stud.noroff.no", { force: true });
    cy.get("#loginPassword").type("UzI1NiIsInR5cCI", { force: true });
    cy.get('#loginModal button[type="submit"]').click({ force: true });

    cy.wait("@login").then((interception) => {
      expect(interception.response.statusCode).to.equal(200);
    });

    cy.wait(1000);

    cy.window().then((win) => {
      const token =
        win.localStorage.getItem("token") ||
        win.localStorage.getItem("accessToken");
      expect(token).to.exist;
      expect(token).to.not.be.null;
    });
  });
});
