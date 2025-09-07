
const {test,request,expect}= require('@playwright/test')

var token;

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

test('API GET', async({request})=>{

   const response = await request.get("https://crowdbotics-slack-dev.crowdbotics.com/api/v2/apps_logs/",{
    headers:{
             'Authorization': "Token "+token,
    }
});
console.log(await response.json())
expect(response.status()).toBe(200)

})

test("Post User",async({request})=>{

    const response = await request.post("https://crowdbotics-slack-dev.crowdbotics.com/api/v2/cb-users/", {
        data:{
                 "username": "testednews",
                 "first_name": "addeded",
                  "last_name": "newes",
                  "email": "usersnew123@gmail.com"
        },
        headers:{
                  'Authorization': "Token "+token,
        }
    })
    console.log(await response.json())
    expect(response.status()).toBe(201)
})