class Login{

emailField= '[name="email"]';
passwordField= '[name="password"]';
loginButton= '.eckniwg2';


    navigateUrl(url){
        cy.visit(url)
    }

    typeEmail(email){
        cy.get(this.emailField).type(email)
    }

    typePassword(password){
        cy.get(this.passwordField).type(password)
    }

    clickLoginButton(){
        cy.get(this.loginButton).click()
    }


}
export default new Login();
