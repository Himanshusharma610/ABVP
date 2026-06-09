const { PrismaClient } = require("@prisma/client");
const { generateTicketId } = require("../utils/ticketGenerator");

const prisma = new PrismaClient();

/**
 * POST /api/complaints
 * Submit a new complaint (public)
 */
async function createComplaint(req, res, next) {
  try {
    const { title, description, category, isAnonymous, studentId } = req.body;

    // Generate a unique ticket ID with collision retry
    let ticketId;
    let isUnique = false;
    let attempts = 0;

    while (!isUnique && attempts < 10) {
      ticketId = generateTicketId();
      const existing = await prisma.complaint.findUnique({
        where: { ticketId },
      });
      if (!existing) isUnique = true;
      attempts++;
    }

    if (!isUnique) {
      return res.status(500).json({
        success: false,
        message: "Failed to generate unique ticket ID. Please try again.",
      });
    }

    const complaint = await prisma.complaint.create({
      data: {
        ticketId,
        title,
        description,
        category,
        isAnonymous: isAnonymous || false,
        studentId: isAnonymous ? null : studentId || null,
      },
    });

    res.status(201).json({
      success: true,
      message: "Complaint submitted successfully",
      data: {
        ticketId: complaint.ticketId,
        id: complaint.id,
        status: complaint.status,
        createdAt: complaint.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/complaints/track/:ticketId
 * Track a complaint by ticket ID (public)
 */
async function trackComplaint(req, res, next) {
  try {
    const { ticketId } = req.params;

    const complaint = await prisma.complaint.findUnique({
      where: { ticketId: ticketId.toUpperCase() },
      select: {
        ticketId: true,
        title: true,
        category: true,
        status: true,
        adminRemark: true,
        createdAt: true,
        updatedAt: true,
        // Don't expose student info in public tracking
      },
    });

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: "No complaint found with this ticket ID.",
      });
    }

    res.json({
      success: true,
      data: complaint,
    });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/complaints
 * List all complaints with filters (admin only)
 */
async function getAllComplaints(req, res, next) {
  try {
    const {
      status,
      category,
      startDate,
      endDate,
      search,
      page = 1,
      limit = 20,
      sortBy = "createdAt",
      sortOrder = "desc",
    } = req.query;

    // Build filter conditions
    const where = {};

    if (status) where.status = status;
    if (category) where.category = category;

    if (startDate || endDate) {
      where.createdAt = {};
      if (startDate) where.createdAt.gte = new Date(startDate);
      if (endDate) where.createdAt.lte = new Date(endDate);
    }

    if (search) {
      where.OR = [
        { title: { contains: search, mode: "insensitive" } },
        { ticketId: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
      ];
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [complaints, total] = await Promise.all([
      prisma.complaint.findMany({
        where,
        orderBy: { [sortBy]: sortOrder },
        skip,
        take: parseInt(limit),
      }),
      prisma.complaint.count({ where }),
    ]);

    res.json({
      success: true,
      data: complaints,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/complaints/stats
 * Get dashboard statistics (admin only)
 */
async function getStats(req, res, next) {
  try {
    const [total, pending, underReview, resolved, rejected, byCategory] =
      await Promise.all([
        prisma.complaint.count(),
        prisma.complaint.count({ where: { status: "PENDING" } }),
        prisma.complaint.count({ where: { status: "UNDER_REVIEW" } }),
        prisma.complaint.count({ where: { status: "RESOLVED" } }),
        prisma.complaint.count({ where: { status: "REJECTED" } }),
        prisma.complaint.groupBy({
          by: ["category"],
          _count: { category: true },
        }),
      ]);

    res.json({
      success: true,
      data: {
        total,
        pending,
        underReview,
        resolved,
        rejected,
        byCategory: byCategory.map((item) => ({
          category: item.category,
          count: item._count.category,
        })),
      },
    });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/complaints/:id
 * Get full complaint details (admin only)
 */
async function getComplaintById(req, res, next) {
  try {
    const { id } = req.params;

    const complaint = await prisma.complaint.findUnique({
      where: { id },
    });

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: "Complaint not found.",
      });
    }

    res.json({
      success: true,
      data: complaint,
    });
  } catch (error) {
    next(error);
  }
}

/**
 * PUT /api/complaints/:id/status
 * Update complaint status and add admin remark (admin only)
 */
async function updateComplaintStatus(req, res, next) {
  try {
    const { id } = req.params;
    const { status, adminRemark } = req.body;

    // Verify complaint exists
    const existing = await prisma.complaint.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: "Complaint not found.",
      });
    }

    const updated = await prisma.complaint.update({
      where: { id },
      data: {
        status,
        adminRemark: adminRemark || existing.adminRemark,
      },
    });

    res.json({
      success: true,
      message: "Complaint status updated successfully",
      data: updated,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  createComplaint,
  trackComplaint,
  getAllComplaints,
  getStats,
  getComplaintById,
  updateComplaintStatus,
};
