function getCookie(cookieName) {
    let cookies = document.cookie;
    let cookieArray = cookies.split("; ");

    for (let i = 0; i < cookieArray.length; i++) {
        let cookie = cookieArray[i];
        let [name, value] = cookie.split("=");

        if (name === cookieName) {
            return decodeURIComponent(value);
        }
    }

    return null;
}

var element = document.createElement('div');
element.innerHTML = '<input type="file">';
var fileInput = element.firstChild;

fileInput.addEventListener('change', function() {
    var file = fileInput.files[0];
    const fd = new FormData();
    fd.append("documents_zip", file);
    fetch("/zos/api/v1/variants/images/bulkupload?can_overwrite=false", {
        headers: {
            accept: "*/*",
            "x-com-zoho-store-organizationid": app.data.books_org_id,
            "x-zb-source": "zbclient",
            "x-zcsrf-token": "zoscsparam=" + getCookie("zoscscook"),
            "x-zoho-include-formatted": "true"
        },
        referrerPolicy: "strict-origin-when-cross-origin",
        body: fd,
        method: "POST",
        mode: "cors",
        credentials: "include"
    });

});
fileInput.click();
