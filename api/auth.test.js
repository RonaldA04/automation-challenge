const apiClient = require('../utils/ApiClient');
const config = require('../config/config');

describe('Authentication API', () => {

    test('Debe obtener un token de autenticación', async () => {

        // Arrange
        const credentials = {
            username: config.credentials.api.username,
            password: config.credentials.api.password
        };

        // Act
        const response = await apiClient.post('/auth', credentials);


        // Assert
        expect(response.status).toBe(200);
        expect(response.data).toHaveProperty('token');
        expect(response.data.token).toBeTruthy();

    });

});