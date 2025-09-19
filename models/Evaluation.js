const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const EvaluationSchema = new mongoose.Schema({
    submission: { type: Schema.Types.ObjectId, ref: 'Submission', required: true },
    faculty: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    student: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    feedback: { type: String }, // For Feature 1.3
    rubricScores: [{ // For Feature 1.2
        criteria: String,
        score: Number
    }],
    finalGrade: { type: Number },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date }
});

module.exports = mongoose.model('Evaluation', EvaluationSchema);