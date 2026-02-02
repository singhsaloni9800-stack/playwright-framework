  const{test, expect} =require('@playwright/test')

  test("PUT Api call", async function({request})
  {
    
        const authData = {
    "username" : "admin",
    "password" : "password123"
}
    
   const response = await request.post("https://restful-booker.herokuapp.com/auth", {headers:{"Content-Type":"application/json"},data:authData})

const jsonresponse = await response.json()

const authtoken = jsonresponse.token

console.log("Token is"+authtoken)

const bookingData = {
    "firstname" : "Saloni",
    "lastname" : "Singh",
    "totalprice" : 11,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-02-01",
        "checkout" : "2019-06-01"
    },
    "additionalneeds" : "Breakfast"
}

const bookingresponse = await request.post("https://restful-booker.herokuapp.com/booking",{headers:{"Content-Type":"application/json"},data:bookingData})

const bookrespjson = await bookingresponse.json()

const bookingID = bookrespjson.bookingid
console.log(bookrespjson)
console.log("new booking id is"+bookingID)

const updatedbookingData = {
    "firstname" :"Sal",
    "lastname" : "Singh",
    "totalprice" : 16,
    "depositpaid" : false,
    "bookingdates" : {
        "checkin" : "2018-02-07",
        "checkout" : "2019-08-01"
    },
    "additionalneeds" : "Lunch"
}

const updatedresponse = await request.put("https://restful-booker.herokuapp.com/booking/"+bookingID,
 {headers:{"Content-Type":"application/json", "Accept": "application/json", "Cookie":"token="+authtoken},data:updatedbookingData})

 const updatedresponsejson = await updatedresponse.json()

 const updatedbookingID = updatedresponsejson.bookingid

 console.log(updatedresponsejson)

 console.log("updated boking id is"+updatedbookingID)
























  }
)