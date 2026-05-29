import "./ListItem.css"

const items = ["Task1", "Task2", "Task3"]

const newitems = items.map((item) => {
    return ( <li> {item} 
    <div className = "buttons">
        <button>delete</button><button>edit</button>
    </div>
    </li> )
})

function ListItem() {
    return (
        <ul>
            {newitems}
        </ul>
    )
}

export default ListItem