
const{test, expect} =require('@playwright/test')

var token;
var planids = 168;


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

test('API test', async({request})=>{

    const response = await request.get("https://crowdbotics-slack-dev.crowdbotics.com/api/v1/catalog/sector/",{
        headers:{
            "authorization": "Token "+token,
        }
    });
    console.log(await response.json())
    expect(response.status()).toBe(200)
})

test('API Post', async({request})=>{

    const response = await request.post("https://crowdbotics-slack-dev.crowdbotics.com/api/v1/catalog/sector/",{
        data:{
                "title": "addedstest",
        },
        headers:{
                  "authorization": "Token "+token,
        }
    })

    console.log(await response.json())
    expect(response.status()).toBe(201)
})

test('API Get certifications', async({request})=>{

   const response = await request.get("https://crowdbotics-slack-dev.crowdbotics.com/api/v2/certifications/",{
       headers:{
                "authorization": "Token "+token,
       } 
   })

   console.log(await response.json())
   expect(response.status()).toBe(200)
})

test('API certification Post', async({request})=>{

   const response = await request.post("https://crowdbotics-slack-dev.crowdbotics.com/api/v2/certifications/",{
       data: {
                 "title": "testaddednewded"
       },
       headers:{
              "authorization": "Token "+token,
       }
   })
   console.log(await response.json())
   expect(response.status()).toBe(201)
   const data = await response.json()
   expect(data.title).toBe("testaddednewded");
})

test('Test Get Plans', async({request})=>{

  const response = await request.get("https://crowdbotics-slack-dev.crowdbotics.com/api/v2/plans/",{
        headers:{
                 'authorization': "Token "+token,
        }
  });
    console.log(await response.json())
    expect(response.status()).toBe(200)
   
})

test('Get BY ID Plans', async({request})=>{

    const response = await request.get("https://crowdbotics-slack-dev.crowdbotics.com/api/v2/plans/"+planids,{
        headers: {
                  'authorization': "Token "+token,
        }
        
    })

    console.log(await response.json())
    expect(response.status()).toBe(200)
})

test('New get API cases', async({request})=>{

   const response = await request.get("https://crowdbotics-slack-dev.crowdbotics.com/api/v2/models/",{

        headers: {
                  authorization: `Token ${token}`,
    }
    });

    console.log(await response.json())
    expect(response.status()).toBe(200)
})