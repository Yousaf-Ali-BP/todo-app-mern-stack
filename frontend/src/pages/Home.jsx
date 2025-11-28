//import {useState,useEffect} from "react";
//import axiosClient from "../api/axiosClient.js";
import TodoSheet from '../components/TodoSheet.jsx'
import TodoItem from '../components/TodoItem.jsx'

function Home() {
    return (
        <div className='w-full max-w-lg px-5'>
                <TodoSheet />
                <TodoItem />
        </div>

    );
}

export default Home;
