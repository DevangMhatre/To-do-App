import { useEffect, useState } from "react";
import moment from "moment";
import { useNavigate, useParams } from "react-router";
import ToDoBadge from "../../components/ToDoBadge/ToDoBadge";
import ToDoProgress from "../../components/ToDoProgress/ToDoProgress";
import "./TodoDetailPage.css";

function TodoDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [todo, setTodo] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3000/todo/${id}`)
      .then((response) => response.json())
      .then((data) => setTodo(data));
  }, [id]);

  if (todo === null) {
    return <p className="container">Loading...</p>;
  }

  if (todo.message) {
    return <p className="container">{todo.message}</p>;
  }

  return (
    <div className="container">
      <div className="card card-small">
        <h1 className="title">{todo.title}</h1>
        <p className="subtitle">To-do details</p>

        <div className="detail-grid">
          <div>
            <p className="detail-label">Status</p>
            <ToDoBadge badgeType={todo.status} />
          </div>
          <div>
            <p className="detail-label">Priority</p>
            <ToDoBadge badgeType={todo.priority} />
          </div>
          <div>
            <p className="detail-label">Progress</p>
            <ToDoProgress percentage={todo.progress} />
          </div>
          <div>
            <p className="detail-label">Start date</p>
            <p>{moment(todo.startDate).format("DD MMM YYYY")}</p>
          </div>
          <div>
            <p className="detail-label">End date</p>
            <p>{moment(todo.endDate).format("DD MMM YYYY")}</p>
          </div>
        </div>

        <div className="detail-description">
          <p className="detail-label">Description</p>
          <p className="description-text">
            {todo.description ? todo.description : "No description added."}
          </p>
        </div>

        <div className="detail-buttons">
          <button className="btn btn-light" onClick={() => navigate("/todo")}>
            Go back
          </button>
          <button
            className="btn btn-dark"
            onClick={() => navigate(`/todo/${id}/edit`)}
          >
            Edit
          </button>
        </div>
      </div>
    </div>
  );
}

export default TodoDetailPage;
