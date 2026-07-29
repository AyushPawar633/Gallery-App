import React,{ useEffect, useState} from 'react'
import Card from './components/Card';
import axios from "axios";

const App = () => {

const [userData, setUserData] = useState([]);

const [index, setindex] = useState(1)

  const getdata = async() =>{
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=21`)
    setUserData(response.data);    
  }

  useEffect(function(){
    getdata()
  },[index])

  let printUserData = <h3 className='text-gray-300 font-semibold text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>Loading...</h3>

  if (userData.length > 0) {
    printUserData = userData.map(function(elem, idx){
      
      return <div key={idx}>
      <Card elem={elem}/>
    </div>
    })
    
  }

  return (
    <div className='bg-black  h-screen overflow-auto text-white'>
      <div className='flex h-[82%]  flex-wrap gap-10 m-10'>
        {printUserData}
      </div>
      <div className='flex justify-center items-center p-4 gap-5'>
        <button 
        className='bg-amber-500 text-lg px-4 py-2 text-black font-semibold rounded cursor-pointer active:scale-95'
        style={{opacity: index == 1 ? 0.5 : 1}}
        onClick={()=>{
          if(index>1){
          setindex(index-1)
            setUserData([])


          }
        }}
        >
          Perv
        </button>
        <h4>Page {index}</h4>
        <button 
        className='bg-amber-500 text-lg px-4 py-2 text-black font-semibold rounded cursor-pointer active:scale-95'
        onClick={()=>{

            setUserData([])
          setindex(index+1)
        }}
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default App
