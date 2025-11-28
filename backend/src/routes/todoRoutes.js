import express from 'express'
const router = express.Router();
import todoController from '../controllers/todoController.js'

//GET ALL TODO'S
router.get('/', todoController.getTodos);

//CREATE NEW TODO
router.post('/', todoController.createTodo);

//UPDATE TODO
router.put('/:id', todoController.updateTodo);

//DELETE TODO
router.delete('/:id', todoController.deleteTodo);

export default router;