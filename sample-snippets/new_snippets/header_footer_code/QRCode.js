            //Snippet for QR code addition in Checkout page

            // If you need to add QRcodes for multiple payment options, Kindly add another object to the "QRDetailsArray" with the keys filled with correct values.

            let QRDetailsArray = [{
                paymentName: "test",
                imageName: "phonepe.png"
            }];

            function addQRCode(offlinePaymentName, imageName) {
                let checkoutOption = document.querySelector(`[data-zs-checkout-pg-option="${offlinePaymentName}"]`);
                let customCheckoutInput = document.querySelector(`[data-zs-charge-name="${offlinePaymentName}"]`);
                if (checkoutOption) {
                    const img = document.createElement("img");
                    img.src = imageName;
                    img.style.width = "200px";
                    img.setAttribute('zcs-attribute-qr-code', '');
					if(customCheckoutInput){
                    img.style.display = customCheckoutInput.checked ? "block" : "none";
                    img.style.marginTop = "10px";
                    checkoutOption.insertBefore(img, checkoutOption.lastChild);
                    let checkoutInputs = document.querySelectorAll("[data-zs-charge-name]") || [];
                    checkoutInputs.forEach((element)=>{
                        element.addEventListener("change", function() {
                            if (customCheckoutInput.checked) {
                                img.style.display = "block";
                            } else {
                                img.style.display = "none";
                            }
                        });
                    });
                    }
				  else{
                     img.style.marginLeft = "20px";
                     checkoutOption.insertBefore(img, checkoutOption.lastChild);
                      
                  }
                }
            }

            function showQRCodes() {
                QRDetailsArray.forEach((detail)=>{
                    addQRCode(detail.paymentName, detail.imageName);
                }
                );
            }

            function initiateQRAddition() {
                setTimeout(showQRCodes, 300);
            }

            document.addEventListener("zs-event-checkout-onload", initiateQRAddition, false);
            document.addEventListener("zs-event-coupon-success", initiateQRAddition, false);
            document.addEventListener("zs-event-coupon-submit-failure", initiateQRAddition, false);
            document.addEventListener("zs-event-shipping-method-success", initiateQRAddition, false);

            function loadFunction() {
                if (window.zs_view === "checkout") {
                    toggleMandatoryField();
                    // document.querySelector('[data-zs-checkout-continue-address]').addEventListener('click',toggleMandatoryField);
                    // document.querySelector('[data-open-review-order]').addEventListener('click',toggleMandatoryField);
                }
            }

            function toggleMandatoryField() {
                let completeBtn = document.querySelector("[data-complete-order]");
                let errorSpan = document.createElement("span");
                let mandatorySpan = document.createElement("span");
                let innerSpan = document.createElement("span");
                let orderNotesTextArea = document.getElementById("zs-order-additional-info");

                mandatorySpan.className = "mandotry-field";
                mandatorySpan.textContent = " * ";

                errorSpan.className = "error_msg";
                errorSpan.style.cssText = "clear: both; display: block; padding: 7px 0px; width: 100%;";

                innerSpan.style.color = "#E54D42";
                innerSpan.style.whiteSpace = "normal";
                innerSpan.textContent = "Cannot be empty";

                errorSpan.appendChild(innerSpan);

                if (orderNotesTextArea) {
                    updateErrorMessageVisibility(orderNotesTextArea, completeBtn, errorSpan)
                    orderNotesTextArea.addEventListener("input", function() {
                        updateErrorMessageVisibility(orderNotesTextArea, completeBtn, errorSpan);
                    });
                    if (!orderNotesTextArea.parentElement.querySelector(".error_msg, .mandotry-field")) {
                        let orderNotesLabel = orderNotesTextArea.parentElement.querySelector("p");
                        orderNotesLabel.appendChild(mandatorySpan);
                        orderNotesTextArea.parentElement.appendChild(errorSpan)
                        orderNotesTextArea.setAttribute("data-validate", "required");
                    }
                }
            }

            function updateErrorMessageVisibility(orderNotesTextArea, completeBtn, errorSpan) {
                if (orderNotesTextArea.value.trim() === "") {
                    errorSpan.style.display = "block";
                    completeBtn.disabled = true;
                } else {
                    errorSpan.style.display = "none";
                    completeBtn.disabled = false;
                }
            }
            window.addEventListener("load", loadFunction);
            document.addEventListener('zs-event-checkout-onload', loadFunction);
            document.addEventListener('zs-event-order-summary-details-show', loadFunction);
            document.addEventListener('zs-event-toggle-make-payment', loadFunction);
            document.addEventListener('zs-event-change-shipping-method', loadFunction);
            document.addEventListener('zs-event-shipping-method-success', loadFunction);
            document.addEventListener('zs-event-address-success', loadFunction);
