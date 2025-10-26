const{test,expect}=require('@playwright/test')

test('Test1@sanity',async({page})=>{

console.log("this is the sanity test-1.....")

})

test('Test2@sanity',async({page})=>{

console.log("this is the sanity test-2.....")

})

test('Test3@Regression',async({page})=>{

console.log("this is the sanity test-3.....")

})

test('Test-4@Regression',async({page})=>{

console.log("this is the sanity test-4.....")

})

test('Test5@Regression@sanity',async({page})=>{

console.log("this is the sanity test-5.....")

})

//npx playwright test TagsTest.spec.js --headed --project chromium --grep "@Regression@sanity"
//npx playwright test TagsTest.spec.js --headed --project chromium --grep "@Regression"
//npx playwright test TagsTest.spec.js --headed --project chromium --grep "@sanity"