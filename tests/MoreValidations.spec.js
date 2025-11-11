const {test,expect}=require('playwright/test');

test('Popups and Alerts Handling',async({page})=>{

    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    // await page.goto('https://google.com');
    // page.goBack();
    // page.goForward();

    //Handling Hidden elements
    await page.locator("#displayed-text").scrollIntoViewIfNeeded();
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();
    await page.locator("#show-textbox").click();
    await expect(page.locator("#displayed-text")).toBeVisible();
    
    //Handling Alert Popups
    page.on("dialog",dialog=>dialog.dismiss());
    await page.locator("#confirmbtn").click();

    //Handling Mouse Hover
    await page.locator("#mousehover").hover();
    await page.locator("a[href='#top']").click();

    //Handling Iframes
    const framespage=page.frameLocator("#courses-iframe");
    await framespage.locator("li a[href*='lifetime-access']:visible").click();
    const textCheck =await framespage.locator(".text h2").textContent();
    console.log(textCheck.split(" ")[1]);



    });