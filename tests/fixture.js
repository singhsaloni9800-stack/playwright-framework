 const base = require('@playwright/test')

 exports.test = base.test.extend({

    loggedPage: async({page}, use)  => {
        await page.goto("https://the-internet.herokuapp.com/login")

        await page.locator("//input[@id='username']").fill("tomsmith")
        await page.locator("//input[@id='password']").fill("SuperSecretPassword!")
        await page.getByRole('button',{name:"Login"}).click()

        await use(page)

        await page.close();



    }






 })

 exports.expect = base.expect;