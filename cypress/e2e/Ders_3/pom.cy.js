import Login from "../../Pages/Login";
import HomePage from "../../Pages/HomePage";
describe('Page Object Model', () => {

    it('Tc01_login1', () => {
        cy.fixture('Login.json').then((data) => {
        
        Login.navigateUrl(data.url);
        Login.typeEmail(data.username1);
        Login.typePassword(data.password1);
        Login.clickLoginButton();

        HomePage.openMenu();
        HomePage.clickLogoutButton1();
        
        })
        
    })

     it('Tc02_login2', () => {
        cy.fixture('Login.json').then((data) => {
        
        Login.navigateUrl(data.url);
        Login.typeEmail(data.username2);
        Login.typePassword(data.password2);
        Login.clickLoginButton();

        HomePage.openMenu();
        HomePage.clickLogoutButton2();
        
        })
        
    })

})