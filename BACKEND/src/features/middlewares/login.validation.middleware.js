// ✅ CRITICAL FIX: Ensure 'body' and 'validationResult' are imported
import { body, validationResult } from "express-validator";
import ApiError from "../../utils/apiError.js";

export const loginValidator = [
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Please enter a valid email address")
    .normalizeEmail(),

  body("password")
    .notEmpty()
    .withMessage("Password is required"),
];

export const loginValidate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return next(
      new ApiError(
        400,
        "Validation failed",
        errors.array()
      )
    );
  }

  next();
};