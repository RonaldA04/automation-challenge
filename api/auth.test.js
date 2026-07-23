const apiClient = require('../utils/ApiClient');
const config = require('../config/config');

describe('Authentication API', () => {

    test('Debe obtener un token de autenticación', async () => {

        // Arrange
        const credentials = {
            username: config.credentials.api.username,
            password: config.credentials.api.password
        };

        console.log('==============================');
        console.log('BASE_API_URL:', config.api.baseUrl);
        console.log('API_USERNAME:', config.credentials.api.username);
        console.log('API_PASSWORD exists:', !!config.credentials.api.password);
        console.log('API_PASSWORD length:', config.credentials.api.password?.length);
        console.log('==============================');

        // Act
        const response = await apiClient.post('/auth', credentials);

        // Assert
        expect(response.status).toBe(200);
        expect(response.data).toHaveProperty('token');
        expect(response.data.token).toBeTruthy();

    });

});