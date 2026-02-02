 const{test, expect} =require ('@playwright/test')
 const dataddt = require ('../tests/febddt.json')

 test.describe("Test data driven testing", () => {

    for(const data of dataddt) {

        test(`Login data for : ${data.username}`, async ({page}) => {

            await page.goto("https://www.saucedemo.com")
            await page.locator("//input[@id='user-name']").fill(data.username)
            await page.locator("//input[@id='password']").fill(data.password)
            await page.getByRole('button',{name: "Login"}).click

            

        }
 )}
 }


)