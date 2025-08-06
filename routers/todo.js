const express = require('express');
const { createTodo , getallTodos, update, deleteTodo} = require('../controllers/todo.js'); // ✅ Import handler
const isauthenticated = require('../middleware/authentication.js');
const router = express.Router();
router.route('/').post(isauthenticated, createTodo).get(getallTodos); // POST /api/todos
router.route('/:id').put(isauthenticated, update).delete(isauthenticated, deleteTodo); // PUT /api/todos/:id (if needed, otherwise can be removed)
module.exports = router;
 