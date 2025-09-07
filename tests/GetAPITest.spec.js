
const {test, expect}= require ('@playwright/test');
const { json } = require('stream/consumers');

var userid
test("GET APi test Case", async({request}) =>{

   const response = await request.get('http://52.146.17.228:8000/api/vector-store/status') // add url and get the response from the request
   console.log(await response.json()) //response should be in json 
   expect(response.status()).toBe(200) //response status
});

test("POST API test case", async({request})=>{

   const response = await request.post("http://52.146.17.228:8000/api/vector-store/ingest",
      { 
        data :{
                "source_type": "git_clone",
                "source": "https://github.com/TiwariMithilesh/knobitestpublic.git",
                 "force": false,
                "num_summaries": 1,
                "summary_types": [
                 "self"
                               ],
                "num_questions": 2,
                "project_id": 0,
               "run_in_background": true,
                "benchmark": false
            },
        headers : {"Accept": "application/json"}    
       });

       console.log(await response.json())
       expect(response.status()).toBe(200)

       var res = await response.json()
       userid = res.id

       
})