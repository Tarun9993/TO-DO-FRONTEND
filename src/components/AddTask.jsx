import React from 'react'
import AddTaskDialog from './AddTaskDialog '

const AddTask = () => {
    const handleAddTask = () => {
        <AddTaskDialog />
    }
  return (
    <div>
      <button className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition cursor-pointer" onClick={handleAddTask}>
        + Add Task
      </button>
      
    </div>
  )
}

export default AddTask
