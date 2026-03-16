import React, { useEffect, useState } from 'react'
import { deleteTask, getTasks, updateStatus, updateTask } from '../services/api'
import AddTaskDialog from '@/components/AddTaskDialog '
import UpdateTaskDialog from "@/components/UpdateTaskDialog"
const DashBoard = () => {
  const [tasks, setTasks] = useState([])
  const [selectedTask, setSelectedTask] = useState(null)
  const [isUpdateDialogOpen, setIsUpdateDialogOpen] = useState(false)

    const fetchTasks = async () => {
      try{
        const response = await getTasks()
        setTasks(response)
      }catch(error){
        console.log(error)
      }
    }
  useEffect(() => {
    fetchTasks()
  },[])
  const handleDelete = async(id) => {
     const confirmDelete = window.confirm("Are you sure you want to delete this task?")

     if(!confirmDelete) return
    try{
      const response = await deleteTask(id)
      console.log("Delete Task:", response)
      fetchTasks()
    }catch(error){
      console.log(error)
    }
  }

  const handleStatusChange = async (id, newStatus) => {
    try{
      const response = await updateStatus(id, newStatus)
      console.log("Update Status:", response)
       fetchTasks()
    }
    catch(error){
      console.log(error)
    }
  }

  return (
  <div className="min-h-screen bg-gray-100 p-6">

    {/* Header */}
    <div className="max-w-5xl mx-auto mb-6 flex justify-between items-center">

      <h1 className="text-3xl font-bold text-gray-800">
        Task Dashboard
      </h1>

      <AddTaskDialog  refreshTasks={fetchTasks}/>

    </div>


    {/* Search Bar */}
    <div className="max-w-5xl mx-auto mb-6">
      <input
        type="text"
        placeholder="Search tasks..."
        className="w-full border p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>


    {/* Task List */}
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">

      {tasks.map((task) => (
        <div
  key={task.id}
  className="bg-white p-5 flex justify-between items-start rounded-lg shadow hover:shadow-lg transition border"
>

  {/* Left Side */}
  <div>
    <h2 className="text-xl font-semibold text-gray-800">
      {task.title}
    </h2>

    <p className="text-gray-600 mt-1">
      {task.description}
    </p>

    <div className="mt-2">
      <span className="font-medium">Priority: </span>

      <span
        className={`px-2 py-1 text-sm rounded ${
          task.priority === "HIGH"
            ? "bg-red-200 text-red-700"
            : task.priority === "MEDIUM"
            ? "bg-yellow-200 text-yellow-700"
            : "bg-green-200 text-green-700"
        }`}
      >
        {task.priority}
      </span>
    </div>

    <div className="mt-5 flex items-center gap-2">
      <label className="font-medium">Status:</label>

      <select
        defaultValue={task.status}
        onChange={(e) => handleStatusChange(task.id, e.target.value)}
        className="border rounded px-2 py-1 focus:ring-2 focus:ring-blue-400"
      >
        <option value="PENDING">PENDING</option>
        <option value="COMPLETED">COMPLETED</option>
      </select>
    </div>

    <p className="text-sm text-gray-400 mt-3">
      Created: {new Date(task.createdAt).toLocaleString()}
    </p>
  </div>

  <div className="flex gap-2">
    <button className="bg-green-500 px-3 py-1 text-white rounded hover:bg-green-600 cursor-pointer"
    onClick={() => {
      setSelectedTask(task)
      setIsUpdateDialogOpen(true)
    }}>
      Update
    </button>

    <button className="bg-red-500 px-3 py-1 text-white rounded hover:bg-red-600 cursor-pointer" onClick={() => handleDelete(task.id)}>
      Delete
    </button>
  </div>

</div>
      ))}

      {isUpdateDialogOpen && (
  <UpdateTaskDialog
    task={selectedTask}
    closeDialog={() => setIsUpdateDialogOpen(false)}
    refreshTasks={fetchTasks}
  />
)}

    </div>

  </div>
)
}

export default DashBoard
