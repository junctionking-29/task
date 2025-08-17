const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
	{
		user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
		title: { type: String, required: true, trim: true },
		description: { type: String, default: '' },
		subject: { type: String, default: '', index: true },
		tags: { type: [String], default: [], index: true },
		priority: { type: String, enum: ['High', 'Medium', 'Low'], default: 'Medium', index: true },
		status: { type: String, enum: ['To Learn', 'Learning', 'Completed', 'To Revise'], default: 'To Learn', index: true },
		dueDate: { type: Date },
		revisionDates: { type: [Date], default: [] },
	},
	{ timestamps: true }
);

module.exports = mongoose.model('Task', taskSchema);