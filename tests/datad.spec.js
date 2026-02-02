 const{test, expect} =require ('@playwright/test');

 const requireData = require ('../tests/data.json');

 test.describe('conditional testing', () => {

    for(const data of requireData) {

        test(`Login conditional statement: ${data.username}`, async ({page}) => {
            await page.goto("https://the-internet.herokuapp.com/login");
            await page.locator("//input[@id='username']").fill(data.username);
            await page.locator("//input[@id='password']").fill(data.password);
            await page.getByRole('button', {name: "Login"}).click();

            const message = page.locator('#flash');

            if(data.type==='valid'){

                await expect(page).toHaveURL(/secure/);
                await expect(message).toContainText('You logged into a secure area!');
            }
            else {
                await expect(message).toContainText('Your username is invalid!');
            }
        }

        )
    }
 }
)