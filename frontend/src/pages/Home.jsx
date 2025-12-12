import {useState, useEffect,useOptimistic} from "react";
import axiosClient from "../api/axiosClient.js";
import TodoSheet from '../components/TodoSheet.jsx'
import TodoItem from '../components/TodoItem.jsx'

function Home() {
    const [todos, setTodos] = useState([])
    const [optimisticTodo] = useOptimistic(
        todos,
        (currentTodos)=>{
            return currentTodos

        }
    )

    //FETCH ALL TODO'S
    useEffect(() => {
        const fetchTodos = async () => {
            const res = await axiosClient.get('/todos/')
            setTodos(res.data)
        }
        fetchTodos()
    }, [])

    //ADD TODO
    const addTodo = async (value) => {
        const res = await axiosClient.post('/todos/', {
            todo: value.todo,
            isComplete: false
        })
        const savedTodo = res.data
        setTodos(prev => [...prev, savedTodo]);
    };


    //UPDATE TODO
    const updateTodo = async (todoId, status) => {
        const res=await axiosClient.put(`/todos/${todoId}`, {isComplete: status})
        const savedTodo = res.data
        setTodos((prev) =>
            prev.map((todo) => todo._id === todoId ? savedTodo : todo)
        )
    }

    //REMOVE TODO
    const removeTodo = async (todoId) => {
        await axiosClient.delete(`/todos/${todoId}`)
        setTodos((prev) =>prev.filter((todo)=>todo._id !== todoId))

    }

    return (
        <div className='w-full max-w-lg px-5'>
            <TodoSheet onAddTodo={addTodo}/>
            <TodoItem todos={optimisticTodo} onRemoveTodo={removeTodo} onCheckTodo={updateTodo}/>
        </div>

    );
}

export default Home;
