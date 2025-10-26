exports.HomePage=class HomePage{
    constructor(page){
        this.page=page;
        this.productList="div[id='tbodyid'] div div div h4 a"
        this.addToCartButton="//a[normalize-space()='Add to cart']"
        this.cart="//a[@id='cartur']"
    }
    async addProductToCart(productName){
        const productlist=await this.page.$$(this.productList)  
        for(const product of productlist){
            if((productName===await product.textContent())){
                await product.click();
                break;
            }
        }
        await this.page.on('dialog',async dialog => {
            if(dialog.message().includes("added")){
            await dialog.accept();
            }
        });
        await this.page.click(this.addToCartButton)
    }
     async goToCart(){
        await this.page.click(this.cart)
    }
//CartPage
async selectProduct(productName){
    const productlist=await this.page.$$(this.productList)  
    for(const product of productlist){
        if((productName===await product.textContent())){
            return true;
            break;
        }
    }
    return false;
}
}