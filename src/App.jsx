import { useState } from "react";
import Form from "./components/Form";
import GroupList from "./components/GroupList";
import Navbar from "./components/Navbar";
import { TodoProvider } from "./Context/TodoContext";


const App = () => {


   const [count, setCount] = useState(0);
  const increasecount = () => {
    // count = count + 1
    // console.log(count);
    setCount(count + 1);
  };
  //  let theme = true
  const [theme, setTheme] = useState(false);
  const changeTheme = () => {
    // theme = theme ? false : true
    if (theme) {
      // theme = false
      setTheme(false);
    } else {
      // theme = true
      setTheme(true);
    }
    // console.log(theme);/
  };

 
  return (
    <TodoProvider>
      <Navbar />
      <div
        style={{ backgroundColor: theme ? "gray" : "white" }}
        className="container"
      >
        <h1>{count}</h1>
        <button onClick={() => increasecount()}>Increase count</button>
        <button onClick={() => changeTheme()}> theme</button>
        <Form  />
        <GroupList/>
      </div>
    </TodoProvider>
  );
};
export default App;
