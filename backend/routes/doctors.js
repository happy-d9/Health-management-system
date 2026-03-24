// const router = require("express").Router();
// const multer = require("multer");
// const path = require("path");
// const fs = require("fs");
// const doctorController = require("../controller/doctorController");
// const auth = require("../middleware/auth");
// const roles = require("../middleware/roles");

// const uploadDir = path.join(__dirname, "../public/uploads");
// if (!fs.existsSync(uploadDir)) {
//     fs.mkdirSync(uploadDir, { recursive: true });
// }

// const storage = multer.diskStorage({
//     destination: function (req, file, cb) {
//         cb(null, uploadDir);
//     },
//     filename: function (req, file, cb) {
//         cb(null, Date.now() + path.extname(file.originalname));
//     }
// });

// const upload = multer({ storage });

// router.post("/", upload.fields([
//     { name: "doctor_img", maxCount: 1 }
// ]), doctorController.createDoctor);
// router.get("/view", doctorController.getAllDoctors);
// router.post("/update/:id", upload.fields([
//     { name: "category_img", maxCount: 1 }
// ]), doctorController.updateDoctor);
// router.post(
//     "/doctor/cancel/:id",
//     auth,
//     roles(["doctor"]),
//     doctorController.doctorCancelAppointment
// );

// router.post(
//     "/doctor/complete/:id",
//     auth,
//     roles(["doctor"]),
//     doctorController.completeAppointment
// );

// router.get(
//     "/appointments",
//     auth,
//     roles(["doctor"]),
//     doctorController.myAppointments);
    
// router.post("/complete/:id", auth, roles(["doctor"]), doctorController.completeAppointment);
// router.get("/:id", doctorController.getDoctorById);

// module.exports = router;


// const router = require("express").Router();
// const multer = require("multer");
// const path = require("path");
// const fs = require("fs");
// const doctorController = require("../controller/doctorController");

// const uploadDir = path.join(__dirname, "../public/uploads");
// if (!fs.existsSync(uploadDir)) {
//     fs.mkdirSync(uploadDir, { recursive: true });
// }

// const storage = multer.diskStorage({
//     destination: function (req, file, cb) {
//         cb(null, uploadDir);
//     },
//     filename: function (req, file, cb) {
//         cb(null, Date.now() + path.extname(file.originalname));
//     }
// });

// const upload = multer({ storage });

// router.post("/", upload.fields([
//     { name: "doctor_img", maxCount: 1 }
// ]), doctorController.createDoctor);
// router.get("/view", doctorController.getAllDoctors);
// router.get("/:id", doctorController.getDoctorById);
// router.post("/update/:id", upload.fields([
//     { name: "category_img", maxCount: 1 }
// ]), doctorController.updateDoctor);

// module.exports = router;


// routes/doctorRoutes.js
const router = require("express").Router();
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const doctorController = require("../controller/doctorController");

const uploadDir = path.join(__dirname, "../public/uploads");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname)),
});

const upload = multer({ storage });

router.post(
  "/",
  upload.fields([{ name: "doctor_img", maxCount: 1 }]),
  doctorController.createDoctor
);

router.get("/view", doctorController.getAllDoctors);
router.get("/:id", doctorController.getDoctorById);

router.post(
  "/update/:id",
  upload.fields([{ name: "doctor_img", maxCount: 1 }]),
  doctorController.updateDoctor
);

module.exports = router;