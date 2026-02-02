 class FormPage {
    constructor (page) {
        this.page = page
        this.fullName = page.locator("//input[@id='userName']")
        this.userEmail = page.locator("//input[@id='userEmail']")
        this.currentAddress = page.locator("//textarea[@id='currentAddress']")
        this.permanentAddress = page.locator("//textarea[@id='permanentAddress']")
        this.submitButton = page.getByRole('button',{name:"Submit"})
    }

    async openPage () {
        await this.page.goto("https://demoqa.com/text-box")
    }
    async fillDetails (name, email, currentAddress, permanentAddress) {
        await this.fullName.fill(name)
        await this.userEmail.fill(email)
        await this.currentAddress.fill(currentAddress)
        await this.permanentAddress.fill(permanentAddress)
    }

    async clickSubmit () {
        await this.submitButton.click()
    }
 }
      module.exports = { FormPage };