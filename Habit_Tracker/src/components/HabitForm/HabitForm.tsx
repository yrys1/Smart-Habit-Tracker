import { useState } from "react"

type HabitFormProps={
    addHabit:(name:string)=>void;
}
const HabitForm=({
    addHabit,
    
}:HabitFormProps)=>{

    const[habit,setHabit]=useState("")
    return(
        <>
            <input className="
          flex-1
          bg-zinc-800 border border-zinc-700
          rounded-md px-3 py-2
          text-white
          focus:outline-none focus:ring-2 focus:ring-blue-500
          transition-shadow duration-200
          m-2
          font-sans
        " 
            type="text" 
            placeholder="Input Habit"
            value={habit}
            onChange={(e)=>setHabit(e.target.value)}/>

            <button 
            className="
          bg-blue-600 hover:bg-blue-700
          text-white
          px-4 py-2
          rounded-md
          transition-all
          duration-200
          hover:scale-105
          active:scale-95
          m-2
          
        "
            onClick={()=>{addHabit (habit)
                setHabit("")
            }}>Add Habit</button>

        </>
    )
}

export default HabitForm