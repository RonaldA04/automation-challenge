const {
    createBooking,
    getBooking,
    updateBooking,
    patchBooking,
    deleteBooking
} = require('../utils/BookingHelper');

const { getToken } = require('../utils/AuthHelper');
const bookingData = require('../data/booking.json');

describe('Booking API', () => {

    let token;
    let bookingId;

    beforeAll(async () => {
        token = await getToken();
    });

    test('Debe crear una reserva', async () => {

        // Act
        const booking = await createBooking(bookingData);

        // Guardar ID para los siguientes tests
        bookingId = booking.bookingid;

        // Assert
        expect(booking.bookingid).toBeDefined();

        expect(booking.booking.firstname).toBe(bookingData.firstname);
        expect(booking.booking.lastname).toBe(bookingData.lastname);
        expect(booking.booking.totalprice).toBe(bookingData.totalprice);
        expect(booking.booking.depositpaid).toBe(bookingData.depositpaid);
        expect(booking.booking.additionalneeds).toBe(bookingData.additionalneeds);

    });

    test('Debe consultar la reserva creada', async () => {

        const booking = await getBooking(bookingId);

        expect(booking.firstname).toBe(bookingData.firstname);
        expect(booking.lastname).toBe(bookingData.lastname);
        expect(booking.totalprice).toBe(bookingData.totalprice);
        expect(booking.depositpaid).toBe(bookingData.depositpaid);
        expect(booking.additionalneeds).toBe(bookingData.additionalneeds);

    });

    test('Debe actualizar la reserva', async () => {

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

        const booking = await updateBooking(
            bookingId,
            updatedBooking,
            token
        );

        expect(booking.firstname).toBe(updatedBooking.firstname);
        expect(booking.lastname).toBe(updatedBooking.lastname);
        expect(booking.totalprice).toBe(updatedBooking.totalprice);
        expect(booking.depositpaid).toBe(updatedBooking.depositpaid);
        expect(booking.additionalneeds).toBe(updatedBooking.additionalneeds);

    });

    test('Debe actualizar parcialmente la reserva', async () => {

        const partialUpdate = {
            firstname: "Ronald PATCH",
            additionalneeds: "Dinner"
        };

        const booking = await patchBooking(
            bookingId,
            partialUpdate,
            token
        );

        expect(booking.firstname).toBe(partialUpdate.firstname);
        expect(booking.additionalneeds).toBe(partialUpdate.additionalneeds);

    });

    test('Debe eliminar la reserva', async () => {

        const response = await deleteBooking(
            bookingId,
            token
        );

        expect(response.status).toBe(201);

    });

    test('No debe encontrar una reserva eliminada', async () => {

        try {

            await getBooking(bookingId);

            fail('La reserva aún existe.');

        } catch (error) {

            expect(error.response.status).toBe(404);

        }

    });

});