import HabitProvaider from "./provaiders/HabitProvaider";



const App = () => {
  return (
    <div className="min-h-screen bg-zinc-900 text-white">
      <div className="max-w-3xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">
          Smart Habit Tracker
        </h1>
      <HabitProvaider/>
        
        
      </div>
    </div>
  );
};

export default App;
