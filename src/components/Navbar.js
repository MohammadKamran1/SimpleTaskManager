import React from 'react'

const Navbar = ({addToItem}) => {

    return (
        <div className="w-full border-b-4">
            <div className="w-[70%] flex flex-wrap mx-auto justify-around items-center p-2">
                <div>
                    <p className="text-xl font-bold">Task Manager</p>
                    <p className="text-sm opacity-50">Simple Task Management for Daily Work</p>
                </div>
                <div className="hover:drop-shadow-[0_0_10px_rgba(59,130,246,0.8)]">
                    <button onClick={() => addToItem(true)} className="bg-blue-600 m-1 pl-3 pr-3 p-1 font-semibold rounded-md text-white">Add Task</button>
                </div>
            </div>
        </div>
    )
}

export default Navbar