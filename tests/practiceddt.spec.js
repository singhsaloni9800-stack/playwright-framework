 const{test, expect} =require('@playwright/test');

 const practiceData = require('../tests/practiceddt.json');

 test.describe('Login', () => {

    for(const data of practiceData) {

        test(`Login test : ${data.firstName}`, async ({page}) => {

            await page.goto("https://demoqa.com/automation-practice-form");
            await page.locator("//input[@id='firstName']").fill(data.firstName);
            await page.locator("//input[@id='lastName']").fill(data.lastName);
            await page.locator("//input[@id='userEmail']").fill(data.mail);
            await page.locator(`label:has-text("${data.gender}")`).click();


            await page.getByRole('button',{name: "Submit"}).click();

            
        }
            )
    }
 }

 )