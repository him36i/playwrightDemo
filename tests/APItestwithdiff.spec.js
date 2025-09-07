
const {test, expect} = require("@playwright/test")
const { request } = require("http");


var token;
var roles_id;

test("Login Post API", async({request})=>{

    const response = await request.post("https://crowdbotics-slack-dev.crowdbotics.com/api/v2/login/",
        {    
        data: {
                     "username": "mithilesh",
                     "email": "Mithilesh@crowdbotics.com",
                    "password": "tester1000"  
             },
        headers : {"Accept": "application/json"}    
      });
      console.log(await response.json())
      expect(response.status()).toBe(200)

     var response1= await response.json();
     token = response1.key
    

});


test("get API",async({request})=>{

    const response = await request.get("https://crowdbotics-slack-dev.crowdbotics.com/api/v1/prd_roles/",{
           headers:{
                "authorization":"Token "+token,
           }

    });
    console.log(response.json())
    expect(response.status()).toBe(200)
})

test('Test Request API', async({request})=>{

    const response = await  request.post("https://crowdbotics-slack-dev.crowdbotics.com/api/v1/prd_roles/",{
        data:  {
                  "name": "tessstedddsssedsscs"
                },
        headers:{
                //    "authorization": "Token " +token,
                   "authorization":"Token "+token,
                     "Content-Type": "application/json",
                     "accept": "application/json"
        }
    });

    console.log(await response.status())
    expect(response.status()).toBe(201)

   var roles = await response.json()
    roles_id  =  roles.id
    console.log("Id is " +roles_id)
})

test('Test Put API', async({request})=>{

    const response = await request.put("https://crowdbotics-slack-dev.crowdbotics.com/api/v1/prd_roles/"+roles_id,{
        data:{
               "name": "testeddssccdssds"
        },
          headers:{
                    "authorization": "Token "+token,
          }
    });

    const restext = await response.text()
    console.log(restext)

    const json = JSON.parse(restext)
    console.log(json)
    console.log(response.status())
    expect(response.status()).toBe(200)
})