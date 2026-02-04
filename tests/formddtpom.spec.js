const { test, expect } = require('@playwright/test');
const { FormPage } = require ('../tests/Formpage')
const formddt = require('../tests/formdata.json');

test.describe("DDT POM Test", () => {

  for (const data of formddt) {

    test(`Form fill using POM: ${data.name}`, async ({ page }) => {

      const formpageddt = new FormPage(page);

      await formpageddt.openPage();

      await formpageddt.fillDetails(
        data.name, 
        data.email,
        data.currentAddress,
        data.permanentAddress
      );

      await formpageddt.clickSubmit();

      
    });

  }

});
