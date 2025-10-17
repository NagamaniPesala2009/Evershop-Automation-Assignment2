import { Page, expect, Locator } from '@playwright/test'; 
// Import TestConfig if it's defined in another file, adjust the path as needed
 
 import { ENV } from "../utils/env"

export class DashboardPage {
     readonly page: Page;
    //Locators
     readonly Products;
     readonly Newproduct;
    
//Constructor
    constructor(page: Page) {
        this.page = page;
    
        //Initialize Locators
        this.Products = this.page.getByRole('link', { name: 'Products', exact: true })
        this.Newproduct = this.page.getByRole('link', { name: 'New Product' }).nth(1)
    }

    //Action methods
     /**
   * Navigate to login page
   */
  // ...existing code...
  async navigatetoproductspage(): Promise<void> {
    await this.Products.waitFor({state : 'visible'});
    await this.Products.click();
    // await this.page.waitForSelector('table');
  }

async navigatecreatenewproduct(): Promise<void> {
    await this.Products.click();
    await this.Newproduct.click();
  }

  async verifyDashboardVisible(): Promise<void> {


}
}
