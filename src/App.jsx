import AppName from "./components/AppName";
import Addtodo from "./components/Add todo";
import "bootstrap/dist/css/bootstrap.min.css";
import Todoitems from "./components/todoitems";
import "./App.css";
import { useState } from "react";
import WelcomeMessage from "./components/WelcomeMessage";

function App() {
  const initialTodoItems = [
    // {
    //   name:"Buy Milk",
    //   duedate:"4/10/2023",
    // },
    // {
    // name: "Go to college",
    // duedate:"4/10/2023",
    // },
    // {
    //   name : "like this video",
    //   duedate :"right now"
    // }
  ];
  const [todoItems, setTodoItems] = useState(initialTodoItems);

  const handleNewItem = (itemName, itemDueDate) => {
    const newToDoItems = [
      ...todoItems,
      { name: itemName, duedate: itemDueDate },
    ];

    setTodoItems(newToDoItems);
  };

  const handleDeleteItem = (todoItemName) => {
    const newToDoItems = todoItems.filter((item) => item.name !== todoItemName);
    setTodoItems(newToDoItems);
  };

  return (
    <center className="todo-container">
      <AppName />
      <Addtodo onNewItem={handleNewItem} />
      {todoItems.length === 0 && <WelcomeMessage></WelcomeMessage>}

      <Todoitems
        todoitems={todoItems}
        onDeleteClick={handleDeleteItem}
      ></Todoitems>
    </center>
  );
}

export default App;
