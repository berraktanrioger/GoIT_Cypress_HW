describe('HW_2', function(){

    it('TC_01_Login1', function(){


        
        cy.Login("user888@gmail.com","1234567890")
        cy.wait(8000)
        cy.screenshot()
        cy.get('.next-1d3bbye').should('be.visible')


        cy.Logout1()
        cy.wait(8000)
        cy.screenshot()
        cy.get('.next-1pgv7dg').should('be.visible')
    })

     it('TC_02_Login2', function(){


        
        cy.Login("testowyqa@qa.team","QA!automation-1")
        cy.wait(8000)
        cy.screenshot()
        cy.get('.next-1d3bbye').should('be.visible')


        cy.Logout2()
        cy.wait(8000)
        cy.screenshot()
        cy.get('.next-1pgv7dg').should('be.visible')
    })

})