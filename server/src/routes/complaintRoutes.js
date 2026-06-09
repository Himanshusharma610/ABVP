const express = require("express");
const router = express.Router();
const {
  createComplaint,
  trackComplaint,
  getAllComplaints,
  getStats,
  getComplaintById,
  updateComplaintStatus,
} = require("../controllers/complaintController");
const { authMiddleware } = require("../middleware/authMiddleware");
const {
  validateComplaint,
  validateStatusUpdate,
} = require("../middleware/validation");

// ── Public Routes ──────────────────────────────────────
// Submit a complaint (students)
router.post("/", validateComplaint, createComplaint);

// Track a complaint by ticket ID (students)
router.get("/track/:ticketId", trackComplaint);

// ── Admin Routes (protected) ──────────────────────────
// Get dashboard statistics
router.get("/stats", authMiddleware, getStats);

// Get all complaints with filters
router.get("/", authMiddleware, getAllComplaints);

// Get a single complaint by ID
router.get("/:id", authMiddleware, getComplaintById);

// Update complaint status
router.put("/:id/status", authMiddleware, validateStatusUpdate, updateComplaintStatus);

module.exports = router;
