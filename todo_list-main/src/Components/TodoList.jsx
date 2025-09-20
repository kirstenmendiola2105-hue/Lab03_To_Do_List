import React, { useState } from "react";
import "./TodoList.css"; // optional if your lab has CSS file

const TodoList = () => {
  // 1. Initialize states
  const [todos, setTodos] = useState([]);
  const [headingInput, setHeadingInput] = useState("");
  const [listInputs, setListInputs] = useState({});

  // 2. Add new heading
  const handleAddTodo = () => {
    if (headingInput.trim() !== "") {
      setTodos([...todos, { heading: headingInput, lists: [] }]);
      setHeadingInput("");
    }
  };

  // 3. Delete heading (and its lists)
  const handleDeleteTodo = (index) => {
    const newTodos = [...todos];
    newTodos.splice(index, 1);
    setTodos(newTodos);
  };

  // 4. Handle list input change
  const handleListInputChange = (index, value) => {
    setListInputs({ ...listInputs, [index]: value });
  };

  // 5. Add list under a heading
  const handleAddList = (index) => {
    if (listInputs[index] && listInputs[index].trim() !== "") {
      const newTodos = [...todos];
      newTodos[index].lists.push(listInputs[index]);
      setTodos(newTodos);

      setListInputs({ ...listInputs, [index]: "" });
    }
  };

  return (
    <div className="todo-container">
      <h1>My Todo List</h1>

      {/* Input for Heading */}
      <div className="input-container">
        <input
          type="text"
          className="heading-input"
          placeholder="Enter heading..."
          value={headingInput}
          onChange={(e) => setHeadingInput(e.target.value)}
        />
        <button onClick={handleAddTodo}>Add Heading</button>
      </div>

      {/* Render all todo headings */}
      <div className="todo_main">
        {todos.map((todo, index) => (
          <div key={index} className="todo-card">
            <div className="heading_todo">
              <h3>{todo.heading}</h3>
              <button
                className="delete-button-heading"
                onClick={() => handleDeleteTodo(index)}
              >
                Delete Heading
              </button>
            </div>

            {/* Render lists under each heading */}
            <ul>
              {todo.lists.map((item, listIndex) => (
                <li key={listIndex}>
                  <p>{item}</p>
                </li>
              ))}
            </ul>

            {/* Add list form */}
            <div className="add_list">
              <input
                type="text"
                placeholder="Enter list item..."
                value={listInputs[index] || ""}
                onChange={(e) =>
                  handleListInputChange(index, e.target.value)
                }
              />
              <button onClick={() => handleAddList(index)}>Add List</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TodoList;
