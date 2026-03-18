function displayColor(){
    if (window.zs_view == "product") {
        let displayElement = document.createElement('div');
        const colorLabels = document.querySelectorAll('[data-zs-product-details-primary-section] [data-theme-color-label]');
        colorLabels.forEach(label => {
            label.addEventListener('mouseenter', function() {
                const colorName = label.querySelector('[data-zs-attribute-option]');
                const color = colorName.getAttribute('data-text');
                displayElement.style.marginLeft = "8px";
                displayElement.textContent = `${color}`;
                label.parentNode.appendChild(displayElement);
            });
            label.addEventListener('mouseleave', function() {
                label.parentNode.removeChild(displayElement);
            });
        });
	}
}
window.addEventListener("load", displayColor);
