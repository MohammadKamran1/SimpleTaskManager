import React from 'react'
import { MdCancel } from "react-icons/md";
import { FaRegClock } from "react-icons/fa6";

const Card = ({title,description,removeItem,id,createdAt}) => {

  return (
    <div>
        <div className="w-[85%] mx-auto h-auto mt-2 border-2 rounded-md bg-white">
          <div className="flex border-b-2 justify-between items-center">
            <p className="text-lg font-semibold p-2 pl-4 h-10">{title}</p>
            <p onClick={() => removeItem(id)}
            className="text-lg mr-4 cursor-pointer rounded-full transition-all duration-200
                          hover:scale-125 hover:drop-shadow-[0_0_10px_rgba(220,38,38,0.9)]"><MdCancel /></p>
          </div>
          <div className="text-start text-sm pl-4 m-1 opacity-80 pr-4 overflow-x-hidden break-words">{description}</div>
          <p className="pl-4 m-1 opacity-50 italic text-xs flex justify-start items-center gap-1"><FaRegClock />created {createdAt}</p>
        </div>
    </div>
  )
}

export default Card
