import { BrowserRouter, Routes, Route } from "react-router";
import TodoListPage from "./pages/TodoListPage/TodoListPage";
import TodoAddPage from "./pages/TodoAddPage/TodoAddPage";
import TodoDetailPage from "./pages/TodoDetailPage/TodoDetailPage";
import TodoEditPage from "./pages/TodoEditPage/TodoEditPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<TodoListPage />} />
        <Route path="/todo" element={<TodoListPage />} />
        <Route path="/todo/add" element={<TodoAddPage />} />
        <Route path="/todo/:id" element={<TodoDetailPage />} />
        <Route path="/todo/:id/edit" element={<TodoEditPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
