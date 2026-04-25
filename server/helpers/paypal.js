const paypal = require('paypal-rest-sdk');

paypal.configure({
    mode: 'sandbox',
    client_id:"ASlJs8wpZZ1ABGg82ehVolThcWyEPL_B2s4jBNPQYAUA2cOnLcqYPVNdF8icdCDJ-R-m8VgSoPdZ-oTS",
    client_secret:"EKvn0mxdZSDC6eSZ0zy77129kUBnF-FRXb13PizUrcfb1ZFQRDsDaz_e7WzNb3rCdkF17naU3kMi3Qa9"
});

module.exports = paypal