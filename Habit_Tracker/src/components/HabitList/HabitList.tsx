type Habit = {
  id: number;
  name: string;
  status: "done" | "none";
  dates:string[]
};

type HabitListProps = {
  arrHabit: Habit[];
  deleteHabit: (id: number) => void;
  changedStatus: (id: number) => void;
  getStreak: (dates: string[]) => number;
  
};

const HabitList = ({
  arrHabit,
  deleteHabit,
  changedStatus,
  getStreak,
  
}: HabitListProps) => {
  return (
    <>
      {arrHabit.map((habit) => (
        <div
          key={habit.id}
          className={
            habit.status === "done"
              ? "bg-green-500 p-4 rounded-xl flex justify-between items-center transition-all duration-200 m-3"
              : "bg-zinc-400 p-4 rounded-xl flex justify-between items-center transition-all duration-200 m-1"
          }
        >
         
          <span className="flex-1">
            {habit.name}
            <span className="ml-3">🔥 {getStreak(habit.dates)}</span>
            </span>

          <button
            className={
              habit.status === "done"
                ? "bg-green-600 px-4 py-2 rounded-md mr-2"
                : "bg-zinc-300 px-4 py-2 rounded-md mr-2"
            }
            onClick={() => deleteHabit(habit.id)}
          >
            Delete
          </button>

          <div  className={
              habit.status === "done"
                ? "bg-green-600 px-4 py-2 rounded-md "
                : "bg-zinc-300 px-4 py-2 rounded-md "
            } >
            <input
                type="checkbox"
                checked={habit.status === "done"}
                onChange={() => changedStatus(habit.id)}
                className="mr-2"
                />
            </div>
        </div>
      ))}
    </>
  );
};

export default HabitList;
