extends default ProductLoginPage ;

class ProductLoginPage{
 
    constructor(page){
       this.page = page{
         
         this.page.loginloc("//input[@name='user-name']")
         this.page.password("//input[@name='password']")
         this.page.loginbtn('#login-button')

       }

       async ()=>{
       await this.page.loginloc().fill("standard_user")
       await this.page.password().fill("secret_sauce")
       await this.page.loginbtn().click()
}


    }

}
