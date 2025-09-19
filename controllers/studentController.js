const Evaluation = require('../models/Evaluation');

// Corresponds to Features 2.1 & 2.2
exports.getMyEvaluations = async (req, res) => {
    try {
        // req.user.id is the logged-in student's ID from the JWT token
        const evaluations = await Evaluation.find({ student: req.user.id })
            .populate('submission', ['milestone']) // Get milestone title from submission
            .sort({ createdAt: -1 }); // Show most recent first

        res.json(evaluations);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};