import './App.css'
import ListItem from './ListItem.jsx'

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
        <ListItem />
      </div>

      <div className="buttonBox">
        <button className='clear-btn'>Clear All</button>
        <button className='save-btn'>Save</button>
      </div>
    </>
  )
}

export default App
