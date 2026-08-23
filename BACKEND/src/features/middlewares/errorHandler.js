import logger from "../../config/logger.js";
import ApiError from "../../utils/apiError.js";
import mongoose from "mongoose";

const errorHandler = (err, req, res, next) => {
    
    logger.error(err);
    let error = err;

    if (!(error instanceof ApiError)) {

        error = new ApiError(
            500,
            error.message || "Internal Server Error"
        );
    }
    if (err instanceof mongoose.Error.ValidationError) {
            return res.status(422).json({
                errors: Object.values(err.errors).map(e => e.message),
            });
        }

    return res.status(error.statusCode).json({
        success: false,
        statusCode: error.statusCode,
        message: error.message,
        errors: error.errors
    });

};

export default errorHandler;