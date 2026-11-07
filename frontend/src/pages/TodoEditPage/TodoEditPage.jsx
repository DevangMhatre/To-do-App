import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import ToDoForm from "../../components/ToDoForm/ToDoForm";

function TodoEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [todo, setTodo] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3000/todo/${id}`)
      .then((response) => response.json())
      .then((data) => setTodo(data));
  }, [id]);

  function updateTodo(formData) {
    fetch(`http://localhost:3000/todo/${id}`, {
      method: "PUT",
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

  if (todo === null) {
    return <p className="container">Loading...</p>;
  }

  if (todo.message) {
    return <p className="container">{todo.message}</p>;
  }

  return (
    <div className="container">
      <div className="card card-small">
        <h1 className="title">Edit To-Do</h1>
        <p className="subtitle">Update the details of this todo</p>
        <ToDoForm
          initialData={todo}
          buttonText="Save changes"
          onSubmit={updateTodo}
        />
      </div>
    </div>
  );
}

export default TodoEditPage;
