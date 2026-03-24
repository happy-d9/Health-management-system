const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const roles = require("../middleware/roles");
const patientController = require("../controller/patientController");

const multer = require("multer");
const path = require("path");
const fs = require("fs");

/* ===== UPLOAD FOLDER ===== */
const uploadDir = path.join(__dirname, "../public/uploads/patients");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

/* ===== MULTER CONFIG ===== */
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

router.get('/', auth, roles(['patient']), patientController.getMyAppointments);
router.post('/update', auth, roles(['patient']), patientController.bookAppointment);
router.get('/upcoming', auth, roles(['patient']), patientController.upcomingAppointment);

router.get("/profile", auth, roles(["patient"]), patientController.getProfile);

router.post(
  "/addUpdateprofile",
  auth,
  roles(["patient"]),
  upload.fields([
    { name: "profileImage", maxCount: 1 }
  ]),
  patientController.createOrUpdateProfile
);

module.exports = router;
