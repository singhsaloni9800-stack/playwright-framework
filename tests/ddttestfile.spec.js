 const{test, expect} =require ('@playwright/test')
 const drivendata = require ('../tests/ddtdata.json');

 drivendata.forEach((data) => {

    test(`Login test for web ${data.username}`, async ({page}) => {
        await page.goto("https://www.saucedemo.com/");
        await page.locator("//input[@name='user-name']").fill(data.username);
        await page.locator("//input[@name='password']").fill(data.password);
        await page.getByRole('button',{name: "Login"}).click();
    }


    )
 }



)



//const gggg = require (../tests/testdata.json)

///ggg.forEach((data) => {
    