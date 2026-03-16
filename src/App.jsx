import React from 'react'
import NavBar from './components/NavBar'

import { Route, Routes } from 'react-router-dom'
import Register from './components/Register'
import Login from './components/Login'
import DashBoard from './pages/DashBoard'
import ProtectedRoute from './components/ProtectedRoute'

const App = () => {
  return (
    <div className="bg-slate-300 min-h-screen flex flex-col">
      <NavBar />
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />

        <Route path="/dashboard"
         element={
          <ProtectedRoute>
            <DashBoard />
          </ProtectedRoute>
         } />
     </Routes>
    </div>
  )
}

export default App
