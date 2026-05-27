const items = ["Task1", "Task2", "Task3"]

const newitems = items.map((item) => {
    return <li>{item} <button>delete</button> <button>edit</button></li>
})

function ListItem() {
    return (
        <ul>
            {newitems}
        </ul>
    )
}

export default ListItem