 const{test, expect} =require('../tests/fixture');

 test("Testing fixture login scenarios", async({loggedPage}) => {

    await expect(loggedPage.locator('#flash')).toContainText("You logged into a secure area!")

 }




) 
