// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

Cypress.Commands.add('Login', (email,password) => {

    cy.visit('https://www.edu.goit.global/account/login?redirect=/homepage')
    cy.get('[name="email"]').type(email)
    cy.get('[name="password"]').type(password)
    cy.get('.eckniwg2').click()

})

Cypress.Commands.add('Logout2', function(){

    cy.get('#open-navigation-menu-mobile').click()
    cy.get(':nth-child(9) > .next-1f1d9nl').click()

})

Cypress.Commands.add('Logout1', function(){

    cy.get('#open-navigation-menu-mobile').click()
    cy.get(':nth-child(13) > .next-1f1d9nl').click()

})