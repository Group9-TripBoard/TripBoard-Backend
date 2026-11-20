const getTrips = (req, res) => {
    res.status(200).json({
        message: 'Trips retrieved successfully',
        trips: []
    });
};

module.exports = {
    getTrips
};