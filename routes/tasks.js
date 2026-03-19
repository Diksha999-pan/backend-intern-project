const express = require('express');
const router = express.Router();
const {
  createTask,
  getAllTasks,
  getTask,
  updateTask,
  deleteTask
} = require('../controllers/taskController');
const { protect } = require('../middleware/auth');
const { adminOnly } = require('../middleware/roleCheck');

router.post('/',     protect, createTask);
router.get('/',      protect, getAllTasks);
router.get('/:id',   protect, getTask);
router.put('/:id',   protect, updateTask);
router.delete('/:id',protect, adminOnly, deleteTask); // admin only

module.exports = router;