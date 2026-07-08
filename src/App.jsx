import { useState, useEffect, useRef } from 'react'
import { v4 as uuidv4 } from 'uuid';
import './App.css'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function App() {
  const [task, settask] = useState("")
  const [todos, settodos] = useState([])
  const [completedtodos, setcompletedtodos] = useState([])

  // Load from localStorage when app mounts
  useEffect(() => {
    let savedTodos = JSON.parse(localStorage.getItem('todos')) || []
    let savedCompleted = JSON.parse(localStorage.getItem('completedtodos')) || []
    settodos(savedTodos)
    setcompletedtodos(savedCompleted)
  }, [])

  const todosInitialMount = useRef(true)
  const completedInitialMount = useRef(true)

  // Save todos to localStorage whenever they change (skip initial mount)
  useEffect(() => {
    if (todosInitialMount.current) {
      todosInitialMount.current = false
      return
    }
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  // Save completedtodos to localStorage whenever they change (skip initial mount)
  useEffect(() => {
    if (completedInitialMount.current) {
      completedInitialMount.current = false
      return
    }
    localStorage.setItem('completedtodos', JSON.stringify(completedtodos))
  }, [completedtodos])

  function addtodos(para) {
    settodos([...todos, { id: uuidv4(), text: para }])
  }

  function edittodo(id) {
    const todoToEdit = todos.find((item) => item.id === id)
    if (!todoToEdit) return;
    settask(todoToEdit.text)
    settodos(todos.filter((item) => item.id !== id))
  }

  function deletetodo(id) {
    settodos(todos.filter((item) => item.id !== id))
  }

  function finishtodos(id) {
    const todoToFinish = todos.find((item) => item.id === id)
    if (!todoToFinish) return;
    settodos(todos.filter((item) => item.id !== id))
    setcompletedtodos([...completedtodos, todoToFinish])
  }

  return (
    <>
      <Navbar />
      <div className='min-h-[88.8vh] h-auto bg-[#242424] m-1.5 rounded-2xl pb-12'>
        <h1 className='text-center text-2xl md:text-3xl font-bold pt-10 px-4 text-white'>Welcome to To Do Manager</h1>
        <h2 className='text-center text-sm md:text-lg font-semibold pt-5 px-4 text-white'>Your one stop solution to manage your tasks efficiently and effectively.</h2>
        <h2 className='text-center text-sm md:text-lg font-semibold px-4 text-white'>Get started by adding your tasks and stay organized!</h2>
        <div className='flex flex-col sm:flex-row justify-center items-stretch sm:items-center gap-3 pt-10 px-4 w-full max-w-[700px] mx-auto'>
          <input className='flex-1 bg-[#626060ed] text-white rounded-full p-1.5 px-4 outline-none' type="text" placeholder='Enter your todo'
            value={task}
            onChange={(e) => settask(e.target.value)}
          />
          <button className='bg-[#4375b1d6] rounded-full py-2 sm:py-1.5 px-6 cursor-pointer text-sm hover:scale-105 active:scale-95 transition-all'
            onClick={() => {
              if (task.trim() === "") return; // Prevent empty tasks
              addtodos(task)
              settask("")
            }}
          >Add Task</button>
        </div>
        <div className="flex flex-col lg:flex-row w-[96%] max-w-6xl mx-auto gap-8 justify-around items-center lg:items-start px-2 md:px-6">
          <div className='w-full max-w-[627px]'>
            <div className='text-white text-center pt-8 font-bold text-2xl'>
              <h3 className='w-full text-center'>Your todos</h3>
            </div>
            <div className='h-96 md:h-135 mt-5 rounded-2xl overflow-y-auto scrollbar-hide w-full px-1'>
              {todos.map((item, index) => (
                <div key={item.id} className='rounded-2xl flex justify-between items-center my-3 gap-3 w-full'>
                  <div className='flex items-center gap-3 flex-1 min-w-0'>
                    <input type="checkbox" onChange={() => finishtodos(item.id)} className='cursor-pointer shrink-0' />
                    <div className='text-white text-sm md:text-lg text-wrap break-words flex-1 min-w-0'>
                      {index + 1}. {item.text}
                    </div>
                  </div>
                  <div className='flex gap-2 shrink-0'>
                    <button onClick={() => edittodo(item.id)} className='w-16 md:w-18 bg-[#4375b1d6] rounded-lg py-1 cursor-pointer text-sm hover:opacity-90 active:scale-95 transition-all'>Edit</button>
                    <button onClick={() => deletetodo(item.id)} className='w-16 md:w-18 bg-[#4375b1d6] rounded-lg py-1 cursor-pointer text-sm hover:opacity-90 active:scale-95 transition-all'>Delete</button>
                  </div>
                </div>
              ))
              }
            </div>
          </div>
          <div className='w-full max-w-[470px]'>
            <div className='text-white text-center pt-8 font-bold text-2xl'>
              <h3 className='w-full text-center'>Finished todos</h3>
            </div>
            <div className='h-96 md:h-135 mt-5 rounded-2xl overflow-y-auto scrollbar-hide w-full px-1'>
              {completedtodos.map((item, index) => (
                <div key={item.id} className='rounded-2xl flex justify-between items-center my-3 gap-3 w-full'>
                  <div className='flex items-center gap-3 flex-1 min-w-0'>
                    <div className='text-white text-sm md:text-lg text-wrap break-words flex-1 min-w-0'>
                      {index + 1}. {item.text}
                    </div>
                  </div>
                  <div className='shrink-0'><img width="30px" src="/check.png" alt="check img" /></div>
                </div>
              ))
              }
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default App
