import React, { useEffect } from 'react'
import Navbar from './components/Navbar'
import { useState } from 'react';
import Task from './components/Task';
import Home from './components/Home';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {

  const [isActive, setIsActive] = useState(false);
  const [formDetails, setFormDetails] = useState([]);

  function addToItem(data){
    setIsActive(data);
  }

  function removeItem(id){
    let updatedItems = formDetails.filter(task => task.id !== id);
    setFormDetails(updatedItems);
  }

  useEffect(() => {
    console.log("UI Rendered")
    console.log(formDetails);
  },[formDetails]);

  return (
    <div>

      <div className="bg-slate-400">
        <Navbar addToItem={addToItem}/>
      </div>

      <div>
        {
          isActive && <Task submitStatus={setIsActive} formDetails={formDetails} 
          setFormDetails={setFormDetails}/>
        }
      </div>

      <div className="bg-gray-50">
        <Home formDetails={formDetails} setFormDetails={setFormDetails} removeItem={removeItem}/>
      </div>

    </div>
  )
}

export default App
