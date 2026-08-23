import ApiError from "./apiError.js";
const parseError = (error) => {

    // Duplicate Key

    if (error.code === 11000) {

        const field = Object.keys(error.keyValue)[0];

        return new ApiError(
            409,
            `${field} already exists`
        );
    }

    // Validation Error

    if (error.name === "ValidationError") {

        const errors = Object.values(error.errors).map(err => err.message);

        return new ApiError(
            400,
            "Validation Error",
            errors
        );
    }

    // Invalid ObjectId

    if (error.name === "CastError") {

        return new ApiError(
            400,
            `Invalid ${error.path}`
        );
    }

    // JWT

    if (error.name === "JsonWebTokenError") {

        return new ApiError(
            401,
            "Invalid Token"
        );
    }

    if (error.name === "TokenExpiredError") {

        return new ApiError(
            401,
            "Token Expired"
        );
    }

    // Already ApiError

    if (error instanceof ApiError) {

        return error;
    }

    // Unknown Error

    return new ApiError(
        500,
        "Internal Server Error"
    );

};

export default parseError;