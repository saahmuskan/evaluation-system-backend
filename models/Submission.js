const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const SubmissionSchema = new mongoose.Schema({
    project: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
    milestone: { type: String, required: true }, // Title of the milestone
    student: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    files: [{ type: String }], // URLs to submitted files
    submittedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Submission', SubmissionSchema);