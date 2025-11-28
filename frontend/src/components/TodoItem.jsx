import React from "react";

function TodoItem() {
    return (
        <div className='my-10 flex flex-col'>
            <div className='flex bg-white p-3 mb-10 max-w-screen-lg'>
                <input className='accent-slate-950' type="checkbox" name='task' id='task' />
                <label htmlFor='task' className='text-slate-950 text-lg font-semibold mx-5'>This is task 1</label>
            </div>
        </div>
    );
}

export default TodoItem;