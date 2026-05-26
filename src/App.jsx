import './App.css'

function App() {

  return (
    <>
      <div className="App">
        <h1>TO-DO LIST</h1>
        <div className="container">
          <input type="text" placeholder='Add a new task' />
          <button className='add-btn'>Add</button>
        </div>
      </div>

      <div className="tasks">
        <h2>Tasks:</h2>
        <ul>
          <li>Task 1 <button>delete</button> <button>edit</button></li>
          <li>Task 2 <button>delete</button> <button>edit</button></li>
          <li>Task 3 <button>delete</button> <button>edit</button></li>
        </ul>
      </div>

      <div className="buttonBox">
        <button className='clear-btn'>Clear All</button>
        <button className='save-btn'>Save</button>
      </div>
    </>
  )
}

export default App
