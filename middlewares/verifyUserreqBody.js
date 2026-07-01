const User = require("../models/user.model");
const constants = require("../utils/constants");

/**
 * Validate the request body for Signup
 */

const validateUserRequestBody = async (req, res, next) => {

    // Validate the name
    if (!req.body.name) {
        return res.status(400).send({
            message: "Failed! Bad Request. Name field is not passed or empty."
        });
    }

    // Validate the password
    if (!req.body.password) {
        return res.status(400).send({
            message: "Failed! Bad Request. Password field is not passed or empty."
        });
    }

    // Validate the userId
    if (!req.body.userId) {
        return res.status(400).send({
            message: "Failed! Bad Request. UserId field is not passed or empty."
        });
    }

    /**
     * Check if the userId is unique
     */
    const existingUser = await User.findOne({
        userId: req.body.userId
    });

    if (existingUser) {
        return res.status(400).send({
            message: "Failed! UserId is already registered."
        });
    }

    // Validate email
    if (!req.body.email) {
        return res.status(400).send({
            message: "Failed! Bad Request. Email field is not passed or empty."
        });
    }

    /**
     * Check if email is unique
     */

    const existingEmail = await User.findOne({
        email: req.body.email
    });

    if (existingEmail) {
        return res.status(400).send({
            message: "Failed! Email is already registered."
        });
    }

    /**
     * Validate userType
     */

    const possibleUserTypes = [

        constants.userTypes.customer,

        constants.userTypes.engineer,

        constants.userTypes.admin

    ];

    if (
        req.body.userType &&
        !possibleUserTypes.includes(req.body.userType)
    ) {

        return res.status(400).send({

            message: "UserType passed is invalid!"

        });

    }

    next();

};

module.exports = {

    validateUserReqBody: validateUserRequestBody

};