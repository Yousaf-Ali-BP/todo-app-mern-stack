import mongoose from 'mongoose';

const TodoSchema = new mongoose.Schema(
    {
        todo: {
            type: String,
            required: true,
        },
        isComplete: {
            type: Boolean,
            default: false,
        },
        userId:{
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        }
    },
    {
        timestamps: true,
    }
)
const Todo = mongoose.model('Todos', TodoSchema);

export default Todo