const express = require('express');
const { authenticateUser } = require('../middleware/auth');
const { createTask, getTasks, getTaskById, updateTask, deleteTask } = require('../controllers/taskController');

const router = express.Router();

router.use(authenticateUser);

router.route('/')
	.post(createTask)
	.get(getTasks);

router.route('/:id')
	.get(getTaskById)
	.put(updateTask)
	.delete(deleteTask);

module.exports = router;