let product_variant_id = "56515000000201062";
let product_name = "Harry Potter Book Part 1";

function freeProductBanner() {
var html_str ="<div id='free-product-banner' style='display:block;background-color: #b6e8ed;padding: 20px;padding-bottom: 0px;'><span style='color: black;font-size:30px'>Free Product: "+product_name+"</span><button style='margin-left:60%; background-color: blue; padding: 10px; cursor: pointer;margin-top:-75px;' onClick='addToCart()'>Add to cart</button></div>";

  var elem=document.createElement("div");
  elem.innerHTML=html_str;
  document.getElementById('zs-theme-checkout-wrap').insertBefore(elem,document.body.getElementsByClassName("theme-checkout-head")[0]);
}

function freeProductAddedBanner() {
var html_str ="<div id='free-product-added-banner' style='display:block;background-color: orange;padding: 20px;font-size:30px;'>Free Product Added to Cart!</div>";

  var elem=document.createElement("div");
  elem.innerHTML=html_str;
  elem.getElementsByClassName('productname').innerhtml = 'harry potter';
  document.getElementById('zs-theme-checkout-wrap').insertBefore(elem,document.body.getElementsByClassName("theme-checkout-head")[0]);
setTimeout(() => {
  const box = document.getElementById('free-product-added-banner');
  box.style.display = 'none';
}, 2000);
}


function addToCart() {
$X.post({
    url: '/storefront/api/v1/cart',
    bodyJSON: {"product_variant_id":product_variant_id,"quantity":1,"custom_fields":[]},
    headers: zsUtils.getCSRFHeader(),
    handler: function() {
       var res = JSON.parse(this.responseText);
       if(res.status_message == 'success') {
          document.getElementById('free-product-banner').style.display = 'none';
          freeProductAddedBanner();
       }
    }
});
}

function addedToCart() {
$X.get({
    url: '/storefront/api/v1/cart',
    handler: function() {
      var res = JSON.parse(this.responseText);
      for (let i = 0; i < res.payload.items.length; i++) {
         if (res.payload.items[i].variant_id == Number(product_variant_id)) {
             return;
        }
     }
     freeProductBanner();
    }
});
}

document.addEventListener("zs-event-checkout-onload", addedToCart, false);