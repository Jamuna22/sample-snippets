<script>
let zcsLink = "https://www.google.com";  // Enter an Url
document.addEventListener('DOMContentLoaded', showIconInHeader);
function showIconInHeader() {
    let logoLink = document.querySelectorAll('[data-zs-logo-container] a');
    for (const logo of logoLink) {
        logo.setAttribute('href', zcsLink);
    }
    let zcsTopheader = document.querySelector('[data-zs-mobile-header-three-top] .theme-mobile-header-nav-wrapper');
    let iconInFooter = document.querySelector('[data-zs-mobile-header-slide-open]');
    let iconinHeader = iconInFooter.cloneNode(true);
    iconInFooter.style.display = 'none';
    iconinHeader.style.padding = "6px 0 0 10px";
    zcsTopheader.appendChild(iconinHeader);
}
</script>
