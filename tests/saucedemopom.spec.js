 const{test, expect} =require ('@playwright/test')

 const SaucePage = require('../tests/sauce-loginpage')

 test("SaucePOM", async ({page}) => {

    const saucePage = new SaucePage (page) 

    await saucePage.openpage();
    await saucePage.enterUsername('standard_user')
    await saucePage.enterPassword('secret_sauce')
    await saucePage.clickLogin()

 }





 )