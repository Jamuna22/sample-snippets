function addBuyNowButton() {
  var html_str = "<span>Buy Now</span>";
  var str=  "<h4 id='buy-button-error-message' style='padding:3px;margin:3px;'></h4>";
  var addtocart_button = document.querySelectorAll("[data-zs-add-to-cart]");
  if(addtocart_button[0]){
    var classname=addtocart_button[0].className;
    classname.replace("theme-cart-button","");
    var elem=document.createElement("div");
    elem.addEventListener("click", buybuttonclick);
    elem.className=classname;
    elem.id="buy-now-button";
    elem.innerHTML=html_str;
    var elem1=document.createElement("div");
    elem1.innerHTML=str;
    elem1.style.background="#FFF9EA";
    elem1.style.textAlign="center";
    elem1.style.border= "1px solid #ffe39e";
    elem1.style.display='none';
    elem1.id="buy-button-error-container";
    if(classname.indexOf("zpbutton-type-primary") == -1 || classname.indexOf("zpbutton-full-width") != -1){
      var parent = addtocart_button[0].parentElement.parentElement;
      elem.style.marginTop="3px";
    }else{
      var parent = addtocart_button[0].parentElement;
      elem.style.marginLeft="3px";
    }
    if(parent){
      parent.appendChild(elem);
      addtocart_button[0].parentElement.parentElement.appendChild(elem1);
    }
  }
}

function buybuttonclick()
{
  var params = {};
  var prodId = window.zs_product.product_id;
  disableButtons();
  var variant_id = document.querySelectorAll("[data-zs-product-variant-id]");
  params.product_variant_id=variant_id[0].getAttribute("data-zs-product-variant-id");
  if(params.product_variant_id == "" || params.product_variant_id == -1){
      enableButtons();
      showBuyNowError(prodId,"Please select a variant");
      return;
  }
  
  var variantStock = document.querySelector("[data-zs-variant-id='" + params.product_variant_id + "'][data-stock-avail]");
  hideBuyNowError(prodId);
  if (variantStock && variantStock.getAttribute('data-stock-avail') == 'true') {
    enableButtons();
    showBuyNowError(prodId, "OUT OF STOCK");
    return;
  }
  var zcid_buy_now = getCookie("zcid_buy_now");
  if (zcid_buy_now != null && zcid_buy_now != "") {
    params.cart_id = getCookie("zcid_buy_now");
  }
  var zcid = getCookie("zcid");
  if (zcid != null && zcid != "") {
    delete_cookie("zcid");
  }
  var quantity = document.querySelector("[data-zs-quantity]");
  params.quantity = getQuantity(quantity);

  $X.post({
    url: window.location.origin + '/store-user/api/v1/cart/addToCart',
    bodyJSON: params,
    headers: {
      "X-ZCSRF-TOKEN": "csrfp=" + getCookie("csrfc")
    },
    args:{
      zcid:zcid
    },
    handler: function(args) {
      if(args.zcid !=null && args.zcid !=""){
        setCookie("zcid",args.zcid,734);
      }else{
        delete_cookie("zcid");
      }
      enableButtons();
      var res = JSON.parse(this.responseText);
      if (res.cart_details && res.cart_details.items) {
        var cartInfo = res.cart_details;
        setCookie("zcid_buy_now", cartInfo.cart_id, 734);
        window.location.href=window.location.origin + '/checkout?checkout_id=' + cartInfo.cart_id;
      }else{
        if (res.cart_details && (res.cart_details.code === -1 || res.cart_details.code === 1002 || res.cart_details.code === 253916)) {
          delete_cookie("zcid_buy_now");
          buybuttonclick();
        } else if (res.cart_details && (res.cart_details.code == 9205 || res.cart_details.code == 4215)) {
          showBuyNowError(prodId, res.cart_details.message);
        }
      }
    }
  });
}

function getQuantity(quantityElement) {
  var quantity = (quantityElement) ? Math.floor(quantityElement.value) : 1;
  if (isNaN(quantity) || quantity < 0 || quantity > 999) {
    quantity = 1;
  }

  if(quantityElement){
    quantityElement.value = quantity;
  }
  return quantity;
}

function setCookie(cname, cvalue, exdays) {
  var d = new Date();
  d.setTime(d.getTime() + (exdays * 24 * 60 * 60 * 1000));
  var expires = "expires=" + d.toUTCString();
  document.cookie = cname + "=" + cvalue + ";" + expires + ";domain="+document.domain+";path=/";
}

function showBuyNowError(productId, msg) {
  var errorContainer = document.getElementById('buy-button-error-container');
  var errormessage = document.getElementById('buy-button-error-message');
  errorContainer.style.display = '';
  errormessage.innerHTML = msg;
  setTimeout(function(){ document.getElementById('buy-button-error-container').style.display = 'none'; }, 5000);
}

function hideBuyNowError(productId) {
  var errorContainer = document.getElementById('buy-button-error-container');
  errorContainer.style.display = 'none';
}

function getCookie(cname) {
  var rexPat = new RegExp(cname + "=[^;]*");
  var allCookie = document.cookie;
  var myCookie = rexPat.exec(allCookie);
  if (myCookie) {
    var cookie = myCookie[0].split("=");
    return unescape(cookie[1]);
  } else {
    return null;
  }
}

function delete_cookie(name) {
  document.cookie=name + "=;expires=Thu, 01-Jan-70 00:00:01 GMT;domain="+document.domain+";path=/;";
}

function disableButtons(){
  var addtocart_button = document.querySelectorAll("[data-zs-add-to-cart]");
  addtocart_button[0].setAttribute("disabled","true");
  var buy_now_button = document.getElementById("buy-now-button");
  buy_now_button.setAttribute("disabled","true");
}

function enableButtons(){
  var addtocart_button = document.querySelectorAll(".theme-cart-button");
  addtocart_button[0].removeAttribute("disabled");
  var buy_now_button = document.getElementById("buy-now-button");
  buy_now_button.removeAttribute("disabled");
}

function pageOnLoad() {
  if(window.zs_view == "product") {
    setTimeout(addBuyNowButton, 500);
  }
  else if(window.zs_view == "payment-status"){
    if(window.location.href.indexOf(getCookie("zcid_buy_now")) != -1){
      delete_cookie("zcid_buy_now");
    }

  }
}

pageOnLoad();
