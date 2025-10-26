exports.LoginPage=class LoginPage{

constructor(page){

this.page = page;
this.loginLink = "//a[@id='login2']";
this.userNameEditbox = "#loginusername";
this.passwordEditbox = "#loginpassword";
this.loginBtn = "button[onclick='logIn()']";

}
  async goToLoginpage() {
    await this.page.goto('https://demoblaze.com/index.html');
  }

async login(userName,password){
    await this.page.click(this.loginLink)
    await this.page.fill(this.userNameEditbox,userName)
    await this.page.fill(this.passwordEditbox,password)
    await this.page.click(this.loginBtn)
}

}