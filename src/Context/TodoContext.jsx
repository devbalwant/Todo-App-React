import { createContext, useState } from "react"
const TodoContext = createContext()

export const TodoProvider = ({ children }) => {

const [todos, setTodos] = useState([
     { id: 1, text: "A" },
    { id: 2, text: "B" }])

    const [edit, setEdit] = useState({
    todo: {},
    isEdit: false,
  });


   // Remove Todo
  const removeTodo = (id) => {
    //   setTodos(todos.filter(item => {
    //     if (item.id !== id){
    //       return item
    //     }
    //   }))

    setTodos(todos.filter((item) => item.id !== id));
  };

  // Add Todo

  const addTodo = (text) => {
    setTodos([{ id: crypto.randomUUID(), text: text }, ...todos]);
  };

  // Edit Todo

  const editTodo = (todo) => {
    setEdit({
      todo: todo,
      isEdit: true,
    });
  };

  // Update Todo
  const updateTodo = (updatedTodo) => {
    setTodos(
      todos.map((item) =>
        item.id === updatedTodo.id ? { ...item, text: updatedTodo.text } : item
      )
    );
    setEdit({ todo: {}, isEdit: false });
  };


    return (
        <TodoContext.Provider value={{todos, edit, addTodo, removeTodo, editTodo, updateTodo}}>
            {children}
        </TodoContext.Provider>
    )
}

export default TodoContext