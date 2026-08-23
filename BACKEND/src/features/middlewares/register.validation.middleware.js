import { body, validationResult } from "express-validator";
import ApiError from "../../utils/apiError.js";

// Validation rules matching your Mongoose Schema limits
export const registerValidationRules = () => {
  return [
    body("fullName")
      .trim()
      .notEmpty().withMessage("Full name is required")
      .isLength({ min: 3 }).withMessage("Name must be at least 3 characters long")
      .isLength({ max: 50 }).withMessage("Name cannot exceed 50 characters"),

    body("email")
      .trim()
      .notEmpty().withMessage("Email is required")
      .isEmail().withMessage("Please enter a valid email address")
      .normalizeEmail(),

    body("password")
      .notEmpty().withMessage("Password is required")
      .isLength({ min: 8 }).withMessage("Password must be at least 8 characters long")
      .custom((value) => {
        const hasUppercase = /[A-Z]/.test(value);
        const hasLowercase = /[a-z]/.test(value);
        const hasNumber = /[0-9]/.test(value);
        const hasSpecial = /[\W]/.test(value);
        
        if (!hasUppercase || !hasLowercase || !hasNumber || !hasSpecial) {
          throw new Error("Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character");
        }
        return true;
      }),

    body("role")
      .optional()
      .isIn(["student", "instructor"]).withMessage("Invalid role type"),

    ];
};

// Middleware to catch validation errors and halt the request
export const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    throw new ApiError(
      400,
      "Validation failed",
      errors.array()
    );
  }

  next();
};
