import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import SearchBar from './SearchBar';
import { ContextAPI } from '../context/UserContext.jsx';

const UserList = () => {

    const data = useContext(ContextAPI);
    const [dataFromInput, setDataFromInput] = useState([]);

    
    const handleData = (data) => {
      setDataFromInput(data)
    }

    console.log(dataFromInput.length)

    
  


  return (
    <>
    <SearchBar SendDatatoUser = {handleData}/>
   
    <br />
    {
     dataFromInput.length != 10 ? ( dataFromInput[0] != "Koi mila hi nahi" ? <h1 className='text-center font-semibold text-xl'>
      <span className='text-green-500'>{dataFromInput.length}</span> Users Found!</h1>  : "" ) : ""
    }

        {
          dataFromInput.length > 0
            ? (dataFromInput[0] === "Koi mila hi nahi"
                ? <h1 className='text-3xl font-semibold text-center mt-2 text-red-500 animate-pulse '>NO USER FOUND!!</h1>
                : dataFromInput.map((items, index) => {
                    return (
                      <div>
                      <h1 key={index} className='text-xl font-semibold text-left mt-3 ml-[600px] bg-blue-300 w-80 p-2 rounded-lg'>{items.name}</h1>
                      </div>
                    )
                  })
              )
            : data.data.map((items, index) => {
                return <h1 key={index} className='text-xl font-semibold text-left mt-3 ml-[600px] bg-blue-300 w-80 p-2 rounded-lg'>{items.name}</h1>
              })
        }
        <br /><br /><br />
    </>
  )
}

export default UserList