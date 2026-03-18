let productData
function displayOutOfStockMessage(productElement,productId) {
    const product = getProductById(productId);
    const selectElement = productElement.querySelector(`[data-zs-product-id="${productId}"] select[data-zs-attribute-select]`);
    if(selectElement){
        const options = selectElement.querySelectorAll('option');
        options.forEach((option) => {
        const variantId = option.value;
        const variantData = getVariantById(product, variantId);
        if (variantData && variantData.is_out_of_stock) {
            option.textContent += ' Out of Stock';
            option.disabled = true; 
        }
    });
    }
}

function getProductById(productId) {
    return productData.find((product) => product.product_id === productId);
}
function getVariantById(product, variantId) {
    for (const variant of product.variants) {
        if(variant.options.length === 1){
            for (const option of variant.options) {
                if (option.id === variantId) {
                     return variant;
                }
            }
        }
    }
    return null; 
  }
 document.addEventListener('DOMContentLoaded', function () {
    $X.get({
        url: "/storefront/api/v1/products"  ,
        handler: function () {
            let res = JSON.parse(this.responseText);
            productData = res.payload.products;
            const productElements = document.querySelectorAll('[data-zs-product-id]');
            productElements.forEach((productElement) => {
                const productId = productElement.getAttribute('data-zs-product-id');
                displayOutOfStockMessage(productElement,productId);
            });
        }
    })
})