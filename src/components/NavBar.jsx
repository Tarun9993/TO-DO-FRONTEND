import React from 'react'
import { useNavigate } from 'react-router-dom'

const NavBar = () => {

  const navigate = useNavigate()
  const username = localStorage.getItem("username")

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("username")
    navigate("/login")
    window.location.reload()
  }

  return (
    <nav className='bg-slate-900 py-5 px-5 md:px-16 flex justify-between items-center'>
      
      <div>
        <h1 className='text-white text-xl cursor-pointer font-bold'>
          TO-DO-APP
        </h1>
      </div>

      <div>
        {username ? (
          <>
            <span className='text-gray-300 mx-4 font-medium'>
              Welcome, {username}
            </span>
            <button
              className='border py-2 px-7 rounded-xl cursor-pointer text-white font-bold'
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        ) : (
          <button
            className='border py-2 px-7 rounded-xl cursor-pointer text-white font-bold'
            onClick={() => navigate("/login")}
          >
            Login
          </button>
        )}
      </div>

    </nav>
  )
}

export default NavBar