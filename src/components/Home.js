import React from 'react'
import Card from './Card'

const Home = ({formDetails,removeItem,time}) => {

  let count = formDetails.length;

  return (
    <div className="h-screen w-[50%] mx-auto flex flex-col text-center mt-3">
      <div className="text-start pl-12">{`Your Tasks (${count})`}</div>
      <div>
        {
          formDetails.map((data) => {
            return <Card {...data} formDetails={formDetails.createdAt} key={data.id} removeItem={removeItem}/>
          })
        }
      </div>
    </div>
  )
}

export default Home
