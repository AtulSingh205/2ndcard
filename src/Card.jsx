import React from 'react'

const Card = ({data,setdata}) => {
  function handelid(Id){
       let store = data.map((item)=>item.ID===Id ?{...item ,filter:!item.filter}:item )
       setdata(store)
  }
  return (
      <div className='h-screen w-screen bg-[#3c096c] flex items-center justify-center '>
      <div className='h-85 w-196 flex items-center justify-center gap-5 bg-[#7b2cbf]'>
        {data.map((val,index) => {
          return(
          <div key={val.ID} className='h-[288px] w-[205px] bg-[#9d4edd] rounded-2xl flex flex-col justify-center items-center hover:scale-105 hover:shadow-2xl hover:shadow-gray-400 transition-all duration-300 delay-75 '>
            <img className='p-2 h-[155px] w-[199px]  rounded-2xl' src={val.img}></img>
            <h1 className='p-2'>Name:{val.name}</h1>
            <h1 className='p-2'>Age:{val.age}</h1>
            <button onClick={()=>handelid(val.ID)} className={`h-7 w-20  P-2 rounded-2xl hover:scale-105 active:scale-100 transition-all duration-500 ease-in-out ${val.filter ? "bg-[#c77dff]" : "bg-[#e0aaff]"}`}>{val.filter ? "friend" : "following"}</button>
            </div>
        )})}
            </div>
          </div>
  )
}

export default Card
