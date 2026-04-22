<script type="application/javascript">
    if(window.zs_view == 'cart') {
        var cartContainer = document.getElementsByClassName('theme-cart-area-container')[0];
        var liElems = cartContainer.querySelectorAll('li'); //NO I18N
        liElems.forEach( function( liElem) { 
            var customFieldLabel = "Do you have any special requirements?"; //NO I18N
            if(liElem.innerText.startsWith(customFieldLabel)) {
                liElem.style.display = 'none';
            }
        });
    }
</script>