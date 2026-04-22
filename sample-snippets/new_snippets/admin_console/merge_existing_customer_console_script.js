$X.put({
            url: "/zos/api/v1/settings", 
            headers: {"X-com-zoho-store-organizationid":app.data.books_org_id},
					bodyJSON: {"preferences":{"customer":{"merge_to_existing_customer_on_signup":true}}}
        });
