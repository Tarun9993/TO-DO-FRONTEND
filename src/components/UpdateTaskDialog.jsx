import { updateTask } from '@/services/api'
import React, { useEffect, useState } from 'react'

const UpdateTaskDialog = ({ task, closeDialog, refreshTasks }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "LOW",
    status: "PENDING"
  })
  useEffect(() => {
    if(task){
        setFormData(task)
    }
  },[task])

  const handleChange = (e) => {
    setFormData({
        ...formData,
        [e.target.name] : e.target.value
    })
  }
    const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      await updateTask(task.id, formData)
      refreshTasks()
      closeDialog()
    } catch (error) {
      console.log(error)
    }
  }

  return (
     <div className="fixed inset-0 flex items-center justify-center bg-black/30">

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow w-96 flex flex-col gap-3"
      >

        <h2 className="text-xl font-semibold">Update Task</h2>

        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <select
          name="priority"
          value={formData.priority}
          onChange={handleChange}
          className="border p-2 rounded"
        >
          <option value="LOW">LOW</option>
          <option value="MEDIUM">MEDIUM</option>
          <option value="HIGH">HIGH</option>
        </select>

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="border p-2 rounded"
        >
          <option value="PENDING">PENDING</option>
          <option value="COMPLETED">COMPLETED</option>
        </select>

        <div className="flex gap-2 mt-2">

          <button
            type="submit"
            className="bg-blue-500 text-white px-3 py-1 rounded cursor-pointer"
          >
            Update
          </button>

          <button
            type="button"
            onClick={closeDialog}
            className="bg-gray-400 px-3 py-1 rounded cursor-pointer"
          >
            Cancel
          </button>

        </div>

      </form>

    </div>
  )
}

export default UpdateTaskDialog
