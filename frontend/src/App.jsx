import React from "react";
import {Routes, Route} from "react-router-dom";
import './App.css'
import MainLayout from "./layout/MainLayout.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";


function App() {
    return (
        <div className='flex w-full justify-center'>
            <MainLayout>
                <Routes>
                    <Route path='/login' element={<Login />} />
                    <Route path='/' element={<Home/>}/>
                </Routes>
            </MainLayout>

        </div>
    );
}

export default App;