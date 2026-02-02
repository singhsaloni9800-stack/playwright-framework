 class RegisterationPage {
    constructor (page) {
        this.page = page

        this.firstName = this.page.locator("//input[@id='firstName']")
        this.lastName = this.page.locator("//input[@id='lastName']")
        this.email = this.page.locator("//input[@id='userEmail']")
        this.submitButton = this.page.getByRole('button',{name: "Submit"})
    }
    
    async open() {
        await this.page.goto("https://demoqa.com/automation-practice-form")
    }

    async enterBasicDetails (first, last, email) {
        await this.firstName.fill(first)
        await this.lastName.fill(last)
        await this.email.fill(email)
    }
    async submitForm () {
        await this.submitButton.click()
    }
 }

 module.exports = RegisterationPage;
