<script>

/* Facebook Pixel Code */
  // Add FB tracking code
  fbq('init', 'XXXXXXXXXXXXXXXX'); // No I18N
  fbq('track', 'PageView'); // No I18N

/* End Facebook Pixel Code */
    
/* Facebook Pixel Purchase event trigger - start */
function getPurchaseData() {
  if(window.zs_view == "payment-status") {       
    var params = {};
    var pathname = location.pathname;
    var pathname_split = pathname.split('/');
    params.checkout_id = (pathname_split) ? pathname_split[pathname_split.length-1] : "";
    $X.get({
       url   	: "/storefront/api/v1/checkout/fetchPurchaseData", // No I18N
       params	: params,
       headers : zsUtils.getCSRFHeader(),
       handler	: function() {
           var response = JSON.parse(this.responseText);
           //console.log("response.status_code="+response.status_code);
           if(response.status_code == 0) {
             var payload = response.payload;
             var fb_pixel_storage_name = "facebook_pixel_" + payload.transaction_id; // No I18N
             //console.log("payload.transaction_id="+payload.transaction_id);
             //console.log("fb_pixel_storage_name="+fb_pixel_storage_name);
           	 var fb_pixel_storage_value = localStorage.getItem(fb_pixel_storage_name);
		   	 if(!fb_pixel_storage_value || fb_pixel_storage_value == "false") {
                 //console.log("payload.currency="+payload.currency);
                 //console.log("payload.value="+payload.value);
               	 fbq('track', 'Purchase', {currency: payload.currency, value: payload.value}); // No I18N
                 localStorage.setItem(fb_pixel_storage_name, "true");
             }
             //console.log(payload);
           }
       }
    });
  }
}
getPurchaseData();
/* Facebook Pixel Purchase event trigger - end */

</script>