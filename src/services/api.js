import axios from "axios"
import axiosInstance from "./axiosInstance"
const API_URL = "http://localhost:8080"

export const registerUser = async (data) =>{
    const response = await axios.post(`${API_URL}/auth/register`,data,{
        headers:{
            "Content-Type" : "application/json"
        }
    })
        
    return response.data
}

export const loginUser = async (data) =>{
    const response = await axios.post(`${API_URL}/auth/login`,data,{
        headers:{
            "Content-Type" : "application/json"
        }
    })
    return response.data
}

export const getTasks = async () => {
    const response = await axiosInstance.get(`${API_URL}/tasks/getall`)
    return response.data
}

export const createTask = async (data) => {
    const response = await axiosInstance.post(`${API_URL}/tasks/add`,data)
    return response.data
}

export const updateTask = async (id,data) => {
    const response = await axiosInstance.put(`${API_URL}/tasks/update/${id}`,data)
    return response.data
}

export const updateStatus = async (id,newStatus) =>{
    const response = await axiosInstance.patch(`${API_URL}/tasks/updatestatus/${id}`,{status:newStatus})
    return response.data
}
export const deleteTask = async (id) => {
    const response = await axiosInstance.delete(`${API_URL}/tasks/delete/${id}`)
    return response.data
}