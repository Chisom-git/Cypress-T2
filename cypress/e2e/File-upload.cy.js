describe('Demonstrating file upload', () => {
  it('Uploading Using Cypress Default Config', () => {
    cy.visit('/')
    cy.get('[href="/upload"]').should('be.visible').click()
    cy.get('input#file-upload').selectFile('TSunset.jpg')
    cy.get('.button').click()
    cy.get('h3').should('be.visible').and('have.text','File Uploaded!')
  })



   it('Uploading Using a Plugin', () => {
    cy.visit('/')
    cy.get('[href="/upload"]').should('be.visible').click()
    cy.get('input#file-upload').selectFile('TSunset.jpg')
    cy.get('.button').click()
    cy.get('h3').should('be.visible').and('have.text','File Uploaded!')
  })
})