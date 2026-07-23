const apiClient = require('./ApiClient');

async function createBooking(bookingData) {
    const response = await apiClient.post('/booking', bookingData);
    return response.data;
}

async function getBooking(bookingId) {
    const response = await apiClient.get(`/booking/${bookingId}`);
    return response.data;
}

async function updateBooking(bookingId, bookingData, token) {
    const response = await apiClient.put(
        `/booking/${bookingId}`,
        bookingData,
        {
            Cookie: `token=${token}`
        }
    );

    return response.data;
}

async function patchBooking(bookingId, partialData, token) {
    const response = await apiClient.patch(
        `/booking/${bookingId}`,
        partialData,
        {
            Cookie: `token=${token}`
        }
    );

    return response.data;
}

async function deleteBooking(bookingId, token) {
    return apiClient.delete(
        `/booking/${bookingId}`,
        {
            Cookie: `token=${token}`
        }
    );
}

module.exports = {
    createBooking,
    getBooking,
    updateBooking,
    patchBooking,
    deleteBooking
};