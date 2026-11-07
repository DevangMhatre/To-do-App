import { useEffect, useState } from "react";
import { Link } from "react-router";
import { Plus } from "lucide-react";
import ToDoRow from "../../components/ToDoRow/ToDoRow";
import "./TodoListPage.css";

function TodoListPage() {
  const [itemList, setItemList] = useState([]);
  const [searchText, setSearchText] = useState("");

  function fetchTodoList() {
    fetch("http://localhost:3000/todo")
      .then((response) => response.json())
      .then((data) => setItemList(data));
  }

  useEffect(() => {
    fetchTodoList();
  }, []);

  function deleteTodo(id, title) {
    if (!window.confirm(`Are you sure you want to delete "${title}"?`)) {
      return;
    }
    fetch(`http://localhost:3000/todo/${id}`, { method: "DELETE" }).then(() =>
      fetchTodoList(),
    );
  }

  const filteredList = itemList.filter((item) =>
    item.title.toLowerCase().includes(searchText.toLowerCase()),
  );

  return (
    <div className="container">
      <div className="card">
        <div className="page-header">
          <div className="header">
            <h1 className="title">To-Do List</h1>
            <p className="subtitle">Manage all todos within this Workspace</p>
          </div>
          <Link className="btn btn-dark" to="/todo/add">
            <Plus size={18} /> Create To-Do
          </Link>
        </div>

        <div className="toolbar">
          <span className="tab">List</span>
          <input
            className="search"
            type="text"
            placeholder="Search Todo"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
        </div>

        <table>
          <thead>
            <tr>
              <th>ToDo Name</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Start date</th>
              <th>End date</th>
              <th>Progress</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filteredList.map((item) => (
              <ToDoRow
                key={item.id}
                id={item.id}
                title={item.title}
                status={item.status}
                priority={item.priority}
                startDate={item.startDate}
                endDate={item.endDate}
                progress={item.progress}
                onDelete={deleteTodo}
              ></ToDoRow>
            ))}
            {filteredList.length === 0 && (
              <tr>
                <td colSpan="7" className="no-results">
                  No todos found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TodoListPage;
