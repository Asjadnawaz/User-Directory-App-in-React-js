import React, { useContext, useEffect, useMemo, useRef, useState } from 'react'
import { ContextAPI } from '../context/UserContext';





const SearchBar = ({SendDatatoUser}) => {

  const [search , setSearch] = useState("")
  const context = useContext(ContextAPI);
  const input_ref = useRef(null);

    useMemo(() => {
      const handleChange = context.data.filter((users) => {
        return users.name.toLocaleLowerCase().includes(search.toLocaleLowerCase())
    })
    

    if (input_ref.current) {
      input_ref.current.focus()
    }
     search.includes(handleChange) ? SendDatatoUser(["Koi mila hi nahi"]) :
     SendDatatoUser(handleChange)
    }, [search])



  return (
    <>
    <div className='flex flex-col justify-center items-center mt-6'>
      <h1 className='text-4xl font-bold mb-6 '>USER DIRECTORY APP</h1>
        <input type="text" className='border-2 border-black text-center py-3 px-17 rounded-lg text-xl font-semibold'
         onChange={(e) => setSearch(e.target.value)}
         placeholder='Find User...'
         ref={input_ref}/>
    </div>
    </>
  )
}

export default SearchBar