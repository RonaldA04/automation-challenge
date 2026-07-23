const axios = require('axios');
const config = require('../config/config');

class ApiClient {
    constructor() {
        this.client = axios.create({
            baseURL: config.api.baseUrl,
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            timeout: 10000
        });
    }

    async get(url, headers = {}) {
        return this.client.get(url, { headers });
    }

    async post(url, body, headers = {}) {
        return this.client.post(url, body, { headers });
    }

    async put(url, body, headers = {}) {
        return this.client.put(url, body, { headers });
    }

    async patch(url, body, headers = {}) {
        return this.client.patch(url, body, { headers });
    }

    async delete(url, headers = {}) {
        return this.client.delete(url, { headers });
    }
}

module.exports = new ApiClient();