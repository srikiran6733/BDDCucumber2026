const { test, expect } = require('@playwright/test')

test('File Upload Test', async ({ page }) => {

    await page.goto('https://www.foundit.in/fileupload')
    await page.waitForSelector('.mqfihd-upload')
    await page.click('.mqfihd-upload')
    await page.waitForSelector('#file-upload')
    await page.locator('#file-upload').setInputFiles('FileUpload/fillable-form.pdf')
    await page.waitForSelector("#pop_upload")
    await page.click("#pop_upload")
    await page.waitForTimeout(3000)

})

test.only('Upload the multiple files', async ({ page }) => {

    await page.goto('https://davidwalsh.name/demo/multiple-file-upload.php')
    await page.waitForSelector('#filesToUpload')

    await page.locator('#filesToUpload').setInputFiles(['FileUpload/fillable-form.pdf', 'FileUpload/sample-2.pdf'])

    //await page.waitForSelector('#fileList li:nth-child(1)')
    await expect(await page.locator('#fileList li:nth-child(1)')).toHaveText('fillable-form.pdf')
    await expect(await page.locator('#fileList li:nth-child(2)')).toHaveText('sample-2.pdf')

    await page.waitForTimeout(3000)

    await page.locator('#filesToUpload').setInputFiles([])

    await expect(await page.locator('#fileList li:nth-child(1)')).toHaveText('No Files Selected')

    await page.waitForTimeout(3000)
})