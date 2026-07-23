const apiClient = require('./ApiClient');
const config = require('../config/config');

async function getToken() {
    const response = await apiClient.post('/auth', {
        username: config.credentials.api.username,
        password: config.credentials.api.password
    });

    return response.data.token;
}

module.exports = {
    getToken
};