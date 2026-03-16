import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginUser } from '../services/api'

const Login = () => {
  const navigate = useNavigate()

  const[username,setUserName] = useState("")
  const[password,setPassword] = useState("")

  const handleLogin =async () =>{
    if(!username || !password){
      alert("Please fill all the fields")
      return
    }
    try{
      const response = await loginUser ({
      "username":username,
      "password" : password
      })
      console.log("Login successful:", response)
      localStorage.setItem("token",response.token)
      localStorage.setItem("username",response.username)
      navigate("/dashboard")
    }catch(error){
      console.log("Login failed:", error.response?.data || error.message)
    }
  }
  const handleRegister = () => {
    navigate("/")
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
      onChange={(e) => setUserName(e.target.value)}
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
    onClick={handleLogin}>
      Login
    </button>

    <p className='p-1 mt-3 text-sm text-neutral-700'>Do u not have an account ?<span className='text-blue-700 cursor-pointer mx-2' onClick={handleRegister}>Register</span></p>

  </div>
</div>
  )
}

export default Login
