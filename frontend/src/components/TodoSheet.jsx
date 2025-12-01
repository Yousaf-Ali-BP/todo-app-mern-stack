import React, {useState} from "react";
import { Plus } from 'lucide-react'

function TodoSheet({onAddTodo}) {

    const [todo, setTodo] = useState('')

    return (
        <div className='flex flex-col justify-center items-center mb-5'>
            <h1 className='todo-title'>My Todo
                List</h1>
            <div className='div-addTodo'>
                <input
                     value={todo} className='input-addTodo'
                    type="text" placeholder='Add a new task...' onChange={(event) => setTodo(event.target.value)}/>
                <button className='shrink-0 cursor-pointer'
                        onClick={()=>{
                            onAddTodo({todo})
                            setTodo('')
                        }}>
                    <Plus className='text-white' size={32} strokeWidth={2}/>
                </button>
            </div>
        </div>
    );
}

export default TodoSheet;