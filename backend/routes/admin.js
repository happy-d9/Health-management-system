const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const roles = require('../middleware/roles');
const adminController = require('../controller/adminController');

// router.post('/add-doctor', auth, roles(['admin']), adminController.addDoctorUser);
// router.post('/add', auth, roles(['admin']), adminController.addDoctor);
// router.get('/doctors', auth, roles(['admin']), adminController.getAllDoctors);
// router.get('/stats', auth, roles(['admin']), adminController.getStats);

router.post('/add-doctor', auth, roles(['admin']), adminController.addDoctorUser);
router.get('/doctors', auth, roles(['admin']), adminController.getAllDoctors);
router.get('/stats', auth, roles(['admin']), adminController.getStats);

module.exports = router;
