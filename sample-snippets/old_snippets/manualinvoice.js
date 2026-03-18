var settings_url = "/zos/api/v1/settings"; //NO I18N

var headerParams = {
    "X-com-zoho-store-organizationid" : app.data.books_org_id, //NO I18N
    "X-ZB-SOURCE"                     : "zbclient",            //No I18N
    "X-Site-Id"                       : app.data.siteId        //NO I18N
};

function  getSettingsAPI() {
    $X.get({
        url : settings_url,  
        headers: headerParams,
        handler: function() {
            if(this.responseText) {
                var response = JSON.parse(this.responseText);
                if(response.code == 0) {
                    var invoiceObj = response.settings.preferences;
                    updateSettingsAPI(invoiceObj);
                }
            }
        }
    });
}

function updateSettingsAPI(preferences) {
    if(!preferences) {
        return
    }

    preferences.invoice.create_invoice_on = "manual"; //NO I18N

    $X.put({
        url      : settings_url,
        headers  : headerParams,
        bodyJSON : { 
            "preferences" : { //NO I18N
                "invoice" : preferences.invoice //NO I18N
            } 
        },
        handler  : function() {
            var result = JSON.parse(this.responseText);
            if(result.code === 0) {
                alert("Settings API updated successfully"); //NO I18N
            } else {
                alert(result.message);
            }
        }
    });
}

getSettingsAPI();
