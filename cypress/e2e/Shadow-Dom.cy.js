describe('Demonstrating shadow dom', () => {
  it('Shadow Dom', () => {
    cy.visit('https://www.lambdatest.com/selenium-playground/shadow-dom')
    cy.get('shadow-signup-form').shadow().find('input[name="username"]').fill('Segun')
    cy.get('shadow-signup-form').shadow().find('input[name="email"]').fill('segun@yopmail.com')
    cy.get('shadow-signup-form').shadow().find('input[name="password"]').fill('Lagos@123')
    cy.get('shadow-signup-form').shadow().find('input[name="confirm_password"]').fill('Lagos@123')
  })



  it('Shadow Dom', () => {
    cy.visit('https://www.lambdatest.com/selenium-playground/shadow-dom')
    cy.get('#shadow_host').shadow().find('input[placeholder="Name"]').fill('Ahmed')
    cy.get('#shadow_host').shadow().find('input[placeholder="Email"]').fill('ahmed@gmail.com')
  })
})