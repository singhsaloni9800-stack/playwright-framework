  const{test, expect} =require ('@playwright/test')
const { request } = require('node:http')

test("Delete api call", async function({request}) {

    const authdata = {
    "username" : "admin",
    "password" : "password123"
}

const resp = await request.post("https://restful-booker.herokuapp.com/auth",{headers:{"Content-Type":"application/json"},data:authdata})

const jsonresp = await resp.json()

const authjson = jsonresp.token

console.log(jsonresp)
console.log(authjson)
console.log(resp)


const bookingdata = {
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



const bookingresp = await request.post("https://restful-booker.herokuapp.com/booking",{headers:{"Content-Type":"application/json"},data:bookingdata})
const bookrespjson = await bookingresp.json()

const bookingId = bookrespjson.bookingid

console.log(bookrespjson)


const deleteresp = await request.delete("https://restful-booker.herokuapp.com/booking/"+bookingId,{headers:{"Content-Type":"application/json","Cookie":"token="+authjson},data:bookingdata})

console.log(deleteresp.status())
console.log(deleteresp.statusText())




console.log("******************")

const deletedresp = await request.get("https://restful-booker.herokuapp.com/booking/"+bookingId)

console.log(deletedresp.status())
console.log(deletedresp.statusText())
}

)