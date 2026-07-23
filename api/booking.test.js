const apiClient = require('../utils/ApiClient');
const { getToken } = require('../utils/AuthHelper');
const bookingData = require('../data/booking.json');

describe('Booking API', () => {

    let token;
    let bookingId;

    beforeAll(async () => {
        token = await getToken();
    });

    test('Debe crear una reserva', async () => {

        // Arrange

        // Act
        const response = await apiClient.post('/booking', bookingData);

        // Assert
        expect(response.status).toBe(200);

        expect(response.data).toHaveProperty('bookingid');
        expect(response.data).toHaveProperty('booking');

        bookingId = response.data.bookingid;

        expect(response.data.booking.firstname).toBe(bookingData.firstname);
        expect(response.data.booking.lastname).toBe(bookingData.lastname);
        expect(response.data.booking.totalprice).toBe(bookingData.totalprice);
        expect(response.data.booking.depositpaid).toBe(bookingData.depositpaid);
        expect(response.data.booking.additionalneeds).toBe(bookingData.additionalneeds);

    });

    test('Debe consultar la reserva creada', async () => {

        // Act
        const response = await apiClient.get(`/booking/${bookingId}`);

        // Assert
        expect(response.status).toBe(200);

        expect(response.data.firstname).toBe(bookingData.firstname);
        expect(response.data.lastname).toBe(bookingData.lastname);
        expect(response.data.totalprice).toBe(bookingData.totalprice);
        expect(response.data.depositpaid).toBe(bookingData.depositpaid);
        expect(response.data.additionalneeds).toBe(bookingData.additionalneeds);

    });

    test('Debe actualizar la reserva', async () => {

        // Arrange
        const updatedBooking = {
            firstname: "Ronald Updated",
            lastname: "Acevedo Updated",
            totalprice: 500,
            depositpaid: false,
            bookingdates: {
                checkin: "2026-09-01",
                checkout: "2026-09-10"
            },
            additionalneeds: "Lunch"
        };

        // Act
        const response = await apiClient.put(
            `/booking/${bookingId}`,
            updatedBooking,
            {
                Cookie: `token=${token}`
            }
        );

        // Assert
        expect(response.status).toBe(200);
        expect(response.data.firstname).toBe(updatedBooking.firstname);
        expect(response.data.lastname).toBe(updatedBooking.lastname);
        expect(response.data.totalprice).toBe(updatedBooking.totalprice);
        expect(response.data.depositpaid).toBe(updatedBooking.depositpaid);
        expect(response.data.additionalneeds).toBe(updatedBooking.additionalneeds);

    });

});