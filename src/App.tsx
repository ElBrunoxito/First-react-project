import { useEffect, useState } from "react";
import "./App.css";
import { supabase } from "./Supabase";

interface Task {
  id: number;
  name: string;
  isCompleted: boolean;
}

function App() {
  const [newTask, setNewTask] = useState("");
  const [tasks, setTasks] = useState([
  ]);

  //Como ng oninit
  useEffect(() => {
    getTasks();
  },[])


  //list tasks
  const getTasks = async() => {

    const {data, error} = await supabase
      .from("TodoList")
      .select("*");

    if(error){
      console.log("Error fetching tasks:", error);
    } else {
      setTasks(data);
    }
  }

  //Create task
  const addTask = async() => {
    const task = {
      name: newTask.toString(),
      isCompleted: false
    }
    const {data, error} = await supabase
      .from("TodoList")
      .insert([task])
      .select()
      .single();

    if(error){
      console.log("Error adding task:", error);
    } else {
      setTasks([...tasks, data]);
      //setNewTask("");
    }
  }

  //delete task
  const deleteTask = async(id: number) => {
    const {error} = await supabase
      .from("TodoList")
      .delete()
      .eq("id", id)
      .select()
      .single();

    if(error){
      console.log("Error deleting task:", error);
    } else {
      //getTasks()
      setTasks(tasks.filter((task:Task) => task.id !== id));
    }
  }

  const completedTask = async(id: number, isCompleted:boolean) => {
    const {error} = await supabase
      .from("TodoList")
      .update({isCompleted:!isCompleted})
      .eq("id", id)
      .select()
      .single();

    if(error){
      console.log("Error completing task:", error);
    } else {
      //getTasks()
      setTasks(tasks.map(
        (task:Task) => task.id === id ? {...task, isCompleted: !isCompleted} : task)
      );
    }
  }

  return (
    <div>
      <h1>Todo list</h1>
      <div>
        <input type="text"
        placeholder="Agregar tarea"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
         />
         <button onClick={()=>addTask()}>Agregar</button>
      </div>
      <ul>
        {tasks.map((task:Task) => (
          <li key={task.id}>
            <span className={task.isCompleted ? 'completed':''}>{task.name}</span>
            <button onClick={()=>deleteTask(task.id)}>Eliminar</button>
            <button onClick={()=>completedTask(task.id, task.isCompleted)}>{task.isCompleted? 'Completada': 'Incomplta'}</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
