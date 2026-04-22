let productData;
let zcsProductColor = "#8C0000"; //Enter the color code
let allProduct = document.querySelectorAll('[data-zs-product-id]');
let zcsQuantity;
function showSKU(variant_id,variants){
    //Change the font color of the product
    let color = document.querySelector(`[data-zs-product-id = "${variant_id}"] .theme-cart-item-info a`);
    color.style.color = zcsProductColor;
    //Display sku
    let skuEle = variants.find((e) => { if(e.variant_id === variant_id) {
        return e
        }
    });
    if(skuEle.sku !== ""){
        var newDiv = document.createElement("div");
        newDiv.className = "zcs-sku"; 
        newDiv.innerHTML = "SKU: " + skuEle.sku;
        var lastDiv = document.querySelector(`[data-zs-product-id = "${variant_id}"] .theme-cart-item-info`);
        lastDiv.appendChild(newDiv);
    }
    
}
function skuInCart(){
    if(window.zs_view === 'cart'){
        let cart_items = window.zs_cart_items;
        for(const cart of cart_items){
        $X.get({
                url: `/storefront/api/v1/products/${cart.product_id}`  ,
                handler: function () {
                    let res = JSON.parse(this.responseText);
                    productData = res.payload.product;
                    showSKU(cart.varaint_id,productData.variants)
                }
            })
        }
    }
}
document.addEventListener('DOMContentLoaded',skuInCart)
for(const product of allProduct){
    let cart = product.querySelector('[data-zs-add-to-cart]');
    cart.addEventListener('click',() => {
        zcsQuantity = product.querySelector('[data-zs-quantity]').value;
    })
}
document.addEventListener('zp-event-add-to-cart-success',() =>{
    let prodName = document.querySelector('[data-cart-add-success-prod-name]');
    prodName.innerHTML = zcsQuantity + ' Qty ';
})
