const { body, param, validationResult } = require("express-validator");

/**
 * Returns validation errors as a formatted response
 */
function handleValidationErrors(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: errors.array().map((err) => ({
        field: err.path,
        message: err.msg,
      })),
    });
  }
  next();
}

/**
 * Validation rules for creating a complaint
 */
const validateComplaint = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Title is required")
    .isLength({ min: 5, max: 255 })
    .withMessage("Title must be between 5 and 255 characters"),
  body("description")
    .trim()
    .notEmpty()
    .withMessage("Description is required")
    .isLength({ min: 20 })
    .withMessage("Description must be at least 20 characters"),
  body("category")
    .notEmpty()
    .withMessage("Category is required")
    .isIn(["ACADEMICS", "HOSTEL", "INFRASTRUCTURE", "RAGGING", "OTHER"])
    .withMessage("Invalid category"),
  body("isAnonymous")
    .optional()
    .isBoolean()
    .withMessage("isAnonymous must be a boolean"),
  body("studentId")
    .optional({ nullable: true })
    .trim()
    .isLength({ max: 50 })
    .withMessage("Student ID must not exceed 50 characters"),
  handleValidationErrors,
];

/**
 * Validation rules for updating complaint status
 */
const validateStatusUpdate = [
  body("status")
    .notEmpty()
    .withMessage("Status is required")
    .isIn(["PENDING", "UNDER_REVIEW", "RESOLVED", "REJECTED"])
    .withMessage("Invalid status"),
  body("adminRemark")
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage("Admin remark must not exceed 1000 characters"),
  handleValidationErrors,
];

/**
 * Validation rules for admin login
 */
const validateLogin = [
  body("username")
    .trim()
    .notEmpty()
    .withMessage("Username is required"),
  body("password")
    .notEmpty()
    .withMessage("Password is required"),
  handleValidationErrors,
];

module.exports = {
  validateComplaint,
  validateStatusUpdate,
  validateLogin,
};
