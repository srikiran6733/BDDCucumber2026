const{test,expect}=require('@playwright/test');

test('Reports in Playwright',async({})=>{
    console.log("This is a test to generate reports in Playwright");
    expect(true).toBe(true);
})

test('Reports in Playwright-2',async({})=>{
    console.log("This is a test to generate reports in Playwright-2");
    expect(true).toBe(true);
})

test('Reports in Playwright-3',async({})=>{
    console.log("This is a test to generate reports in Playwright-3");
    expect(true).toBe(true);
})

test('Reports in Playwright-4',async({})=>{
    console.log("This is a test to generate reports in Playwright-4");
    expect(true).toBe(true);
})

//npx playwright test ReportersTest.spec.js --headed --project chromium --reporter=list
//npx playwright test --reporter=list
//npx playwright test --reporter=html
//npx playwright test --reporter=html --view-report
//npx playwright test --reporter=allure-playwright


//npx allure generate allure-results --clean -o allure-report
//allure open allure-report


//config changes
//reporter: 'list',
//reporter: 'html',
//reporter: 'allure-playwright',
