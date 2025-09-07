
const {test, expect} = require('@playwright/test');
const { request } = require('http');
const { json } = require('stream/consumers');

var token;
var catlogids;
var resourceids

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

test("Get API Request", async({request})=>{

    const response = await request.get("https://crowdbotics-slack-dev.crowdbotics.com/api/v1/attachments/",{
     
        headers: {
             "authorization":"Token "+token,
        }
    });
    console.log(await response.json())
    expect(response.status()).toBe(200)

   
});

test("Get catalog", async({request})=>{
  
    const response = await request.get("https://crowdbotics-slack-dev.crowdbotics.com/api/v1/catalog/archetype/",{

        headers:{
            "authorization": "Token " +token,
        }
    });

    console.log(response.json())
    expect(response.status()).toBe(200)

})

test("post catlog", async({request})=>{

    const response = await request.post("https://crowdbotics-slack-dev.crowdbotics.com/api/v1/catalog/archetype/",
        {
            data: {
                    
                             "slug": "finaltsshelohhshddesdddsussstsss",
                             "title": "checksnssssdewswdsessssssedssdysussysss",
                             "description": "syssstyem",
                             "base_archetype": 17,
                             "sharing": "global",
                            "features": [
                                             30
                                        ],
                             "sectors": [
    
                                        ],
                             "categories": [
                                       15
                                             ],
                            "modules": [
                                        644
                                         ],
                             "keywords": [
                             "addednew"
                                         ],
                             "assets": [
                                        248
                                         ]
                    
            },
            headers : {
                 "authorization": "Token " +token,
            }
        });

        console.log(await response.json())
        expect(response.status()).toBe(201)

        var catalog_id = await response.json()
        catlogids = catalog_id.id
})

test('put catalog API', async ({request})=>{

    const response = await request.put("https://crowdbotics-slack-dev.crowdbotics.com/api/v1/catalog/archetype/"+catlogids,
        {
            data: {
                          "slug": "addedtessssssstdastfass",
                             "title": "checknsssesfwsssusersss",
                             "description": "ssystem",
                             "base_archetype": 17,
                             "sharing": "global",
                            "features": [
                                             30
                                        ],
                             "sectors": [
    
                                        ],
                             "categories": [
                                       15
                                             ],
                            "modules": [
                                        644
                                         ],
                             "keywords": [
                             "addednew"
                                         ],
                             "assets": [
                                        248
                                         ]
                    

            },
            headers: {
                "authorization": "Token " + token,
            }
        });

        console.log(await response.json())
        expect(response.status()).toBe(200)
})


test('Catalog module Get', async({request})=>{

    const response = await request.get("https://crowdbotics-slack-dev.crowdbotics.com/api/v1/catalog/module/",
        {
            headers:{
                        "authorization": "Token " +token,
            }
        });

       console.log(await response.json())
       expect(response.status()).toBe(200)
})

test('Post  Resource', async({request})=>{

    const response = await request.post("https://crowdbotics-slack-dev.crowdbotics.com/api/v1/catalog/resource/",
    {
        data: {
                
                 "title": "okaydatsa",
                  "description": "newchecksuser",
                  "rate": "0.0000"
        },
        headers: {
                    "authorization": "Token " +token,
                 }
    });

    console.log(await response.json())
    expect(response.status()).toBe(201)

    var resource_id = await response.json()
    resourceids = resource_id.id

})

test('Get by id resource', async ({request})=>{
    const response = await request.get("https://crowdbotics-slack-dev.crowdbotics.com/api/v1/catalog/resource/"+resourceids,
        {
            headers:{
                  "authorization": "Token " +token,
            }
        })

        console.log(await response.json())
        expect(response.status()).toBe(200)
})

test('Put Source API', async({request})=>{

    const response = await request.put("https://crowdbotics-slack-dev.crowdbotics.com/api/v1/catalog/resource/"+resourceids,
        {
            data: {
                   
                        "title": "checkedoakay",
                       "description": "newfinal",
                       "rate": "0.0000"
            },
            headers: {
                "authorization": "Token " +token,
            }
        });
          
         const resText = await response.text()
         console.log("restext", resText)
         try {
            const json = JSON.parse(resText)
            console.log("Persed Json", json)
         } catch (error) {
            console.error("❌ Not valid JSON response.");
         }
         console.log(response.status())
         expect(response.status()).toBe(200)
        // console.log(await response.json())
        // expect(response.status()).toBe(200)
})

test('delete resource', async ({request})=>{

    const response = await request.delete("https://crowdbotics-slack-dev.crowdbotics.com/api/v1/catalog/resource/"+resourceids,
        {
            headers: {
                       "authorization": "Token " +token,
            }
        });

        // console.log(await response.json())
        expect(response.status()).toBe(204)
});