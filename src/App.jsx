import React, {useState, useEffect} from 'react'
import UserList from './components/UserList.jsx';
import { ContextAPI } from './context/UserContext.jsx';
import axios from 'axios';


const App = () => {
  
    const url = 'https://jsonplaceholder.typicode.com/users';
    const [data, setData] = useState([]);
    const [loading, setloading] = useState(true);
  
  useEffect(() => {
    setTimeout(() => {

    try{
    const fetchingData = async () => {
    const response = await axios.get(url);
    setData(response.data)
    }

    fetchingData()

    } finally { 
    setloading(false);
  }

  }, 1000)
   
  },[]);

  if (loading) {
    return (
      <div className='flex justify-center items-center h-170'>
      <div className='border-8 border-gray-300 border-l-blue-500 h-15 w-15 rounded-[100%] animate-spin'></div>
      </div>
    )
  }

  return (

    <ContextAPI.Provider value={{data, loading}}>
      <UserList />
    </ContextAPI.Provider>
  )
}

export default App