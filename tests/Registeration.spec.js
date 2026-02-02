 const{test, expect} =require ('@playwright/test')
 const RegisterationPage = require ('../tests/Registeration.page')

 test("Pom Registeration page", async ({page}) => {
    const registerationPage = new RegisterationPage(page)

    await registerationPage.open();
    await registerationPage.enterBasicDetails('saloni', 'singh', 'salsingh@gmail.com');
    await registerationPage.submitForm();

 }

 )