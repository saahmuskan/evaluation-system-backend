const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const studentController = require('../controllers/studentController');

// Feature 2.1 & 2.2: Student views their feedback and evaluation history
router.get('/my-evaluations', auth, studentController.getMyEvaluations);

module.exports = router;