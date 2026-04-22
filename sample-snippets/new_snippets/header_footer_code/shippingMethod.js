function shippingMethod(){
    let shippingMethod = "Ground Advantage"
    var shippingLabels = document.querySelectorAll('.theme-checkout-list-content label');
    var groundAdvantageCount = 0;

    shippingLabels.forEach(function (label) {
        if (label.textContent.trim() ===  shippingMethod) {
            groundAdvantageCount++;
            if (groundAdvantageCount > 1) {
                label.closest('.theme-checkout-list').style.display = 'none';
            }
        } else {
            label.closest('.theme-checkout-list').style.display = 'none';
        }
    });

}
document.addEventListener('zs-event-address-success',shippingMethod)
