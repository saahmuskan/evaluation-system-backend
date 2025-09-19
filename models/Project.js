const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const MilestoneSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    dueDate: { type: Date }
});

const ProjectSchema = new mongoose.Schema({
    title: { type: String, required: true },
    faculty: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    students: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    milestones: [MilestoneSchema],
    // This can be expanded to include rubric definitions
    rubric: [{
        criteria: String,
        maxPoints: Number
    }]
});

module.exports = mongoose.model('Project', ProjectSchema);