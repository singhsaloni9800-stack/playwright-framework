//  const{test, expect} =require ('@playwright/test');
//  test("APi get request", async function({request}) {

//     const resp = await request.get("https://jsonplaceholder.typicode.com/users/1");

//     expect(resp.status()).toBe(200);
//     const responseBody = await resp.json();

//     expect(responseBody.id).toBe(1);
    


//  });    




const { test, expect } = require('@playwright/test');

test("Get Request", async ({ request }) => {

    const getResponse = await request.get("https://jsonplaceholder.typicode.com/users/1");

    // ✅ Status code check
    expect(getResponse.status()).toBe(200);

    // ✅ Header check
    expect(getResponse.headers()['content-type']).toContain('application/json');

    // ✅ Convert response to JSON
    const responseBody = await getResponse.json();

    // ✅ Body validations
    expect(responseBody.id).toBe(1);
    expect(responseBody.email).toContain('@');
    expect(responseBody.name).toBeTruthy();

});
