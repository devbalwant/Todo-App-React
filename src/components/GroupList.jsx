import { useContext } from "react"
import ListItem from "./ListItem"
import TodoContext from "../Context/TodoContext"

const GroupList = () => {

    const {todos} = useContext(TodoContext) 

    return (
         <ul className="group-list">
        {
            todos.map(todo => {
                return(
                   <ListItem key={todo.id} todo={todo}/>
                )
            })
        }
        </ul>
    )
}

export default GroupList;