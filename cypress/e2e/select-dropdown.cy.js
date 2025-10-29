describe('Demonstrating Select-Dropdown', () => {
  it('Select Dropdown by text', () => {
    cy.visit('/')
    cy.get('[href="/dropdown"]').should('be.visible').click()
    cy.get('select#dropdown').select('Option 2')
  })


  it('Select Dropdown by value', () => {
    cy.visit('/')
    cy.get('[href="/dropdown"]').should('be.visible').click()
    cy.get('select#dropdown').select('1')
  })
})