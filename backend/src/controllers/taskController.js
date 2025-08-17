const Task = require('../models/Task');

function buildTaskQuery(userId, query) {
	const filter = { user: userId };
	if (query.subject) filter.subject = query.subject;
	if (query.priority) filter.priority = query.priority;
	if (query.status) filter.status = query.status;
	if (query.tags) {
		const tagsArray = Array.isArray(query.tags) ? query.tags : String(query.tags).split(',');
		filter.tags = { $all: tagsArray.map(t => t.trim()).filter(Boolean) };
	}
	if (query.search) {
		const regex = new RegExp(query.search, 'i');
		filter.$or = [{ title: regex }, { description: regex }, { subject: regex }, { tags: regex }];
	}
	return filter;
}

async function createTask(req, res) {
	try {
		const data = { ...req.body, user: req.user.id };
		const task = await Task.create(data);
		return res.status(201).json({ task });
	} catch (error) {
		return res.status(500).json({ message: error.message });
	}
}

async function getTasks(req, res) {
	try {
		const { page = 1, limit = 20, sortBy = 'createdAt', sortOrder = 'desc' } = req.query;
		const filter = buildTaskQuery(req.user.id, req.query);
		const skip = (Number(page) - 1) * Number(limit);
		const sort = { [sortBy]: sortOrder === 'asc' ? 1 : -1 };
		const [tasks, total] = await Promise.all([
			Task.find(filter).sort(sort).skip(skip).limit(Number(limit)),
			Task.countDocuments(filter),
		]);
		return res.json({ tasks, total, page: Number(page), pageSize: Number(limit) });
	} catch (error) {
		return res.status(500).json({ message: error.message });
	}
}

async function getTaskById(req, res) {
	try {
		const task = await Task.findOne({ _id: req.params.id, user: req.user.id });
		if (!task) return res.status(404).json({ message: 'Task not found' });
		return res.json({ task });
	} catch (error) {
		return res.status(500).json({ message: error.message });
	}
}

async function updateTask(req, res) {
	try {
		const updated = await Task.findOneAndUpdate(
			{ _id: req.params.id, user: req.user.id },
			{ $set: req.body },
			{ new: true }
		);
		if (!updated) return res.status(404).json({ message: 'Task not found' });
		return res.json({ task: updated });
	} catch (error) {
		return res.status(500).json({ message: error.message });
	}
}

async function deleteTask(req, res) {
	try {
		const deleted = await Task.findOneAndDelete({ _id: req.params.id, user: req.user.id });
		if (!deleted) return res.status(404).json({ message: 'Task not found' });
		return res.json({ success: true });
	} catch (error) {
		return res.status(500).json({ message: error.message });
	}
}

module.exports = { createTask, getTasks, getTaskById, updateTask, deleteTask };