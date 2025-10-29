describe('Demonstrating file download', () => {
  it('Downloading PDF', () => {
    cy.visit('/')
    cy.get('[href="/download"]').should('be.visible').click()
    cy.get('[href="download/test.txt"]').click()
    cy.get('[href="download/sample.pdf"]').should('be.visible').click()
  })
})