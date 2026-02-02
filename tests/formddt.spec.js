 const{test, expect} =require ('@playwright/test')

 const formdata = require ('../tests/formddt.json')

 test.describe("Form ddt", ()  => {

    for(const data of formdata) {
        test(`Form fill: ${data.name}`, async ({page})  => {

            await page.goto("https://demoqa.com/text-box")
            await page.locator("//input[@id='userName']").fill(data.name)
            await page.locator("//input[@id='userEmail']").fill(data.email)
            await page.locator("//textarea[@id='currentAddress']").fill(data.currentAddress)
            await page.locator("//textarea[@id='permanentAddress']").fill(data.permanentAddress)
            await page.getByRole('button',{name: "Submit"}).click
        })
    }
 }



)