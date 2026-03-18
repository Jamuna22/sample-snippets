  function showMrp(){
		let priceElements = document.querySelectorAll('[data-zs-label-price]');
        let label;
		for(const priceElement of priceElements){
            priceElement.style.marginTop = "15px";
        	if (!priceElement.previousElementSibling.hasAttribute('zcs-label-price')) {
         			label = document.createElement("label");
    				label.setAttribute('zcs-label-price', '');
    				label.textContent = 'MRP:';
         			priceElement.parentNode.insertBefore(label, priceElement);
                      var lineBreak = document.createElement("br");
					  priceElement.parentNode.insertBefore(lineBreak, label);
                	
                	
        	}   
		}
      
      let pricingContainers = document.querySelectorAll('[data-zs-pricings]');
		for(const container of pricingContainers){
    		if (!container.hasAttribute('style')) {
        		container.setAttribute('style', 'display: block;'); // You can customize the style here
    		}
		}


    }

    function quickviewpage(quicklookpage){
        showMrp();
    }

    function lazyloadproductlistsuccess(){
        setTimeout(showMrp, 2000);
    }

    document.addEventListener("zp-event-attribute-selected", showMrp, false);
    document.addEventListener("zp-event-add-to-cart-success", showMrp, false);
    document.addEventListener("zp-event-attribute-group-invalid", showMrp, false);
    document.addEventListener("zp-event-search-success", showMrp, false);
    document.addEventListener("zs-event-get-products-list-success", lazyloadproductlistsuccess, false);
    document.addEventListener("quickview:opened", quickviewpage, true);
    document.addEventListener("quickview:closed", quickviewpage, false);
    window.addEventListener("load", showMrp);


