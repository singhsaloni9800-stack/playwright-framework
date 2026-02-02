//  const{test, expect} =require ('@playwright/test');

// test("Frame testing", async ({page}) => {

//     await page.goto("https://demoqa.com/nestedframes");

//     const parentFrame = page.frameLocator('#frame1');


//     await expect(parentFrame.locator('body')).toHaveText('Parent frame');
// }

// );




// const{test, expect} =require ('@playwright/test')

// test("Nested frame practice",  async ({page}) => {

//     await page.goto("https://demoqa.com/nestedframes");

//     const parentFrame = page.frameLocator('#frame1');

//     await expect(parentFrame.locator('body')).toHaveText("Parent frame");

//     const childFrame = parentFrame.frameLocator('iframe');

//     await expect(childFrame.locator('p')).toHaveText("Child Iframe");
// }



// ).  



const{test, expect} =require ('@playwright/test');

test("Multiple nested frame",  async ({page}) => {

    await page.goto("https://the-internet.herokuapp.com/nested_frames");

    const topFrame = page.frameLocator('[name="frame-top"]');

    const topleftFrame = topFrame.frameLocator('[name="frame-left"]')

    await expect(topleftFrame.locator('body')).toHaveText("LEFT");

    const middleFrame = topFrame.frameLocator('[name="frame-middle"]');

    await expect(middleFrame.locator('body')).toHaveText("MIDDLE");

    const toprightFrame = topFrame.frameLocator('[name="frame-right"]');

    await expect(toprightFrame.locator('body')).toHaveText("RIGHT");

    const bottomFrame = page.frameLocator('[name="frame-bottom"]');

    await expect(bottomFrame.locator('body')).toHaveText("BOTTOM");
}

)