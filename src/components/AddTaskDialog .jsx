import React, { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useNavigate } from "react-router-dom"
import { createTask } from "@/services/api"

const AddTaskDialog = ( {refreshTasks} ) => {

    const navigate = useNavigate()
    const[open,setOpen] = useState(false)

    const [title,setTitle] = useState("")
    const [description,setDescription] = useState("")
    const [priority,setPriority] = useState("")
    const [status,setStatus] = useState("PENDING")
    
  const handleAddTask = async() => {
    if(!title || !description || !priority){
        alert("Please fill all the fields")
        return
    }
    try{
        const response = await createTask({
            title,
            description,
            priority,
            status
        })
        console.log("Add Task:", response)
        setOpen(false)
        
        refreshTasks()
    }
    catch(error){
        console.log(error)
    }
    console.log({
        title,
        description,
        priority,
        status
    })
  }


  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button onClick={() => setOpen(true)} className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition cursor-pointer">
          + Add Task
        </button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-md">

        <DialogHeader>
          <DialogTitle>Add New Task</DialogTitle>
          <DialogDescription>
            Fill the details to create a new task.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-3 mt-3">

          <input
            type="text"
            placeholder="Task title"
            className="border p-2 rounded"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Task description"
            className="border p-2 rounded"
            value={description}
             onChange={(e) => setDescription(e.target.value)}
          />

          <select className="border p-2 rounded"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}>
            <option value="HIGH">HIGH</option>
            <option value="MEDIUM">MEDIUM</option>
            <option value="LOW">LOW</option>
            
          </select>

          <input type="text" 
          placeholder="Status"
          className="border p-2 rounded"
          value={status}
          />

          <button
            className="bg-green-600 text-white py-2 rounded hover:bg-green-700"
            onClick={handleAddTask}
          >
            Add Task
          </button>

        </div>

      </DialogContent>
    </Dialog>
  )
}

export default AddTaskDialog