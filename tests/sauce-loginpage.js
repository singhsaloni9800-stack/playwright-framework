 class SaucePage {
    constructor (page) {

        this.page = page
        this.userName = page.locator("//input[@id='user-name']")
        this.passWord = page.locator("//input[@id='password']")
        this.loginBtn = page.getByRole('button', {name: "Login"})

        

    }


    async openpage () {
        await this.page.goto("https://www.saucedemo.com")
    }

    async enterUsername (username) {
        await this.userName.fill(username)
    }

    async enterPassword (password) {
        await this.passWord.fill(password)
    }

    async clickLogin () {
        await this.loginBtn.click()
    }

 }

 module.exports = SaucePage;