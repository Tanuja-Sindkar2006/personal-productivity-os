import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Habits from "./pages/Habits";
import Expenses from "./pages/Expenses";
import Sync from "./pages/Sync";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/", element: <Dashboard /> },
      { path: "/tasks", element: <Tasks /> },
      { path: "/habits", element: <Habits /> },
      { path: "/expenses", element: <Expenses /> },
      { path: "/sync", element: <Sync /> },
    ],
  },
]);