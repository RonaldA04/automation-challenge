require('dotenv').config({
    quiet: true
});

module.exports = {
    api: {
        baseUrl: process.env.BASE_API_URL
    },

    web: {
        baseUrl: process.env.BASE_WEB_URL
    },

    credentials: {
        api: {
            username: process.env.API_USERNAME,
            password: process.env.API_PASSWORD
            },
        web: {
            username: process.env.WEB_USERNAME,
            password: process.env.WEB_PASSWORD
            }
        },

    browser: process.env.BROWSER || 'chrome'
};