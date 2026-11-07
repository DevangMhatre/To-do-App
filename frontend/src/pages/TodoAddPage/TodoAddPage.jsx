import moment from "moment";
import { useNavigate } from "react-router";
import ToDoForm from "../../components/ToDoForm/ToDoForm";

function TodoAddPage() {
  const navigate = useNavigate();

  const today = moment().format("YYYY-MM-DD");

  const emptyTodo = {
    title: "",
    description: "",
    status: "Not Started",
    priority: "Medium",
    startDate: today,
    endDate: today,
    progress: 0,
  };

  function addTodo(formData) {
    fetch("http://localhost:3000/todo", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    }).then((response) => {
      if (response.ok) {
        navigate("/todo");
      } else {
        response.json().then((data) => alert(data.message));
      }
    });
  }

  return (
    <div className="container">
      <div className="card card-small">
        <h1 className="title">Create To-Do</h1>
        <p className="subtitle">Add a new todo to this Workspace</p>
        <ToDoForm
          initialData={emptyTodo}
          buttonText="Create to-do"
          onSubmit={addTodo}
        />
      </div>
    </div>
  );
}

export default TodoAddPage;
