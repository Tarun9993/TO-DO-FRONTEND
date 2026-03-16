import React, { useState } from 'react'
import Login from './Login'
import { useNavigate } from 'react-router-dom'
import { registerUser } from '../services/api'

const Register = () => {
  const[username,setUsername] = useState("")
  const[email,setEmail] = useState("")
  const[password,setPassword] = useState("")

  const navigate = useNavigate()
  const handleRegister = async() =>{

    if(!username || !email || !password){
      alert("Please fill all the fields")
      return
    }

    try{
      const response = await registerUser({
      "username":username,
      "email":email,
      "password" : password
     })
     console.log("Registration successful:", response)
     navigate("/login")
    }
    catch(error){
      console.log("Registration failed:", error)
    }
    
  }

  const handleLogin = () => {
    navigate("/login")
  }
  return (
    <div className="flex justify-center items-center flex-1">
  <div className="flex flex-col bg-white p-6 rounded-lg shadow-md w-80">

    <input
      type="text"
      name="name"
      placeholder="Enter your name"
      className="p-2 mb-3 border rounded font-semibold"
      value={username}
      onChange={(e) => setUsername(e.target.value)}
    />

    <input
      type="email"
      name="email"
      placeholder="Enter your email"
      className="p-2 mb-3 border rounded font-semibold"
      value={email}
       onChange={(e) => setEmail(e.target.value)}
    />

    <input
      type="password"
      name="password"
      placeholder="Enter your password"
      className="p-2 mb-4 border rounded font-semibold"
      value={password}
       onChange={(e) => setPassword(e.target.value)}
    />

    <button className="bg-blue-600 text-white font-bold cursor-pointer p-2 rounded hover:bg-blue-700"
    onClick={handleRegister}>
      Register
    </button>

    <p className='p-1 mt-3 text-sm text-neutral-700'>Do u have an account ?<span className='text-blue-700 cursor-pointer mx-2'  onClick={handleLogin}>Login</span></p>
  </div>
</div>
  )
}

export default Register
