const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const userRouter = require('./routers/user');
const todoRouter = require('./routers/todo'); // ✅ Import todo router
const { update } = require('./controllers/todo');
const { deleteTodo } = require('./controllers/todo'); // ✅ Import delete handler
const cookieParser = require('cookie-parser');
// const bodyParser = require('body-parser'); // ✅ Capitalized to match usage

dotenv.config();
connectDB();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Routes
app.use('/api/users', userRouter);
app.use('/api/todos', todoRouter);
app.use('/api/todos/update/:id', update); // ✅ Use todo router
app.use('/api/todos/delete/:id', deleteTodo); // ✅ Use todo router

// Start server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
