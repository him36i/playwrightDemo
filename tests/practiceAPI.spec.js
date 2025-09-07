
const {test, expect}= require("@playwright/test")
const { request } = require("http")

var token;
var asset_id;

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

test('Test APIs', async({request})=>{

    const response = await request.get("https://crowdbotics-slack-dev.crowdbotics.com/api/v1/catalog/asset/",
        {
            headers:{
                  "authorization":"Token "+token, 
                }
        });
        console.log(await response.json())
        expect(response.status()).toBe(200)
})

test('Test Post APIs', async({request})=>{

    const response = await request.post("https://crowdbotics-slack-dev.crowdbotics.com/api/v1/catalog/asset/",
        {
            data: {  
                      "url": "https://crowdbotics-slack-dev.crowdbotics.com/dashboard/",
                      "asset_type": "preview"
            },
            headers: {
                         "authorization":"Token "+token,
            }
        })

        console.log(await response.json())
        expect(response.status()).toBe(201)

         var asset = await response.json()
         asset_id = asset.id
})

test('Test Get by ID', async({request})=>{

    const response = await request.get("https://crowdbotics-slack-dev.crowdbotics.com/api/v1/catalog/asset/"+asset_id,
        {
            headers:{
                      "authorization": "Token "+token,
            }
        });

        console.log(await response.json())
        expect(response.status()).toBe(200)
        console.log("ID is: " +asset_id)
})

// test('Test Put API', async ({request})=>{

//     const response = await request.put("https://crowdbotics-slack-dev.crowdbotics.com/api/v1/catalog/asset/"+asset_id,
//         {
//             data: {
//                       "url": "https://crowdbotics-slack-dev.crowdbotics.com/api-docs/",
//                       "asset_type": "preview"
//             },
//             headers: {
//                           "authorization": "Token " + token,
//                            "Content-Type": "application/json",
//                             "accept": "application/json"
                        
//             }
//         });
//           const resText = await response.text();
//          console.log("Raw Response:", resText);

//             try {
//              const json = JSON.parse(resText);
//               console.log("Parsed JSON:", json);
//            } catch (e) {
//            console.error("❌ Not valid JSON response.");
//             }

//               console.log("Status:", response.status());
//                  expect(response.status()).toBe(200);
// })
test('Test Put API', async ({ request }) => {
  const url = "https://crowdbotics-slack-dev.crowdbotics.com/api/v1/catalog/asset/1771/";

  const response = await request.put(url, {
    data: {
      url: "https://crowdbotics-slack-dev.crowdbotics.com/api/v1/catalog/asset/",
      asset_type: "preview"
    },
    headers: {
      "authorization": "Token " + token,
      "Content-Type": "application/json",
      "accept": "application/json"
      // "X-CSRFTOKEN": "..." // only if you're using session-based login
    }
  });

  const resText = await response.text();
  console.log("Raw Response:", resText);

  try {
    const json = JSON.parse(resText);
    console.log("Parsed JSON:", json);
  } catch (e) {
    console.error("❌ Not valid JSON response.");
  }

  console.log("Status:", response.status());
  expect(response.status()).toBe(200);
});

test('Delete API',async ({request})=>{

    const response= await request.delete("https://crowdbotics-slack-dev.crowdbotics.com/api/v1/catalog/asset/"+asset_id,
        {
            headers:{
                      "authorization": "Token "+token,
            }
        }
    )

    expect(response.status()).toBe(204)
})