//Snippet for QR code addition in Checkout page

// If you need to add QRcodes for multiple payment options, Kindly add another object to the "QRDetailsArray" with the keys filled with correct values.

let QRDetailsArray = [
  {
    paymentName: "GPAY", // Offline payment name that is used to configure in admin console.
    imageName: "qrcode.png" // Upload the QR code in files and enter the relative path of the image name with its extension here.
  },
  {
    paymentName: "Phonepe",
    imageName: "qrcode.png"
  }
];

function addQRCode(offlinePaymentName, imageName) {
  let checkoutOption = document.querySelector(`[data-zs-checkout-pg-option="${offlinePaymentName}"]`);
  let customCheckoutInput = document.querySelector(`[data-zs-charge-name="${offlinePaymentName}"]`);
  if (checkoutOption) {
    const img = document.createElement("img");
    img.src = imageName;
    img.style.width = "200px";
    img.setAttribute('zcs-attribute-qr-code' ,'');
    img.style.display = customCheckoutInput.checked ? "block" : "none";
    img.style.marginTop = "10px";
    checkoutOption.insertBefore(img, checkoutOption.lastChild);
    let checkoutInputs = document.querySelectorAll("[data-zs-charge-name]") || [];
    checkoutInputs.forEach((element) => {
      element.addEventListener("change", function () {
        if (customCheckoutInput.checked) {
          img.style.display = "block";
        } else {
          img.style.display = "none";
        }
      });
    });
  }
}

function showQRCodes() {
  QRDetailsArray.forEach((detail) => {
    addQRCode(detail.paymentName, detail.imageName);
  });
}

function initiateQRAddition() {
  setTimeout(showQRCodes, 300);
}

document.addEventListener("zs-event-checkout-onload", initiateQRAddition, false);
document.addEventListener("zs-event-coupon-success", initiateQRAddition, false);
document.addEventListener("zs-event-coupon-submit-failure", initiateQRAddition, false);
document.addEventListener("zs-event-shipping-method-success", initiateQRAddition, false);
