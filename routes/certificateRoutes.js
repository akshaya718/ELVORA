
const express = require("express");
const router = express.Router();

const requireAuth = require("../middleware/authMiddleware");

const {
    getAllCertificates,
    addCertificate,
    updateCertificate,
    deleteCertificate
} = require("../controllers/certificateController");

// Public: visitors can view certificates
router.get("/", getAllCertificates);

// Protected: only admins can manage certificates
router.post("/", requireAuth, addCertificate);
router.put("/:id", requireAuth, updateCertificate);
router.delete("/:id", requireAuth, deleteCertificate);

module.exports = router;
