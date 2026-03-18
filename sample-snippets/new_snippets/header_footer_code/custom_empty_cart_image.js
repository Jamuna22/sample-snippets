<script>
function replaceEmptyCartCustomImage(){
    const emptyCartContainer = document.querySelector('[data-zs-cart-empty-message]');
    var customCartImageURL = '/files/images.jpeg';  // Replace with your actual path to your image in files
    if (emptyCartContainer) {
        const svgElement = emptyCartContainer.querySelector('svg');
        if (svgElement) {
            const imgElement = document.createElement('img');
            imgElement.src = customCartImageURL;
            imgElement.width = '416';
            imgElement.alt = 'Empty shopping cart icon';
            emptyCartContainer.replaceChild(imgElement, svgElement);
        }
    }
}
document.addEventListener("DOMContentLoaded", replaceEmptyCartCustomImage);
</script>
