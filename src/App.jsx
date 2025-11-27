import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './Home'
import Login from './Login'
import Admin from './Admin'
import Add from './Add'
import { ToastContainer } from 'react-toastify'
import AllRooms from './AllRooms'
import RoomDetails from './RoomDetails'
import BookRoom from './BookRoom'

function App() {
  

  return (
    <>
        <ToastContainer
        position="top-center"
        autoClose={5000}
        closeOnClick={false}
        theme="colored"
      />
     <Routes>
        <Route path={"/"} element={<Home/>} />
        <Route path={"/login"} element={<Login/>} />
          <Route path={"/admin"} element={<Admin/>} />
           <Route path={"/add"} element={<Add/>} />
            <Route path={"/all"} element={<AllRooms/>} />
             <Route path={"/rooms/:id"} element={<RoomDetails/>} />
                 <Route path={"/booking/:id"} element={<BookRoom/>} />
     </Routes>
 
    </>
  )
}

export default App
