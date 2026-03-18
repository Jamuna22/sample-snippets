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
    fd.append("redirect_csv", file);
    fetch(app.data.api_url + "/redirect/import?skip_update=true", {
        headers: {
            accept: "*/*",
            "X-Zcsrf-Token": "csrfp=" + getCookie("csrfc"),
            "X-Site-Id" : app.data.siteId , 
            "X-Site-Resource-Id" : app.data.sub_site_id
        },
        referrerPolicy: "strict-origin-when-cross-origin",
        body: fd,
        method: "POST",
        mode: "cors",
        credentials: "include"
    }).then((response) => {
        if(response.status === 200) {
            console.log("***Import Done****");
        } else {
            console.log("***Error in Import***");
        }
    });

});
fileInput.click();
