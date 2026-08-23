import User from "../models/user.model.js";
import ApiError from "../../utils/apiError.js";
import { verifyAccessToken } from "../repositories/token.sevice.js";

const authenticate = async (req, res, next) => {
    const token = req.cookies.token;

    if (!token) {
        return next(new ApiError(401, "Authentication required"));
    }

    const payload = verifyAccessToken(token);

    const user = await User.findById(payload.userId).select("-password");

    if (!user) {
        return next(new ApiError(401, "User not found"));
    }

    if (!user.isActive) {
        return next(new ApiError(403, "Account is disabled"));
    }

    if (payload.tokenVersion !== user.tokenVersion) {
        return next(new ApiError(401, "Session expired. Please login again."));
    }

    req.user = user;

    next();
};

export default authenticate;