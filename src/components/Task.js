import React from 'react'
import { useState } from 'react'
import {toast} from "react-hot-toast"

export default function Task({submitStatus, setFormDetails}) {
    
    const [count1, setCount1] = useState(0);
    const [count2, setCount2] = useState(0);

    const [formData, setFormData] = useState({
        title:"", description:""
    });

    function changeHandler(event){
        const {name,value} = event.target;
        setFormData((prev) => ({...prev, [name]:value}));

        if(name === "title") setCount1(value.length);
        if(name === "description") setCount2(value.length);
    }

    function submitHandler(event) {
        event.preventDefault();

        const task = {
            id: Date.now(),
            title: formData.title,
            description: formData.description,
            createdAt: new Date().toLocaleString()
        };

        setFormDetails(prev => [...prev, task]);

        setCount1(0);
        setCount2(0);
        setFormData({ title: "", description: "" });

        submitStatus(false);
        toast.success("Task Added");
    }


  return (
    <div className="w-full mx-auto fixed inset-0 flex items-center justify-center bg-black/70 z-10">
        <form onSubmit={submitHandler} className="bg-white w-[35%] rounded-md">
            <div className="flex justify-between border-b-2 p-4">
                <p className="font-bold text-lg">Add New Task</p>
                <p onClick={() => submitStatus(false)} className="text-lg opacity-50 font-bold cursor-pointer">x</p>
            </div>
            <div className="w-full mx-auto m-2 p-2 pl-3 pr-3 flex flex-col justify-center items-start">
                <div className="w-full">
                        <p className="font-medium">Task Title*</p>
                        <input type="text" placeholder="Enter task title..." required={true}
                        name="title" value={formData.title} onChange={changeHandler}
                            className="border-2 w-full rounded-md p-1 mt-1"/>
                        <p className="opacity-50 text-xs">{count1}/100 characters</p>
                </div>
                <div className="w-full mt-2">
                        <p className="font-medium">Description*</p>
                        <textarea type="text" placeholder="Enter task description..." required={true}
                        name="description" value={formData.description} onChange={changeHandler}
                            className="border-2 w-full rounded-md p-1 mt-1"/>
                        <p className="opacity-50 text-xs">{count2}/500 Characters</p>
                </div>
            </div>
            <div className="flex justify-end">
                <button type="button" onClick={() => submitStatus(false)} className="bg-gray-100 m-2 p-1 pl-3 pr-3 rounded-md">Cancel</button>
            </div>
            <div className="flex justify-end">
                <button type="submit" className="bg-blue-400 text-white font-semibold rounded-md m-2 p-1 pl-3 pr-3"
                >Create Task</button>
            </div>
        </form>
    </div>
  )
}
