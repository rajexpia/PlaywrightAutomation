import{Page,Locator}from '@playwright/test'
 export class HomePage
 {
           private   page:Page
            private  registerLink:Locator
            private  logintest:Locator

            constructor(page:Page)
            {
                  this.page=page
                  this.registerLink=page.locator("//a[normalize-space()='Register']")
                  this.logintest=page.locator("//a[normalize-space()='Register']")
            }

          async goTo():Promise<void>
          {
            await this.page.goto('https://parabank.parasoft.com/parabank/index.htm')
          }

         async clickOnRegisterLink()
         {
             await this.registerLink.click()
         }
          async clickfortest()
         {
             await this.logintest.click()
         }
 }