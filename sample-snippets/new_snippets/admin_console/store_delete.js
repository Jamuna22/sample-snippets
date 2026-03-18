$X.del({
   url : app.data.api_url + "/sites/" + app.data.sub_site_id, // No I18N
   headers : app.getHeaders(),
   handler : function() {
		var response_obj= JSON.parse(this.responseText);
		//console.log("status_message:", response_obj.status_message);
   }
});
