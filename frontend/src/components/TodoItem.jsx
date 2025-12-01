import React from "react";
import {X} from 'lucide-react';
import {motion, AnimatePresence} from "framer-motion";

function TodoItem({todos, onRemoveTodo, onCheckTodo}) {
    const activeTodos = todos.filter(todo => !todo.isComplete)
    const completedTodos = todos.filter(todo => todo.isComplete)

    return (
        <div className='my-16 flex flex-col'>

            {activeTodos.length > 0 && <h2 className='task-title'>Active Tasks</h2>}

            <AnimatePresence mode="wait">
                {
                    activeTodos.map((value) => (
                        <motion.div
                            key={value._id}
                            layoutId={value._id}
                            className={"todo-card " + (value.optimistic ? "opacity-70 pointer-events-none" : "")}
                            initial={{opacity: 0, y: -10}}
                            animate={{opacity: 1, y: 0}}
                            exit={{opacity: 0, y: 10}}
                            transition= {{duration: 0.2}}>
                            <input type="checkbox" checked={value.isComplete} id={value._id} name='task'
                                   onChange={(event) => {
                                       onCheckTodo(value._id, event.target.checked)
                                   }} className='checkbox'/>
                            <label className='text-slate-200 text-lg' htmlFor={value._id}>{value.todo}</label>
                            <button className='cursor-pointer' onClick={() => onRemoveTodo(value._id)}>
                                <X className='text-slate-300' size={32} strokeWidth={2}/>
                            </button>
                        </motion.div>
                    ))
                }
            </AnimatePresence>

            {completedTodos.length > 0 && <h2 className='task-title'>Completed Tasks</h2>}
            <AnimatePresence mode="wait">
                {
                    completedTodos.map((value) => (
                        <motion.div
                            key={value._id}
                            layoutId={value._id}
                            className="todo-card-complete"
                            initial={{opacity: 0, y: -10}}
                            animate={{opacity: 1, y: 0}}
                            exit={{opacity: 0, y: 10}}
                            transition={{duration: 0.2}}>
                            <input type="checkbox" checked={value.isComplete} id={value._id} name='task'
                                   onChange={(event) => {
                                       onCheckTodo(value._id, event.target.checked)
                                   }} className='checkbox'/>
                            <label className='text-white text-lg' htmlFor={value._id}>{value.todo}</label>
                            <button className='cursor-pointer' onClick={() => onRemoveTodo(value._id)}>
                                <X className='text-slate-300' size={32} strokeWidth={2}/>
                            </button>
                        </motion.div>
                    ))
                }
            </AnimatePresence>
        </div>
    );
}

export default TodoItem;