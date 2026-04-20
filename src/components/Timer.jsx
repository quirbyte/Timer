import { useEffect, useState } from "react"


export default function Timer(){
  const [hours,setHours]=useState("00");
  const [minutes,setMinutes]=useState("00");
  const [seconds,setSeconds]=useState("00");
  const [isRunning,setIsRunning]=useState(false);

  useEffect(()=>{

  },[]);

  const handleReset=()=>{
    setHours("00");
    setMinutes("00");
    setHours("00");
  }

  const handleStart = () => {
    
  }

  const handlePause = () => {
    console.log("Hello")
  }
  
  return (
    <div className='bg-[#161F2F] w-screen h-screen flex justify-center items-center'>
      <div className="bg-[#1E293B] h-70 w-70 shadow shadow-[#131B2A] rounded-md p-3 flex flex-col">
        <div className="h-[85%] py-2 px-6.5 flex">
          <div className="border-6 border-[#3397DB] h-full w-full rounded-full flex justify-center items-center">
            <div className="text-white font-bold text-4xl">{hours}:{minutes}:{seconds}</div>
          </div>
        </div>
        <div className="flex gap-2 justify-center items-center">
          <button onClick={isRunning?handlePause:handleStart} className="bg-[#4B5563] hover:bg-zinc-600 rounded-md text-white w-50 py-1">{isRunning?"Pause":"Start"}</button>
          <button onClick={handleReset} className="bg-[#4B5563] hover:bg-zinc-600 rounded-md text-white w-50 py-1">Reset</button>
        </div>
      </div>
    </div>
  )
}