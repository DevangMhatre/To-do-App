import ToDoList from "../components/ToDoList";

export default function Home({ toDoData }) {
  return (
    <div>
      <h1>Home</h1>
      <ToDoList toDoData={toDoData} />
    </div>
  );
}
