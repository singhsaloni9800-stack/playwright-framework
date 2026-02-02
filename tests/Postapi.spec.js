//  const{test, expect } =require ('@playwright/test')

//  test("Post api request", async function ({request}) {
//  const postData = {
//     "username" : "admin",
//     "password" : "password123"

// }

// const response = await request.post("https://restful-booker.herokuapp.com/auth",{headers:{"Content-Type":"application/json"},data:postData })

// console.log(response.status());

// console.log(response.json());

// const responseData = await response.json()


//  }
  

//  ).   


const{test, expect} =require ('@playwright/test')

test("Post api request", async function({request})
{
    const postData =  {
    "firstname" : "Jim",
    "lastname" : "Brown",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"
}

const respData = await request.post("https://restful-booker.herokuapp.com/booking", {headers:{"Content-Type":"application/json"},data:postData})

console.log(respData.status())

const responseData = await respData.json();
console.log(responseData);


}
)