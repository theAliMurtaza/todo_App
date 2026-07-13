import { useState , useEffect} from 'react'
import TodoForm from "./components/TodoForm"
import TodoList from "./components/TodoList"
import './App.css'



function App() {
  const [todos , setTodos] = useState([])
   
useEffect(() => {
  localStorage.setItem('todos' , JSON.stringify(todos))

} , [todos])

const addTodo = (text) =>{
  const newTodo = {
    id : Date.now() , 
    text,
    completed : false
  }
  setTodos([...todos , newTodo])
}
const deleteTodo = (id) =>{
  setTodos(todos.filter(todo =>
    todo.id !== id
  ))
}
const toggleTodo = (id) =>{
  setTodos(todos.map(todo =>
    todo.id === id ? {...todo , completed : !todo.completed}
    : todo
  ))
}
const editTodo = (id , newText) => {
  setTodos(todos.map(todo =>
    todo.id === id ? {...todo , text : newText}
    : todo
  ))
}
return (
  <div className="App">
    <h1>Todo App</h1>
    <TodoForm addTodo={addTodo}/>
    
    <TodoList todos={todos} deleteTodo={deleteTodo}
    toggleTodo={toggleTodo} editTodo={editTodo}/>
  </div>
) 
}


export default App
