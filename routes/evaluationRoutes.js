const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth'); // We'll create this next
const evaluationController = require('../controllers/evaluationController');

// Feature 1.1: Faculty views submissions for a milestone
router.get('/submissions/:milestoneId', auth, evaluationController.getSubmissionsForMilestone);

// Features 1.2 & 1.3: Faculty grades a submission and provides feedback
router.post('/submissions/:submissionId/evaluate', auth, evaluationController.createEvaluation);

// Feature 1.5: Faculty edits/updates an evaluation
router.put('/:evaluationId', auth, evaluationController.updateEvaluation);

module.exports = router;