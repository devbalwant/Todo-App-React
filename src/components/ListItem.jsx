// import React from "react"
import { useContext } from "react";
import { FaRegEdit, FaRegTrashAlt } from "react-icons/fa"
import TodoContext from "../Context/TodoContext";

const ListItem = ({todo}) => {
  
const {removeTodo, editTodo} = useContext(TodoContext)
  
  return(
         <li className="list-item">
            <div>
              <p>id : {todo.id}</p>
              <h2>{todo.text}</h2>
            </div>
            <div>
              <button className="edit-btn" onClick={() => editTodo(todo)}><FaRegEdit /></button>
              {/* <button onClick={() => removeTodo} className="del-btn"><FaRegTrashAlt /></button> */}
              <button onClick={() => removeTodo(todo.id)} className="del-btn"><FaRegTrashAlt /></button>

            </div>
          </li>
    )
} 

export default ListItem;