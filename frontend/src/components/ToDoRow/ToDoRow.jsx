import moment from "moment";
import { useNavigate } from "react-router";
import ToDoBadge from "../ToDoBadge/ToDoBadge";
import ToDoProgress from "../ToDoProgress/ToDoProgress";
import ToDoRowMenu from "../ToDoRowMenu/ToDoRowMenu";

function ToDoRow({
  id,
  title,
  status,
  priority,
  startDate,
  endDate,
  progress,
  onDelete,
}) {
  const navigate = useNavigate();

  return (
    <tr className="todo-row" onClick={() => navigate(`/todo/${id}`)}>
      <td>{title}</td>
      <td>
        <ToDoBadge badgeType={status} />
      </td>
      <td>
        <ToDoBadge badgeType={priority} />
      </td>
      <td>{moment(startDate).format("DD MMM YYYY")}</td>
      <td>{moment(endDate).format("DD MMM YYYY")}</td>
      <td>
        <ToDoProgress percentage={progress}></ToDoProgress>
      </td>
      <td className="actions-cell">
        <ToDoRowMenu
          onEdit={() => navigate(`/todo/${id}/edit`)}
          onDelete={() => onDelete(id, title)}
        />
      </td>
    </tr>
  );
}

export default ToDoRow;
