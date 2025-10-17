//loginpage.ts
import { Page, expect, Locator } from '@playwright/test'; 
// Import TestConfig if it's defined in another file, adjust the path as needed
 
 import { ENV } from "../utils/env"

export class LoginPage {
     readonly page: Page;
    //Locators
     readonly Login;
     readonly emailinput;
     readonly passwordinput;
     readonly signin;
    
   
    
    //Constructor
    constructor(page: Page) {
        this.page = page;
    
        //Initialize Locators
        this.Login = this.page.locator("//div[@class='self-center']//a//*[name()='svg']");
        this.emailinput = this.page.getByRole('textbox', { name: 'Email' });
        this.passwordinput = this.page.getByRole('textbox', { name: 'Password' });
        this.signin = this.page.getByRole('button', { name: 'SIGN IN' })
       
      
    }

    //Action methods
     /**
   * Navigate to login page
   */
  
  async gotobaseurl(): Promise<void> {
    await this.page.goto(ENV.adminURL, { waitUntil: 'networkidle' });
  }
  

  /**
   * Perform login using given credentials
   */
  async login(emailin: string, password: string): Promise<void> {
    
   

    await this.emailinput.waitFor({ state: 'visible' }); // Wait for input to be visible
    await this.emailinput.fill(emailin);
    await this.passwordinput.fill(password);
    await this.signin.click();
  }

  }

  
   
    

     



    

    


    

    
