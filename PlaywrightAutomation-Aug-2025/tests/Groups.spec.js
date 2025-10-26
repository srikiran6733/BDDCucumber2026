import { test, expect } from '@playwright/test'

test.beforeAll(async()=>{

console.log("this is before all hook")
})

test.afterAll(async()=>{

console.log("this is afterAll hook")
})

test.beforeEach(async()=>{

console.log("this is beforeEach hook")
})

test.afterEach(async()=>{

console.log("this is afterEach hook")
})

test.describe.only('Group 1', async () => {

    test('Test 1', async ({ }) => {
        console.log("this is Test 1......")
    })

    test('Test 2', async ({ }) => {
        console.log("this is Test 2......")
    })

})
//test.describe.only('Group 2', async () => {
test.describe.skip('Group 2', async () => {

    test('Test 3', async ({ }) => {
        console.log("this is Test 3......")
    })

    test('Test 4', async ({ }) => {
        console.log("this is Test 4......")
    })

})