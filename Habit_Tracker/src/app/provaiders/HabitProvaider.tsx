import { useState, useEffect } from "react";
import HabitForm from "../../components/HabitForm/HabitForm";
import HabitList from "../../components/HabitList/HabitList";

type Habit = {
  id: number;
  name: string;
  status: "done"|"none";
  dates:string[];
};

const HabitProvaider = () => {
  const [arrHabit, setArrHabit] = useState<Habit[]>(()=>{
    const saveHabit=localStorage.getItem("keyHabit")

    return saveHabit ? JSON.parse(saveHabit):[]
  });

  const addHabit = (name: string) => {
    if (name.trim() === "") return;

    const newHabit: Habit = {
      id: Date.now(),
      name,
      status: "none",
      dates:[],
    };

    setArrHabit((prev) => [...prev, newHabit]);
  };

  const deleteHabit=(id:number)=>{
        setArrHabit((prev)=>(
            prev.filter((item)=>item.id!==id)
        ))
  }


const changedStatus = (id: number) => {
  setArrHabit(prev =>
    prev.map(habit => {
      if (habit.id !== id) return habit;

      const todayDate = today();
      const isDoneToday = habit.dates.includes(todayDate);

      return {
        ...habit,
        status: isDoneToday ? "none" : "done",
        dates: isDoneToday
          ? habit.dates.filter(d => d !== todayDate)
          : [...habit.dates, todayDate],
      };
    })
  );
};

const getStreak = (dates: string[]) => {
  let streak = 0;
  let current = new Date();

  while (true) {
    const dateStr = current.toISOString().slice(0, 10);

    if (!dates.includes(dateStr)) break;

    streak++;
    current.setDate(current.getDate() - 1);
  }

  return streak;
};


const doneCount=arrHabit.filter(h=>h.status==="done").length
const total=arrHabit.length

const totalCount=()=>{
  const totalCount=((doneCount/total)*100).toFixed(1)
  if(total>0){
    return totalCount;
  }
  else{
    return 0;
  }
}

const deleteAllHabit=()=>{
  setArrHabit([])
}

const today=()=>new Date().toISOString().slice(0, 10);



  useEffect(()=>{
localStorage.setItem("keyHabit", JSON.stringify(arrHabit))
  },[arrHabit])

  return (
    <>
    <div className="bg-gray-600 px-5 py-3 rounded-xl">
      <HabitForm addHabit={addHabit} />

      <HabitList arrHabit={arrHabit} 
      deleteHabit={deleteHabit}
      changedStatus={changedStatus}
      getStreak={getStreak}
      />
      
      <button className="bg-orange-600 px-3 py-2
      transition-all duration-200 rounded-xl m-1"
      onClick={()=>deleteAllHabit()}>All delete</button>
      <div className="bg-slate-500 px-8 py-1 
      font-sans max-w-sm rounded-md m-1">
      <p>Total-{total}</p>
      <p>Done-{doneCount}</p>
      <p>{totalCount()}% finished</p>
      </div>
      
</div>

    </>
  );
};

export default HabitProvaider;
