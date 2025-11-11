const{test,expect}=require('playwright/test');

test('first test',async({browser})=>
    {
        const context=await browser.newContext();
        const page=await context.newPage();
        await page.goto('https://google.com');
        console.log(await page.title());
        await expect(page).toHaveTitle(/Google/);
        await page.close();
        await context.close();
    });

test('Login Page Validation',async({page})=>{
   const username=page.locator("input[name='username']");
   const password=page.locator("input[name='password']");
   const loginButton=page.getByRole('button',{name:'Sign In'});
   const userRadio=page.getByRole('radio',{name:'User'});
   const termsCheckbox=page.getByRole('checkbox',{name:"I Agree to the terms and conditions"});
   const adminRadio=page.getByRole('radio',{name:'Admin'});
   const forgotPasswordLink=page.getByRole('link',{name:'Forgot Password?'});
   const SigninError=page.locator("[style*='block']");
   const OkayButton=page.getByRole('button',{name:'Okay'});
   const cardTitle=page.locator(".card-body a");
   const dropdown=page.locator("select.form-control");
   const documentLink=page.locator("a[href*='documents-request']");

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    await username.fill('rahulshettyacademy');
    await password.fill('learning');
    await userRadio.check();
    await expect(page.getByText('You will be limited to only fewer functionalities of the app. Proceed?')).toBeVisible();
    await OkayButton.click();
    await expect(userRadio).toBeChecked();
    await termsCheckbox.check();
    expect(await termsCheckbox.isChecked()).toBeTruthy();
    await termsCheckbox.uncheck();
    expect(termsCheckbox).not.toBeChecked();
    expect(await termsCheckbox.isChecked()).toBeFalsy();
    await adminRadio.check();
    await expect(adminRadio).toBeChecked();
    await expect(userRadio).not.toBeChecked();

    //selecting from dropdown
    await dropdown.selectOption('consult');
    expect(documentLink).toHaveAttribute('class','blinkingText');
    await loginButton.click();
    // console.log(await SigninError.textContent());
    // await expect(SigninError).toContainText('Incorrect');
    console.log(await cardTitle.first().textContent());
    console.log(await cardTitle.nth(1).textContent());
    const allCardTitles = await cardTitle.allTextContents();
    for(const titles of allCardTitles){
        console.log(titles);
    }
 
});

test.only('End to End Test',async({page})=>{
    const email=page.locator("#userEmail");
    const password=page.locator("#userPassword");
    const loginButton=page.locator("[value='Login']");
    const products=page.locator(".card-body");
    const productTitle=page.locator(".card-body b");
    const actualProduct="ZARA COAT 3";
    const addedToCartToast=page.locator("#toast-container");
    const cartButton=page.locator("[routerlink*='cart']");
    const listCartItems=page.locator("div li");
    const countryInput=page.locator("[placeholder*='Country']");
    const dropdownOptions=page.locator(".ta-results");
    const checkoutButton=page.locator("button:has-text('Checkout')");
    const placeOrderButton=page.locator(".action__submit");
    const allOrders=page.locator("tbody tr");
    
    
    await page.goto('https://rahulshettyacademy.com/client');
    await email.fill("pathaksiddharth1@gmail.com");
    await password.fill("Siddharth@123");
    await loginButton.click();
    await page.waitForLoadState('networkidle');
    await products.locator("b").first().waitFor();
    const titles=await productTitle.allTextContents();
    await console.log(titles);

    const count= await products.count();
        for(let i=0;i<count;i++){
            const productName=await products.nth(i).locator("b").textContent();
            if(productName=== actualProduct){
                await products.nth(i).locator("text= Add To Cart").click();
                break;
            }
        }
    // await page.pause();
    await page.waitForLoadState('networkidle');
    
    await addedToCartToast.waitFor({state:'visible'});
    await expect(addedToCartToast).toBeVisible();
    await cartButton.click();
    await listCartItems.first().waitFor();

    ///find using text locator
    const bool= await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    expect(bool).toBeTruthy();

    await checkoutButton.click();
    await countryInput.pressSequentially("ind",{delay:100});
    
    await dropdownOptions.waitFor();
    const optionsCount=await dropdownOptions.locator("button").count();
    for(let i=0;i<optionsCount;i++){
        const optionText=await dropdownOptions.locator("button").nth(i).textContent();
        if(optionText===" India"){
            await dropdownOptions.locator("button").nth(i).click();
            break;
        }
    }

    await expect(page.locator(".user__name [type='text']").first()).toHaveText("pathaksiddharth1@gmail.com");
    // await placeOrderButton.click();
    await page.locator(".action__submit").click();
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderId);

    await page.locator("label[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const ordersCount=await allOrders.count();


    for(let i=0;i<ordersCount;i++){
        const orderRowID=await allOrders.nth(i).locator("th").textContent();
        if(orderRowID.includes(orderId)){
            await allOrders.nth(i).locator("button").first().click();
            break;
        }
    }
    
   const orderIdDetails = await page.locator(".col-text").textContent();
   expect(orderId.includes(orderIdDetails)).toBeTruthy();

});


test('Handling Child Tabs',async({context,page})=>{

    const username=page.locator("input[name='username']");
    const password=page.locator("input[name='password']");
    const loginButton=page.getByRole('button',{name:'Sign In'});
    const termsCheckbox=page.getByRole('checkbox',{name:"I Agree to the terms and conditions"});
    const documentLink=page.locator("a[href*='documents-request']");
    const SigninError=page.locator("[style*='block']");

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

    //Handle Child Tab
    const [newPage]=await Promise.all([
        context.waitForEvent('page'),
        documentLink.click()
    ]);

    //now in the new tab
    console.log(await newPage.title());
    await expect(newPage).toHaveTitle(/RS Academy/);
    const text=await newPage.locator("p.red").textContent();
    const arrayText=text.split("@");
    const domain=arrayText[1].split(" ")[0];
    await console.log(domain);
    await newPage.close();

    //back to original page
    await username.fill(domain);
    console.log(await username.inputValue());
    await password.fill("learning");
    await termsCheckbox.check();
    await expect(termsCheckbox).toBeChecked();
    // await page.pause();
    await loginButton.click();
    console.log(await SigninError.textContent());
    await expect(SigninError).toContainText('Incorrect');
    

});