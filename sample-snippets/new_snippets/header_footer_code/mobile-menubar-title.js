/* 
Need to set below Custom CSS to achieve best results

@media (max-width: 991px) {
  .theme-mobile-header-icon {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
}

*/

function createTitle(titleName) {
  let element = document.createElement("span");
  element.setAttribute("zcs-menu-bar-title", "");
  element.innerHTML = titleName;
  return element;
}

function showMenuTitle() {
  let menubar = document.querySelector("[data-zs-mobile-header-three-bottom]");
  let menubarItems = menubar.querySelectorAll(".theme-mobile-header-icon");
  let carticon = menubar.querySelector("[data-zs-view-cart]");
  let menuicon = menubar.querySelector("[data-zs-mobile-header-slide-open]");
  let portalicon = menubar.querySelector(
    '[data-zs-drawer-open-button="portal"]'
  );
  if (menubarItems[0]) {
    menubarItems[0].appendChild(createTitle("Home"));
  }
  if (carticon) {
    carticon.appendChild(createTitle("Cart"));
  }
  if (menuicon) {
    menuicon.appendChild(createTitle("Menu"));
  }
  if (portalicon) {
    portalicon.appendChild(createTitle("Profile"));
  }
}

window.addEventListener("DOMContentLoaded", showMenuTitle);
