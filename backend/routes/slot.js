const router = require("express").Router();
const slotController = require("../controller/slotController");

router.post("/create", slotController.createSlots); // admin/doctor
router.get("/", slotController.getSlotsByDoctor);   

module.exports = router;
