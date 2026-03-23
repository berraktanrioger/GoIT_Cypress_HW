class HomePage {

    menu= '#open-navigation-menu-mobile';
    LogoutButton1= ':nth-child(13) > .next-1f1d9nl';
    LogoutButton2= ':nth-child(9) > .next-1f1d9nl';


    openMenu(){

        cy.get(this.menu).click()

    }
    
    clickLogoutButton1(){

        cy.get(this.LogoutButton1).click()


    }

    clickLogoutButton2(){

        cy.get(this.LogoutButton2).click()


    }

}
export default new HomePage();
