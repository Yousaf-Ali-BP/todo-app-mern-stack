import Todo from "../models/Todo.js"

//GET ALL TODOS
const getTodos = async (req, res) => {
    try {
        const todos = await Todo.find({userId:req.user._id}).sort({createdAt:-1});
        res.status(200).json(todos)
    } catch (err) {
        res.status(500).json({message: 'Error : 500'})
    }
}

//CREATE TODO
const createTodo = async (req, res) => {
    try {
        const data = req.body;
        const newTodo = await Todo.create({
            todo:data.todo,
            isComplete:data.isComplete,
            userId:req.user._id
        })
        res.status(201).json(newTodo)
    } catch (err) {
        res.status(400).json({message: 'Invalid Credentials', err})
    }
}

//UPDATE TODO
const updateTodo = async (req, res) => {
    try {
        const id = req.params.id
        const updateTodo = await Todo.findByIdAndUpdate(
            id,
            req.body,
            {new:true}
        )
        res.status(200).json(updateTodo)
    } catch (err) {
        res.status(400).json({message: 'Update Failed'})
    }
}

//DELETE TODO
const deleteTodo = async (req, res) => {
    try {
        const {id} = req.params
        await Todo.findByIdAndDelete(id)
        res.status(200).json({message: 'Todo Deleted'})
    } catch (err) {
        res.status(400).json({message: 'Delete Failed'})
    }
}

export default {
    getTodos,
    createTodo,
    updateTodo,
    deleteTodo,
}