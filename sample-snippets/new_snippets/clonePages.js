// Open console in site builder and run the command "dndBuilder.dataHelper.getContent();" to get the page contents
// Check the page content, clean it and assign the object to alpha beta gamma respectively.
// In console change the javascript context frop "top" to "pagecanvas" and type "zs_resource_id" to obtain the resource id and replace it in the url.
// In console change the javascript context frop "pagecanvas" to "top" and run the script in console and try saving again in the sitebuilder.

// Replace with Page Content
let alpha = {};

let beta = {};

let gamma = {};

// Replace with Resource ID
let resource_id = ""

$X.put({
  url: `/zs-site/api/v1/pages/${resource_id}/save`, //NO I18N
  headers: {
    "X-Site-Id": app.data.siteId,
    "X-ZCSRF-TOKEN": "csrfp=" + getCookie("csrfc")
  },
  bodyJSON: {
    page_content: alpha,
    banner_content: beta,
    footer_content: gamma,
    isPatch: "false",
    user_save: true
  },
  handler: function () {
    // console.log(this.responseText);
  }
});
