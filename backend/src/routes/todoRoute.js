import express from 'express'
const router = express.Router();
import todoController from '../controllers/todoController.js'
import {verifyAuth} from "../middleware/verifyAuth.js";

//GET ALL TODO'S
router.get('/',verifyAuth, todoController.getTodos);

//CREATE NEW TODO
router.post('/',verifyAuth, todoController.createTodo);

//UPDATE TODO
router.put('/:id',verifyAuth, todoController.updateTodo);

//DELETE TODO
router.delete('/:id',verifyAuth, todoController.deleteTodo);

export default router;