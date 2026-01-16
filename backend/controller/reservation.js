const Reservation = require("../models/reservationSchema");
const {ErrorHandler} = require("../error/error");

const sendReservation = async (req, res, next) => {
    const { firstName, lastName, email, phone, date, time } = req.body;
    console.log(req.body);

    if (!firstName || !lastName || !email || !phone || !date || !time) {
    return next(new ErrorHandler("Please fill full reservation form!", 400));
    }

    try {
        const result = await Reservation.create({
            firstName,
            lastName,
            email,
            phone,
            date,
            time,
        });

        res.status(200).json({
            success: true,
            message: "Reservation Sent Successfully!",
        });

    } catch (error) {
        if (error.name === "ValidationError") {
            const validationError = Object.values(error.errors).map(
                (err) => err.message
            );
        return next(new ErrorHandler(validationError.join(", "), 400));
        }

        return next(error);
    }
    
};

module.exports = { sendReservation };
