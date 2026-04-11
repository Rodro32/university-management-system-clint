import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import About from "../pages/About";
import Login from "../pages/Login";
import AdminLayout from "../pages/admin/CreateStudent";
import CreateStudent from "../pages/admin/CreateStudent";
import CreateAdmin from "../pages/admin/CreateAdmin";
import CreateFaculty from "../pages/admin/CreateFaculty";
import { AdminPaths } from "./admin.routes";

const router = createBrowserRouter([
  {
    path:'/',
    element:<App></App>,
    children:[
      {
        path:'about',
        element:<About></About>
      }
    ]
  },
  {
    path:'/admin',
    element:<App></App>,
    children:AdminPaths,
  },
  {
    path:'/login',
    element:<Login></Login>
  }

])

export default router;