import React from "react";

function TodoSheet() {
    return (
        <div className='flex flex-col justify-center items-center mb-5'>
            <h1 className='text-white text-3xl font-bold my-14 underline underline-offset-8 decoration-dashed'>My Todo
                List</h1>
            <div className='w-full max-w-md flex items-center justify-between gap-3 outline-2 outline-white outline-offset-2 outline-dashed rounded-3xl py-3 px-5'>
                <input
                    className='flex-1 min-w-0 w-full text-white text-lg outline-none placeholder:italic placeholder:text-lg placeholder:text-white placeholder:opacity-30'
                    type="text" placeholder='Add a new task...'/>
                <button className='shrink-0'>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5}
                         stroke="currentColor" className="size-6 text-white">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15"/>
                    </svg>
                </button>
            </div>
        </div>
    );
}

export default TodoSheet;