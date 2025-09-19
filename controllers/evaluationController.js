const Evaluation = require('../models/Evaluation');
const Submission = require('../models/Submission');

// Corresponds to Features 1.2 & 1.3
exports.createEvaluation = async (req, res) => {
    try {
        const { feedback, rubricScores, finalGrade } = req.body;
        const submissionId = req.params.submissionId;
        const facultyId = req.user.id; // From auth middleware

        const submission = await Submission.findById(submissionId);
        if (!submission) {
            return res.status(404).json({ msg: 'Submission not found' });
        }

        // Create new evaluation
        const newEvaluation = new Evaluation({
            submission: submissionId,
            faculty: facultyId,
            student: submission.student,
            feedback,
            rubricScores,
            finalGrade
        });

        const evaluation = await newEvaluation.save();
        res.json(evaluation); // Send back the created evaluation

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};