<script>

$X.put({
    url: app.data.api_url + '/restrictions/mode', // No I18N
    headers: { "X-Site-Id" : app.data.siteId  }, // No I18N
    bodyJSON: {mode: "1"}
});


$X.put({
    url: app.data.api_url + '/restrictions/mode', // No I18N
    headers: { "X-Site-Id" : app.data.siteId  }, // No I18N
    bodyJSON: {mode: "0"}
});

</script>