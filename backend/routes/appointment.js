const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const appointmentController = require("../controller/appoinmentController");
const roles = require("../middleware/roles");

// router.post("/", auth, appointmentController.createAppointment);
router.post("/", auth,roles(['patient', 'user']), appointmentController.createAppointment);
router.get("/appointment/:id", auth, appointmentController.getAppointmentById);
router.post("/update/:id", auth, appointmentController.updateAppointment);
router.delete("/delete/:id", auth, appointmentController.cancelAppointment);
router.get("/view",auth,appointmentController.getAllAppointment);
module.exports = router;