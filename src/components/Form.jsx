import { useContext, useEffect, useState } from "react"
import TodoContext from "../Context/TodoContext"

const Form = () => {

    const {addTodo, edit, updateTodo} = useContext(TodoContext)

const [text, setText] = useState("")

const handleSubmit = (e) => {
    e.preventDefault()
    if (!edit.isEdit) {
        addTodo(text)
    }  else {
        updateTodo({ id: edit.todo.id, text})
    } 

    setText("")
}

useEffect(() => {
    setText(edit.todo.text)
}, [edit])

    return(
          <form onSubmit={(e) => handleSubmit(e)}>
          <input value={text} onChange={(e) => setText(e.target.value)} type="text" required placeholder="Enter Task" />
          <button>Save</button>
        </form>
    )
}
export default Form