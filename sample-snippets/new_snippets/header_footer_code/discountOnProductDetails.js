    document.addEventListener('DOMContentLoaded',function(){
    let priceBlock = document.querySelector('.theme-product-detail-price-area[style="display: block;"]');
    if(window.zs_view === 'product'){
        let zcsProductData = window.zs_product;
        let sellingPrice = zcsProductData.selling_price;
        let oldPrice = zcsProductData.label_price ;
    	if(oldPrice !== sellingPrice ){
        const discountPercentage = (((oldPrice - sellingPrice) / oldPrice) * 100).toFixed(2);
        let productDiscount = document.createElement('div');
        productDiscount.className = 'discount';
         productDiscount.style.fontSize = "22px";
         productDiscount.style.fontWeight = "bold";
        productDiscount.textContent = discountPercentage +'%';
        priceBlock.insertAdjacentElement('afterend',productDiscount);
        }
	}
    });
